const crypto = require("crypto");
const Order = require("../models/Order");


// exports.verifyPayment = async (req, res) => {
//     try {
//         const {
//             razorpay_order_id,
//             razorpay_payment_id,
//             razorpay_signature,
//         } = req.body;

//         // 1️⃣ Verify signature
//         const generatedSignature = crypto
//             .createHmac("sha256", process.env.RAZORPAY_SECRET)
//             .update(razorpay_order_id + "|" + razorpay_payment_id)
//             .digest("hex");

//         if (generatedSignature !== razorpay_signature) {
//             return res.status(400).json({ success: false, message: "Payment verification failed." });
//         }

//         // 2️⃣ Update order record
//         const order = await Order.findOneAndUpdate(
//             { razorpayOrderId: razorpay_order_id },
//             {
//                 razorpayPaymentId: razorpay_payment_id,
//                 razorpaySignature: razorpay_signature,
//                 paymentStatus: "paid",
//                 status: "Processing",
//             },
//             { new: true }
//         );

//         if (!order) {
//             return res.status(404).json({ success: false, message: "Order not found." });
//         }

//         res.status(200).json({
//             success: true,
//             message: "Payment verified successfully.",
//             order,
//         });
//     } catch (error) {
//         console.error("Payment Verification Error:", error);
//         res.status(500).json({
//             success: false,
//             message: "Server error during payment verification.",
//         });
//     }
// };



exports.verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            amount, // sent from frontend Razorpay response
        } = req.body;

        // 1️⃣ Verify Razorpay signature
        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (generatedSignature !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature.",
            });
        }

        // 2️⃣ Find Order
        const order = await Order.findOne({ razorpayOrderId: razorpay_order_id }).populate("items.product");

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." });
        }

        // 3️⃣ Verify amount (safety check)
        if (order.totalPrice * 100 !== amount) {
            return res.status(400).json({
                success: false,
                message: "Payment amount mismatch!",
            });
        }

        // 4️⃣ Deduct stock (FOR EACH PRODUCT)
        for (const item of order.items) {
            const product = await Product.findById(item.product._id);

            if (!product) continue;

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Stock error: Not enough stock for ${product.name}.`,
                });
            }

            product.stock -= item.quantity;
            await product.save();
        }

        // 5️⃣ Update order as paid
        order.paymentStatus = "Paid";
        order.status = "Processing";
        order.razorpayPaymentId = razorpay_payment_id;
        order.razorpaySignature = razorpay_signature;

        order.paymentInfo = {
            id: razorpay_payment_id,
            amount: amount / 100,
            currency: "INR",
            status: "success",
            paidAt: new Date(),
        };

        await order.save();

        // 6️⃣ Send success
        res.status(200).json({
            success: true,
            message: "Payment verified & order confirmed.",
            order,
        });

    } catch (error) {
        console.error("Payment Verification Error:", error);
        res.status(500).json({
            success: false,
            message: "Server error during payment verification.",
        });
    }
};
