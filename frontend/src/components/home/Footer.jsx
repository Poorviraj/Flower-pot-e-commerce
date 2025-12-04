import React from 'react'
import Logo from '../navbar/Logo'

const Footer = () => {
    return (
        <footer id="footer" class="bg-[#2E2E2E] text-gray-200">
            <div class="container mx-auto px-6 py-12">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div class="col-span-1 md:col-span-2 lg:col-span-1">
                        <a href="#">
                            <Logo color={"white"} />
                        </a>
                        <p class="mt-2 text-[16px] text-gray-400">Crafting beautiful homes for your plants. High-quality pots to bring nature indoors.</p>
                        <div class="flex space-x-4 mt-4">
                            <a href="#" class="text-gray-400 hover:text-white"></a>
                            <a href="#" class="text-gray-400 hover:text-white"></a>
                            <a href="#" class="text-gray-400 hover:text-white"></a>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-semibold font-[Georgia] text-white">Shop</h4>
                        <ul class="mt-4 space-y-2 text-sm">
                            <li><a href="#" class="text-gray-400 hover:text-white">All Pots</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">Ceramic</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">Terracotta</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">Accessories</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold font-[Georgia] text-white">About</h4>
                        <ul class="mt-4 space-y-2 text-sm">
                            <li><a href="#" class="text-gray-400 hover:text-white">Our Story</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">Contact Us</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">FAQs</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">Shipping &amp; Returns</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold font-[Georgia] text-white">Account</h4>
                        <ul class="mt-4 space-y-2 text-sm">
                            <li><a href="#" class="text-gray-400 hover:text-white">Login / Sign Up</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">My Cart</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-white">Track Order</a></li>
                        </ul>
                    </div>
                </div>
                <div class="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
                    <p>© 2025 Verdant. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer