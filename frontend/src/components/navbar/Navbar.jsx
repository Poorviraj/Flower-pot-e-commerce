import React, { useState, useEffect, useRef } from "react";
import Logo from "./Logo";
import { IoSearch } from "react-icons/io5";
import { FaRegUser, FaCartShopping } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { RxExit } from "react-icons/rx";

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const currentPath = location.pathname;


    let user = null;

    try {
        const storedUser = localStorage.getItem("user");
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch {
        user = null;
    }




    const { totalQty } = useSelector((state) => state.cart);

    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [notFound, setNotFound] = useState(false);

    const debounceRef = useRef(null);
    const searchRef = useRef(null);

    const linkClasses = (path) =>
        `relative pb-1 transition-all duration-200 ${currentPath === path
            ? "text-green-800 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-800"
            : "text-black hover:text-gray-700"
        }`;

    // 🔥 Debounce search
    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            setNotFound(false);
            return;
        }

        if (debounceRef.current) clearTimeout(debounceRef.current);

        debounceRef.current = setTimeout(async () => {
            try {
                setLoading(true);
                const res = await fetch(
                    `http://localhost:4000/api/v1/product/search?query=${query}`
                );
                const data = await res.json();

                if (data.length > 0) {
                    setResults(data);
                    setNotFound(false);
                } else {
                    setResults([]);
                    setNotFound(true);
                }
                setLoading(false);
            } catch (err) {
                console.log(err);
            }
        }, 300); // debounce 300ms
    }, [query]);

    // 🔥 Highlight matched text
    const highlight = (name) => {
        const parts = name.split(new RegExp(`(${query})`, "gi"));
        return parts.map((part, index) =>
            part.toLowerCase() === query.toLowerCase() ? (
                <span key={index} className="bg-yellow-300 text-black">
                    {part}
                </span>
            ) : (
                part
            )
        );
    };

    // 🔥 Close search when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setSearchOpen(false);
                setQuery("");
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-white/30 border-b border-white/20">
            <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-8">
                <Logo />

                {/* Nav Links */}
                <div className="text-[17px] font-[Courier New] font-light flex space-x-8 items-center">
                    <Link to="/shop" className={linkClasses("/shop")}>Shop</Link>
                    <Link to="/collections" className={linkClasses("/collections")}>Collections</Link>
                    <Link to="/about" className={linkClasses("/about")}>About</Link>
                    <Link to="/contact" className={linkClasses("/contact")}>Contact</Link>
                </div>

                {/* Right Side */}
                <div className="text-xl flex space-x-4 items-center relative">

                    {/* 🔍 Search Button */}
                    <button
                        onClick={() => setSearchOpen(!searchOpen)}
                        className="text-2xl cursor-pointer text-black hover:text-gray-700 transition-all"
                    >
                        <IoSearch />
                    </button>


                    {/* 🔍 Search Input Slide with Animation */}
                    {searchOpen && (
                        <div
                            ref={searchRef}
                            className={`absolute right-[100px] -top-0.5 bg-white shadow-lg p-3 rounded-lg w-60 z-50 
            transform transition-transform duration-300 ease-out
            ${searchOpen ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"}`}
                        >
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="w-full border text-[16px] border-gray-300 rounded-md px-2 py-1 focus:outline-none"
                                placeholder="Search products..."
                            />

                            {/* Suggestions Box */}
                            <div className="mt-2 max-h-60 overflow-y-auto">
                                {loading && <p className="text-gray-500 text-sm">Searching...</p>}

                                {!loading && results.map((item) => (
                                    <div
                                        key={item._id}
                                        onClick={() => {
                                            navigate(`/product/${item._id}`);
                                            setSearchOpen(false);
                                            setQuery("");
                                        }}
                                        className="p-2 flex text-[15px] items-center gap-2 cursor-pointer hover:bg-gray-200 rounded"
                                    >
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            className="w-10 h-10 object-cover rounded"
                                        />
                                        <span>{highlight(item.name)}</span>
                                    </div>
                                ))}

                                {notFound && (
                                    <p className="text-red-500 text-sm">No product found</p>
                                )}
                            </div>
                        </div>
                    )}


                    {/* Cart */}
                    <Link to="/cart" className="relative cursor-pointer text-black hover:text-gray-700">
                        <FaCartShopping />
                        <span className="absolute -top-2 -right-2 bg-[#C87E6A] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                            {totalQty}
                        </span>
                    </Link>

                    {/* User */}
                    {/* User */}
                    {user ? (
                        <div className="relative group">
                            <div className="w-[37px] h-[37px] border border-gray-400 rounded-full overflow-hidden flex items-center justify-center cursor-pointer">
                                {user?.picture ? (
                                    <img
                                        src={user.picture}
                                        alt="User"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-lg font-bold">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>

                            {/* DROPDOWN MENU */}
                            <div
                                className="
            invisible opacity-0 p-0.5 group-hover:visible group-hover:opacity-100
            absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-300
            transition-all duration-200
        "
                            >
                                <button
                                    onClick={() => navigate('/profile')}
                                    className="w-full border-b border-gray-100 cursor-pointer font-serif text-[15px] text-left px-4 py-2 hover:bg-gray-100"
                                >
                                    Profile
                                </button>

                                <button
                                    onClick={() => navigate('/orders')}
                                    className="w-full cursor-pointer border-b border-gray-100 font-serif text-[15px] text-left px-4 py-2 hover:bg-gray-100"
                                >
                                    Orders
                                </button>

                                <button
                                    onClick={() => {
                                        localStorage.removeItem("token");
                                        localStorage.removeItem("user");
                                        navigate('/');
                                        window.location.reload();
                                    }}
                                    className="w-full flex items-center gap-2.5 cursor-pointer font-serif text-[15px] text-left px-4 py-2 text-red-600 hover:bg-red-50"
                                >
                                    
                                    <RxExit />
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="cursor-pointer text-black hover:text-gray-700">
                            <FaRegUser />
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
