import React, { useState } from "react";
import { FaLeaf, FaLock } from "react-icons/fa";
import { HiOutlineUser } from "react-icons/hi2";
import { IoMailOutline } from "react-icons/io5";
import GoogleButton from "../components/signup/GoogleButton";
import Loader from '../components/Loader';
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [activeTab, setActiveTab] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // --- Handle Login ---
    const handleLogin = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:4000/api/v1/auth/login", {
                email,
                password,
            });

            if (res.data.success) {
                setLoading(false);
                toast.success("Login Successful!");
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("user", JSON.stringify(res.data.user));

                navigate("/");
            }
        } catch (error) {
            setLoading(false);
            toast.error(error.response?.data?.message || "Login Failed!");
        }
    };

    // --- Handle Signup ---
    const handleSignup = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:4000/api/v1/auth/signup", {
                name,
                email,
                password,
            });

            if (res.data.success) {
                setLoading(false);
                toast.success("Account Created Successfully!");
                localStorage.setItem("token", res.data.token);
                navigate("/");
            }
        } catch (error) {
            setLoading(false);
            toast.error(error.response?.data?.message || "Signup Failed!");
        }
    };

    return (
        <div id="auth-page" className="flex bg-[#FBF9F4] items-center justify-center h-screen p-4">
            <div
                id="auth-container"
                className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2"
            >
                {/* Left Side Image */}
                <div id="image-section" className="relative hidden md:block">
                    <div className="h-full overflow-hidden">
                        <img
                            className="w-full h-full object-cover"
                            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/842db8d87c-a9eca70dc5566e0f25b7.png"
                            alt="Indoor plant design"
                        />
                    </div>
                    <div className="absolute inset-0 bg-black opacity-20 "></div>
                    <div className="absolute bottom-8 left-8 text-white">
                        <h1 className="font-[Consolas] text-4xl font-bold leading-tight">
                            Bring Nature Indoors.
                        </h1>
                        <p className="mt-2 text-lg opacity-90">
                            Find the perfect home for your beloved plants.
                        </p>
                    </div>
                </div>

                {/* Right Side Form */}
                <div id="form-section" className="p-8 md:p-12 flex flex-col justify-center">
                    <div id="form-wrapper" className="w-full max-w-md mx-auto">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <FaLeaf className="text-3xl text-[#3A4D39]" />
                                <h2 className="font-[Consolas] text-4xl font-bold text-[#283618]">
                                    Pottery
                                </h2>
                            </div>
                            <p id="form-title" className="text-2xl font-semibold text-[#283618] ">
                                {activeTab === "login" ? "Welcome Back" : "Create an Account"}
                            </p>
                            <p id="form-subtitle" className="text-gray-500 mt-1">
                                {activeTab === "login"
                                    ? "Please enter your details to sign in."
                                    : "Please enter your details to sign up."}
                            </p>
                        </div>

                        {/* Tabs */}
                        <div
                            id="auth-tabs"
                            className="grid grid-cols-2 gap-2 rounded-lg bg-gray-100 p-1 mb-6"
                        >
                            <button
                                onClick={() => setActiveTab("login")}
                                className={`cursor-pointer text-sm font-semibold py-2 px-4 rounded-md transition ${activeTab === "login"
                                    ? "bg-white text-brand-green shadow"
                                    : "text-gray-500 hover:bg-gray-200"
                                    }`}
                            >
                                Login
                            </button>
                            <button
                                onClick={() => setActiveTab("signup")}
                                className={`cursor-pointer text-sm font-semibold py-2 px-4 rounded-md transition ${activeTab === "signup"
                                    ? "bg-white text-brand-green shadow"
                                    : "text-gray-500 hover:bg-gray-200"
                                    }`}
                            >
                                Sign Up
                            </button>
                        </div>

                        {/* Login Form */}
                        {activeTab === "login" && (
                            <form id="login-form" className="space-y-5" onSubmit={handleLogin}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Email Address
                                    </label>
                                    <div className="mt-1 relative flex items-center ">
                                        <span className="absolute inset-y-0 left-0 flex items-center text-gray-700 text-[18px] pl-3">
                                            <IoMailOutline />
                                        </span>
                                        <input
                                            type="email"
                                            placeholder="you@example.com"
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-light-green focus:border-transparent transition duration-200"
                                            required
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Password
                                    </label>
                                    <div className="mt-1 relative">
                                        <span className="absolute inset-y-0 left-0 flex text-gray-700 font-[16px] items-center pl-3">
                                            <FaLock />
                                        </span>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-light-green focus:border-transparent transition duration-200"
                                            required
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#3A5A40] text-[16px] text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3A5A40] transition-transform transform hover:scale-105 cursor-pointer duration-300"
                                >
                                    {
                                        loading ? <Loader /> : "Log In"
                                    }
                                    </button>
                            </form>
                        )}

                        {/* Signup Form */}
                        {activeTab === "signup" && (
                            <form id="signup-form" className="space-y-3" onSubmit={handleSignup}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Full Name
                                    </label>
                                    <div className="mt-1 relative">
                                        <span className="absolute inset-y-0 left-0 flex text-[16px] items-center pl-3 text-gray-700">
                                            <HiOutlineUser />
                                        </span>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-light-green focus:border-transparent transition duration-200"
                                            required
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Email Address
                                    </label>
                                    <div className="mt-1 relative flex items-center ">
                                        <span className="absolute inset-y-0 left-0 flex items-center text-gray-700 text-[18px] pl-3">
                                            <IoMailOutline />
                                        </span>
                                        <input
                                            type="email"
                                            placeholder="you@example.com"
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-light-green focus:border-transparent transition duration-200"
                                            required
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Password
                                    </label>
                                    <div className="mt-1 relative">
                                        <span className="absolute inset-y-0 left-0 flex text-gray-700 font-[16px] items-center pl-3">
                                            <FaLock />
                                        </span>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-light-green focus:border-transparent transition duration-200"
                                            required
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#3A5A40] text-[16px] text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3A5A40] transition-transform transform hover:scale-105 cursor-pointer duration-300"
                                >
                                    {
                                        loading ? <Loader /> : "Create Account"
                                    }
                                    </button>
                            </form>
                        )}

                        {/* Social Login */}
                        <div className="mt-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">
                                        Or continue with
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center mt-6 justify-center">
                                <GoogleButton />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
