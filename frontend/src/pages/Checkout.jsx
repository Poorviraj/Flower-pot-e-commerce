import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaTruck, FaMoneyBillWave, FaLock, FaShieldAlt } from "react-icons/fa";
import { FaArrowLeft, FaLocationDot, FaRotateLeft } from "react-icons/fa6";
import { MdPayment } from "react-icons/md";
import axios from "axios";
import { clearCart } from "../redux/cartSlice";    // FIXED
import { useNavigate } from "react-router-dom";

// FIX — Your custom input component must start with Capital letter
const InputField = ({ label, name, value, onChange, className }) => (
    <input
        placeholder={label}
        name={name}
        value={value}
        onChange={onChange}
        className={`border p-3 rounded-lg w-full ${className}`}
    />
);

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // ❗ FIX — correct selector
    const cart = useSelector((state) => state.cart.cartItems ?? []);

    // Delivery Information State
    const [deliveryInfo, setDeliveryInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        streetAddress: "",
        city: "",
        state: "",
        zip: "",
        country: "",
    });

    // Payment Method State
    const [paymentMethod, setPaymentMethod] = useState("COD");

    // Handle input
    const handleChange = (e) => {
        setDeliveryInfo({ ...deliveryInfo, [e.target.name]: e.target.value });
    };

    // Calculate Prices
    const items = cart ?? []; // FIX safe fallback
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.09;
    const total = subtotal + shipping + tax;

    // Handle Order
    const handlePlaceOrder = async () => {

        const orderData = {
            items: cart.map((item) => ({
                product: item._id,
                quantity: item.qty   // FIX qty not quantity
            })),
            DeliveryInfo: deliveryInfo,
            paymentMethod,
        };

        try {
            const res = await axios.post("http://localhost:4000/api/v1/orders/create",
                orderData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            const { order, razorpayOrder } = res.data;

            // ONLINE PAYMENT
            if (razorpayOrder) {
                const options = {
                    key: import.meta.env.VITE_RAZORPAY_KEY,
                    amount: razorpayOrder.amount,
                    order_id: razorpayOrder.id,

                    handler: async function (response) {
                        await axios.post("http://localhost:4000/api/v1/payments/verify",
                            response,
                            {
                                headers: {
                                    Authorization: `Bearer ${localStorage.getItem('token')}`
                                }
                            }
                        );
                        dispatch(clearCart());
                        // navigate(`/order-success/${order._id}`);
                        navigate('/orders');
                    },
                };

                const rzp = new window.Razorpay(options);
                rzp.open();
                return;
            }

            // COD FLOW
            dispatch(clearCart());
            // navigate(`/order-success/${order._id}`);
            navigate('/orders');

        } catch (err) {
            console.log("Order Error:", err);
        }
    };

    return (
        <div className='pt-20 bg-[#F9F6F1]'>
            <main className="max-w-7xl mx-auto px-6 py-8">
                <div className="mb-8">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => navigate(-1)}
                            className="text-[#016630] hover:text-green-700"
                        >
                            <FaArrowLeft className="text-xl" />
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-8">

                    {/* LEFT SIDE FORM */}
                    <div className="col-span-8">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-8">

                            {/* DELIVERY INFO */}
                            <section>
                                <div className="flex items-center space-x-3 mb-6">
                                    <FaTruck className="text-xl text-[#016630]" />
                                    <h2 className="text-xl font-semibold text-gray-900">Delivery Information</h2>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <InputField label="First Name" name="firstName" value={deliveryInfo.firstName} onChange={handleChange} className=" border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="Last Name" name="lastName" value={deliveryInfo.lastName} onChange={handleChange} className=" border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="Email" name="email" value={deliveryInfo.email} onChange={handleChange} className="col-span-2 border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="Phone" name="phone" value={deliveryInfo.phone} onChange={handleChange} className="col-span-2 border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                </div>
                            </section>

                            {/* SHIPPING ADDRESS */}
                            <section>
                                <div className="flex items-center space-x-3 mb-6">
                                    <FaLocationDot className="text-xl text-[#016630]" />
                                    <h2 className="text-xl font-semibold text-gray-900">Shipping Address</h2>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <InputField label="Street Address" name="streetAddress" value={deliveryInfo.streetAddress} onChange={handleChange} className="col-span-2  border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="City" name="city" value={deliveryInfo.city} onChange={handleChange} className=" border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="State" name="state" value={deliveryInfo.state} onChange={handleChange} className=" border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="ZIP" name="zip" value={deliveryInfo.zip} onChange={handleChange} className=" border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                    <InputField label="Country" name="country" value={deliveryInfo.country} onChange={handleChange} className=" border-gray-200 outline-none focus:ring-2 focus:ring-[#016630] " />
                                </div>
                            </section>

                            {/* PAYMENT METHOD */}
                            <section>
                                <div className="flex items-center space-x-3 mb-6">
                                    <MdPayment className="text-2xl text-[#016630]" />
                                    <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
                                </div>

                                <div className="space-y-4">
                                    <label className="border border-gray-300 rounded-lg p-4 flex items-center space-x-3 cursor-pointer hover:border-[#016630] transition-colors ">
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="Online"
                                            onChange={() => setPaymentMethod("Online")}
                                        />
                                        <FaMoneyBillWave className="text-lg text-blue-600" />
                                        <span>Online Payment</span>
                                    </label>

                                    <label className="border border-gray-300 bg-green-50 rounded-lg p-4 flex items-center space-x-3 cursor-pointer hover:border-[#016630] transition-colors ">
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="COD"
                                            checked={paymentMethod === "COD"}
                                            onChange={() => setPaymentMethod("COD")}
                                        />
                                        <FaMoneyBillWave className="text-lg text-[#016630]" />
                                        <span>Cash on Delivery</span>
                                    </label>
                                </div>
                            </section>

                        </div>
                    </div>

                    {/* ORDER SUMMARY */}
                    <div className="col-span-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-300 p-6 sticky top-8">

                            <h3 className="text-xl font-semibold mb-6">Order Summary</h3>

                            {/* CART ITEMS */}
                            {(cart ?? []).map((item) => (
                                <div className="flex items-center space-x-4 pb-4 pt-4 border-b border-gray-300 " key={item._id}>
                                    <img src={item.images[0]} className="w-16 h-16 rounded-lg object-cover" />
                                    <div className="flex-1">
                                        <h4 className="font-medium">{item.name}</h4>
                                        <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                                    </div>
                                    <span className="font-medium">₹{(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            ))}

                            <div className="mt-6 space-y-3 text-sm">
                                <div className="flex text-gray-500 font-normal justify-between">
                                    <span>Subtotal</span>
                                    <span className=" text-gray-700 " >₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex text-gray-500 font-normal justify-between">
                                    <span>Shipping</span>
                                    <span className=" text-gray-700 " >₹{shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex text-gray-500 font-normal justify-between">
                                    <span>Tax</span>
                                    <span className=" text-gray-700 " >₹{tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-gray-300 pt-3 flex justify-between text-lg font-semibold">
                                    <span>Total</span>
                                    <span>₹{total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                className="w-full flex items-center justify-center bg-[#158b4d] hover:bg-[#016630] text-white font-semibold py-4 rounded-lg mt-6 transition-colors cursor-pointer "
                            >
                                <FaLock className=" mr-2" />
                                Place Order
                            </button>

                            <div class="mt-4 flex items-center justify-center space-x-5 text-xs text-gray-500">
                                <div class="flex items-center space-x-1">
                                    <FaShieldAlt /> <span>Secure</span>
                                </div>
                                <div class="flex items-center space-x-1">
                                    <FaTruck /> <span>Fast Delivery</span>
                                </div>
                                <div class="flex items-center space-x-1">
                                    <FaRotateLeft className=" mt-px " /> <span>Easy Returns</span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Checkout;
