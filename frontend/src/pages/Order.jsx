import React, { useEffect, useState } from 'react';
import axios from "axios";
import { toast } from "react-toastify";
import { IoSearch } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom"
import { IoLocationSharp } from "react-icons/io5";

import { FaTruck } from "react-icons/fa6";
import { CiUndo } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { FaTruckFast } from "react-icons/fa6";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { FaMapLocationDot } from "react-icons/fa6";
import { FaBoxOpen } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { RxCrossCircled } from "react-icons/rx";
import { PiDeviceRotateBold } from "react-icons/pi";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

import { FaBox } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";
import { TbDoorExit } from "react-icons/tb";
import { RiShoppingCartFill } from "react-icons/ri";
import { FaHeart } from "react-icons/fa6";
import { RiUserReceived2Line } from "react-icons/ri";


const Order = () => {

    const location = useLocation();
    const currentPath = location.pathname;
    const user = JSON.parse(localStorage.getItem("user"));


    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState("All");
    const [search, setSearch] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await axios.get(
                "http://localhost:4000/api/v1/orders/my-orders",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    }
                }
            );

            if (res.data.success) {
                setData(res.data.orders);
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Fetching orders failed!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // --------------------------
    // FILTER LOGIC
    // --------------------------
    const filteredOrders = data.filter(order => {
        const matchesStatus =
            filterStatus === "All" ? true : order.status === filterStatus;

        const matchesSearch =
            order._id.toLowerCase().includes(search.toLowerCase()) ||
            order.items.some(i =>
                i.productName?.toLowerCase().includes(search.toLowerCase())
            );

        return matchesStatus && matchesSearch;
    });

    // --------------------------
    // STATUS COLORS
    // --------------------------
    const statusColor = (status) => {
        switch (status) {
            case "Processing": return "bg-yellow-100 text-yellow-700";
            case "Shipped": return "bg-blue-100 text-blue-700";
            case "Delivered": return "bg-green-100 text-green-700";
            case "Cancelled": return "bg-red-100 text-red-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };


    const linkClasses = (path) =>
        ` flex items-center space-x-3 px-4 py-3 rounded-lg ${currentPath === path
            ? " bg-[#4A5C43] text-white"
            : "text-black/70 cursor-pointer hover:bg-[#b8c2b4a8] transition-all duration-150 "
        }`;



    return (
        <div className="pt-[85px] mt-[50px] bg-[#F9F6F1] pb-[100px]">
            <div className="w-[85%] mx-auto flex space-x-8">

                {/* LEFT SIDEBAR */}
                <aside className="min-w-64 shrink-0">
                    <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                        <div className="flex items-center space-x-3 ">
                            <div className="w-16 h-16 rounded-full overflow-hidden items-center justify-between bg-gray-300 object-cover" >
                                {user?.picture ? (
                                    <img
                                        src={user.picture}
                                        alt="User"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-2xl  font-serif w-full h-full items-center flex justify-center font-bold">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    {user?.name?.toUpperCase() || "User"}
                                </h3>
                                <p className="text-sm text-gray-500">Member since 2024</p>
                            </div>
                        </div>

                        <nav className="space-y-2 mt-5 font-medium ">
                            <Link to="/orders" className={linkClasses("/orders")}><FaBox className=' mr-2 ' />My Orders</Link>
                            <Link to="/profile" className={linkClasses("/profile")}><FaUser className=' mr-2 ' />Profile</Link>
                            <Link to="/shop" className={linkClasses("/wishlist")}><FaHeart className=' mr-2 ' />Wishlist</Link>
                            <Link to="/cart" className={linkClasses("/cart")}><RiShoppingCartFill className=' mr-2 ' />My Cart</Link>
                            <hr className=' mt-4 text-gray-200 ' />
                            {
                                localStorage.getItem('token') ? (
                                    <button
                                        onClick={() => {
                                            localStorage.removeItem("token");
                                            localStorage.removeItem("user");
                                            navigate('/');
                                            // window.location.reload();
                                        }}
                                        className=' cursor-pointer w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-200/60 ' >
                                        <TbDoorExit className=' mr-2 ' />Logout
                                    </button>
                                ) : (
                                        <Link to='/login' className=' cursor-pointer w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-green-600 hover:bg-green-200/60 ' >
                                        <RiUserReceived2Line className=' mr-2 ' />Sign up
                                        </Link>
                                    )
                            }



                        </nav>
                    </div>
                </aside>

                {/* RIGHT CONTENT */}
                <div className="flex-1">

                    {/* HEADER */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-[playfair] font-bold text-gray-900 mb-2">
                            My Orders
                        </h1>
                        <p className="text-gray-600">Track and manage your flower pot orders</p>
                    </div>

                    {/* FILTERS */}
                    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                        <div className="flex items-center justify-between">

                            {/* STATUS FILTER BUTTONS */}
                            <div className="flex items-center space-x-4">
                                {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map((s) => (
                                    <button
                                        key={s}
                                        className={`px-5 py-2 rounded-lg font-medium transition
                                            ${filterStatus === s
                                                ? "bg-[#4A5C43] text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                            }`}
                                        onClick={() => setFilterStatus(s)}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>

                            {/* SEARCH */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:outline-none ring-[#4A5C43] "
                                />
                                <IoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>
                    </div>

                    {/* ORDERS LIST */}
                    <div className="space-y-6">
                        {loading && <p className="text-center">Loading orders...</p>}

                        {!loading && filteredOrders.length === 0 && (
                            <p className="text-center text-gray-500">No orders found</p>
                        )}

                        {filteredOrders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition"
                            >
                                {/* HEADER */}
                                <div className="flex items-start justify-between mb-5">
                                    <div>
                                        <div className="flex items-center space-x-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                Order #{order._id.slice(-6)}
                                            </h3>
                                            <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Placed on {new Date(order.createdAt).toDateString()}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-gray-900">
                                            ₹{order.totalPrice}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {order.items.length} items
                                        </p>
                                    </div>
                                </div>

                                {/* ITEMS */}
                                <div className=' flex ' >
                                    <div className=" w-[80%] grid grid-cols-3 gap-4 mb-3">
                                        {order.items.map((item) => (
                                            <div key={item._id} className="flex items-center space-x-4">
                                                <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden">
                                                    <img
                                                        src={item.product.images[0]}
                                                        alt={item.product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{item.product.name}</p>
                                                    <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                                                    <p className="text-gray-800 font-semibold">₹{item.price}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className=' w-[20%] flex items-center justify-center ' >
                                        <Link to="" className=' font-medium text-[17px] border-[#4A5C43] text-[#4A5C43] bg-white border-2 px-3 py-2 rounded-md transition-all duration-200 hover:bg-[#4A5C43] hover:text-white ' >
                                            View Details
                                        </Link>
                                    </div>
                                </div>

                                <hr className="my-3" />

                                {/* FOOTER */}
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-gray-500">
                                        Order ID: {order._id}
                                    </p>

                                    <p className=' flex text-sm text-gray-500 items-center ' >
                                        <IoLocationSharp className=' mt-0.5 ' /> {order.shippingAddress}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>


            </div>
        </div>
    );
};

export default Order;
