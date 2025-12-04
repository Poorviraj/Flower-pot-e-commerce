import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaBox } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";
import { TbDoorExit } from "react-icons/tb";
import { RiShoppingCartFill } from "react-icons/ri";
import { FaHeart } from "react-icons/fa6";
import { RiUserReceived2Line } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";

const Profile = () => {

    const location = useLocation();
    const currentPath = location.pathname;
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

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
                                            window.location.reload();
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
                    <div className="mb-8">
                        <section id="profile-content" class="col-span-9">
                            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                                <div class="flex items-center justify-between mb-8">
                                    <h2 class="text-2xl font-bold text-gray-800">Personal Information</h2>
                                    <button class="bg-[#4A5C43] cursor-pointer text-white px-6 py-2 rounded-lg hover:bg-[#4A5C43]/90 transition-colors flex items-center space-x-2">
                                        <FiEdit />
                                        <span>Edit Profile</span>
                                    </button>
                                </div>

                                <div class="grid grid-cols-2 gap-8">
                                    <div id="basic-info" class="space-y-6">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                            <input type="text" value="Sarah Johnson" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent"/>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                            <input type="email" value="sarah.johnson@email.com" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent"/>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                            <input type="tel" value="+1 (555) 123-4567" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent"/>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                                            <input type="date" value="1990-05-15" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent"/>
                                        </div>
                                    </div>

                                    <div id="additional-info" class="space-y-6">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Favorite Plant Type</label>
                                            <select class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent">
                                                <option>Succulents</option>
                                                <option>Indoor Plants</option>
                                                <option>Outdoor Plants</option>
                                                <option>Flowering Plants</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Garden Experience</label>
                                            <select class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent">
                                                <option>Intermediate</option>
                                                <option>Beginner</option>
                                                <option>Advanced</option>
                                                <option>Expert</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                                            <textarea rows="4" placeholder="Tell us about your gardening journey..." class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A5C43] focus:border-transparent">Passionate about creating beautiful indoor gardens. Love collecting unique succulents and sharing plant care tips with fellow enthusiasts.</textarea>
                                        </div>
                                    </div>
                                </div>

                                <div id="preferences-section" class="mt-12">
                                    <h3 class="text-xl font-semibold text-gray-800 mb-6">Preferences &amp; Notifications</h3>
                                    <div class="grid grid-cols-2 gap-8">
                                        <div class="space-y-4">
                                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <h4 class="font-medium text-gray-800">Email Notifications</h4>
                                                    <p class="text-sm text-gray-600">Receive updates about orders and promotions</p>
                                                </div>
                                                <label class="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" class="sr-only peer"/>
                                                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#4A5C43]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5C43]"></div>
                                                </label>
                                            </div>
                                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <h4 class="font-medium text-gray-800">SMS Alerts</h4>
                                                    <p class="text-sm text-gray-600">Get delivery updates via text mes[#4A5C43]</p>
                                                </div>
                                                <label class="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" class="sr-only peer"/>
                                                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#4A5C43]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5C43]"></div>
                                                </label>
                                            </div>
                                        </div>
                                        <div class="space-y-4">
                                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <h4 class="font-medium text-gray-800">Care Reminders</h4>
                                                    <p class="text-sm text-gray-600">Get plant care tips and reminders</p>
                                                </div>
                                                <label class="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" class="sr-only peer"/>
                                                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#4A5C43]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5C43]"></div>
                                                </label>
                                            </div>
                                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <h4 class="font-medium text-gray-800">Newsletter</h4>
                                                    <p class="text-sm text-gray-600">Monthly gardening tips and new arrivals</p>
                                                </div>
                                                <label class="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" class="sr-only peer"/>
                                                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#4A5C43]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5C43]"></div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-12 pt-8 border-t border-gray-200 flex justify-between">
                                    <button class="text-red-600 cursor-pointer hover:text-red-700 font-medium">Delete Account</button>
                                    <div class="space-x-4">
                                        <button class="px-6 py-2 cursor-pointer border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">Cancel</button>
                                        <button class="px-6 py-2 cursor-pointer bg-[#4A5C43] text-white rounded-lg hover:bg-[#4A5C43]/80 transition-colors">Save Changes</button>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Profile