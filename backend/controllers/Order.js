const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const razorpay = require("../config/razorpay");
const DeliveryInformation = require('../models/DeliveryInfo');

exports.createOrder = async (req, res) => {
    try {
        const { items, DeliveryInfo, paymentMethod } = req.body;
        const userId = req.user._id; // from auth middleware

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items provided." });
        }

        let totalPrice = 0;

        // Calculate total and validate stock
        for (const item of items) {
            const product = await Product.findById(item.product).populate('category');
            if (!product) {
                return res.status(404).json({
                    message: `Product not found: ${item.product}`
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: `Not enough stock for product: ${product.name}`
                });
            }

            const itemTotal = product.price * item.quantity;
            totalPrice += itemTotal;

            // Set pricing details
            item.price = product.price;
            item.totalPrice = itemTotal;

            // Reduce stock
            // product.stock -= item.quantity;
            // await product.save();
        }

        if (!DeliveryInfo.firstName || !DeliveryInfo.lastName || !DeliveryInfo.phone || !DeliveryInfo.email || !DeliveryInfo.streetAddress || !DeliveryInfo.city || !DeliveryInfo.state || !DeliveryInfo.zip || !DeliveryInfo.country) {
            return res.status(400).json({
                success: false,
                message: "All fields of Delivery Information and Shipping Address are required"
            })
        }

        const NewDeliveryInfo = await DeliveryInformation.create({
            firstName: DeliveryInfo.firstName,
            lastName: DeliveryInfo.lastName,
            phone: DeliveryInfo.phone,
            email: DeliveryInfo.email,
            streetAddress: DeliveryInfo.streetAddress,
            city: DeliveryInfo.city,
            state: DeliveryInfo.state,
            zip: DeliveryInfo.zip,
            country: DeliveryInfo.country,
        });

        if (!NewDeliveryInfo) {
            return res.status(400).json({
                success: false,
                message: "Error while adding delivery Information into DB"
            })
        }

        // Create order in DB
        const order = new Order({
            user: userId,
            items,
            totalPrice,
            deliveryInfo: NewDeliveryInfo._id,
            paymentMethod,
            paymentStatus: paymentMethod === "Online" ? "Unpaid" : "Unpaid",
        });

        // 🔹 If payment method is Online → create Razorpay order
        let razorpayOrder = null;
        if (paymentMethod === "Online") {
            const options = {
                amount: totalPrice * 100, // amount in paise
                currency: "INR",
                receipt: `order_${order._id}`,
            };

            razorpayOrder = await razorpay.orders.create(options);
        }

        // 5️⃣ COD Flow → Generate Random COD ID & Deduct Stock Now
        if (paymentMethod === "COD") {

            // Generate random COD tracking ID
            order.cashOnDeliveryId = "COD_" + Math.random().toString(36).substring(2, 10).toUpperCase();

            order.paymentStatus = "Pending"; // user will pay at delivery
            order.status = "Confirmed"; // COD orders are confirmed

            // Deduct stock (COD immediately blocks inventory)
            for (const item of items) {
                const product = await Product.findById(item.product);
                product.stock -= item.quantity;
                await product.save();
            }
        }

        await order.save();

        res.status(201).json({
            success: true,
            message: "Order created successfully.",
            order,
            NewDeliveryInfo,
            razorpayOrder, // frontend can use this to open Razorpay popup
        });
    } catch (error) {
        console.error("Create Order Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to create order.",
            error: error.message,
        });
    }
};


exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")  // get user details
            .populate("items.product", "name price images category")
            .populate("deliveryInfo") // get product details
            .sort({ createdAt: -1 }); // latest orders first

        res.status(200).json({
            success: true,
            totalOrders: orders.length,
            orders,
        });
    } catch (error) {
        console.error("Get All Orders Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch all orders.",
            error,
        });
    }
};


exports.getUserOrders = async (req, res) => {
    try {
        const userId = req.user._id; // from auth middleware (JWT verified)
        const orders = await Order.find({ user: userId })
            .populate("items.product", "name price images category")
            .populate("deliveryInfo")
            .sort({ createdAt: -1 });

        if (!orders.length) {
            return res.status(404).json({
                success: false,
                message: "No orders found for this user.",
            });
        }

        res.status(200).json({
            success: true,
            totalOrders: orders.length,
            orders,
        });
    } catch (error) {
        console.error("Get User Orders Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch user orders.",
            error,
        });
    }
};


exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status not provided.",
            });
        }

        const validStatuses = ["Pending", "Processing", "Delivered", "Cancelled"];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status.",
            });
        }

        const order = await Order.findById(orderId).populate("items.product");
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found.",
            });
        }

        // ✅ Restore stock if order is cancelled
        if (status === "Cancelled" && order.status !== "Cancelled") {
            for (const item of order.items) {
                const product = await Product.findById(item.product._id);
                if (product) {
                    product.stock += item.quantity;
                    await product.save();
                }
            }
        }

        // ✅ Update order status
        order.status = status;

        // ✅ If status is Delivered and payment method is COD, mark as Paid
        if (status === "Delivered" && order.paymentMethod === "COD" && order.paymentStatus === "Unpaid") {
            order.paymentStatus = "paid";
        }

        await order.save();

        // ✅ If order is Delivered, push it into user's buyingHistory
        if (status === "Delivered") {
            const user = await User.findById(order.user);
            if (user) {
                // Avoid duplicate entry
                if (!user.buyingHistory.includes(order._id)) {
                    user.buyingHistory.push(order._id);
                }

                // Optional: remove from active userOrders if you’re maintaining that
                if (user.userOrders && user.userOrders.includes(order._id)) {
                    user.userOrders = user.userOrders.filter(
                        id => id.toString() !== order._id.toString()
                    );
                }

                await user.save();
            }
        }

        res.status(200).json({
            success: true,
            message: `Order status updated to ${status}`,
            order,
        });

    } catch (error) {
        console.error("Update Order Status Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update order status.",
            error: error.message,
        });
    }
};
