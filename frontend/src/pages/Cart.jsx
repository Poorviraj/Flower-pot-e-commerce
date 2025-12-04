import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaArrowRight, FaPlus, FaMinus } from "react-icons/fa6";
import { ImBin } from "react-icons/im";
import { Link, useNavigate } from "react-router-dom";
import FavouriteSkeleton from "../components/home/FavouriteSkeleton";

import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/CartSlice";

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // GET CART DATA FROM REDUX
    const {
        cartItems,
        subtotal,
        tax,
        shipping,
        totalQty,
        totalPrice
    } = useSelector((state) => state.cart);


    // RELATED PRODUCTS
    const [fourData, setFourData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://localhost:4000/api/v1/product/random");
                setTimeout(() => {
                    setFourData(res.data.products || []);
                    setLoading(false);
                }, 1500);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="pt-[122px] bg-[#F8F5F2]">
            <section className="w-[97%] mx-auto">
                <div className="flex items-center justify-between mb-12">
                    <h1 className="text-4xl font-serif font-bold text-black/75">Your Cart</h1>

                    <Link to="/shop" className="text-[#4A6B5D] text-lg flex items-center gap-[5px] font-medium hover:underline">
                        Continue Shopping <FaArrowRight className="mt-[5px]" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* LEFT SIDE */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* HEADER */}
                        <div className="hidden md:grid grid-cols-6 gap-4 items-center pb-4 border-b border-gray-200 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                            <div className="col-span-3">Product</div>
                            <div className="text-center">Quantity</div>
                            <div className="text-center">Price</div>
                            <div className="text-right">Total</div>
                        </div>

                        {/* LOOP CART ITEMS */}
                        {cartItems.length === 0 ? (
                            <p className="text-center py-10 text-gray-500 text-lg">Your cart is empty.</p>
                        ) : (
                            cartItems.map((item) => (
                                <div
                                    key={item._id}
                                    className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center py-4 border-b border-gray-200"
                                >
                                    {/* Product */}
                                    <div className="col-span-1 md:col-span-3 flex items-center space-x-6">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                            <img
                                                src={item.images[0]}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg text-black/75">{item.name}</h3>
                                            <p className="text-gray-400 text-sm">
                                                {typeof item.category === "object" ? item.category?.name : item.category}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Quantity */}
                                    <div className="flex items-center justify-center">
                                        <div className="flex items-center border border-gray-200 rounded-md bg-white">
                                            <button
                                                onClick={() => dispatch(decreaseQty(item._id))}
                                                className="px-3 py-3 cursor-pointer text-gray-400 hover:text-black/80"
                                            >
                                                <FaMinus />
                                            </button>

                                            <input
                                                type="text"
                                                value={item.qty}
                                                disabled
                                                className="w-10 text-center font-semibold bg-transparent"
                                            />

                                            <button
                                                onClick={() => dispatch(increaseQty(item._id))}
                                                className="px-3 py-3 cursor-pointer text-gray-400 hover:text-black/80"
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="text-center text-black/75 font-medium">
                                        ₹{item.price}
                                    </div>

                                    {/* Total */}
                                    <div className="text-right font-semibold text-black flex justify-end items-center">
                                        <span>₹{item.qty * item.price}</span>

                                        <button
                                            onClick={() => dispatch(removeFromCart(item._id))}
                                            className="ml-6 cursor-pointer text-gray-400 text-[20px] hover:text-red-500"
                                        >
                                            <ImBin />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* ORDER SUMMARY */}
                    {/* ORDER SUMMARY */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-8 sticky top-28">
                            <h2 className="text-2xl font-bold text-black/75 border-b border-gray-200 pb-4 mb-6">
                                Order Summary
                            </h2>

                            <div className="space-y-4 text-md">

                                {/* Subtotal */}
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Subtotal</span>
                                    <span className="font-semibold text-black/75">₹{subtotal}</span>
                                </div>

                                {/* Shipping */}
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Shipping</span>
                                    <span className="font-semibold text-black/75">₹{shipping}</span>
                                </div>

                                {/* Taxes */}
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Taxes (10%)</span>
                                    <span className="font-semibold text-black/75">₹{tax}</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <div className="flex justify-between items-center text-black/75 text-lg font-bold">
                                    <span>Total</span>
                                    <span>₹{totalPrice}</span>
                                </div>
                            </div>

                            {
                                cartItems.length == 0 ? (
                                    <button className="w-full bg-[#4A6B5D] cursor-not-allowed text-white font-bold py-4 rounded-lg mt-8 hover:bg-black/90 transition-all duration-300 transform hover:scale-105">
                                        Proceed to Checkout
                                    </button>
                                ) : (
                                    <button onClick={() => navigate('/checkout')} className="w-full bg-[#4A6B5D] cursor-pointer text-white font-bold py-4 rounded-lg mt-8 hover:bg-black/90 transition-all duration-300 transform hover:scale-105">
                                        Proceed to Checkout
                                    </button>
                                )
                            }


                        </div>
                    </div>

                </div>
            </section>

            {/* RELATED PRODUCTS */}
            <section id="related-products" className="py-20">
                <div className="container mx-auto px-8">
                    <h2 className="text-center text-3xl font-[playfair] font-bold text-black/80 mb-10">
                        You Might Also Like
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {loading ? (
                            <>
                                {[...Array(4)].map((_, i) => (
                                    <FavouriteSkeleton key={i} />
                                ))}
                            </>
                        ) : (
                            fourData.map((data) => (
                                <Link to={`/product/${data._id}`} key={data._id} className="group">
                                    <div className="h-80 rounded-lg overflow-hidden bg-white shadow-sm relative">
                                        <img
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            src={data.images[0]}
                                            alt={data.name}
                                        />
                                    </div>
                                    <div className="mt-4 text-center">
                                        <h3 className="font-semibold text-black/70">{data.name}</h3>
                                        <p className="text-gray-500 font-medium mt-1">₹{data.price}</p>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Cart;
