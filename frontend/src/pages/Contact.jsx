import React from 'react'
import { FaPaperPlane } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

import { FaInstagram } from "react-icons/fa";
import { SiFacebook } from "react-icons/si";
import { IoLogoYoutube } from "react-icons/io";


const Contact = () => {
    return (
        <div className=' pt-[62px] bg-[#F9F6F1] ' >

            <section id="contact-hero" class="relative h-[400px] bg-linear-to-br from-[#646E56] to-[#4A5038] overflow-hidden">
                <div class="absolute inset-0">
                    <img class="w-full h-full object-cover opacity-30" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/21ec7095f0-38a257f3ba71c9bd1790.png" alt="beautiful botanical garden with various flower pots and planters, soft natural lighting, aesthetic plant nursery" />
                </div>
                <div class="relative max-w-7xl mx-auto px-6 h-full flex items-center">
                    <div class="text-white">
                        <h1 class="text-5xl font-bold mb-4">Get in Touch</h1>
                        <p class="text-xl opacity-90 max-w-lg">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                    </div>
                </div>
            </section>

            <section id="contact-content" class="py-20">
                <div class="max-w-7xl mx-auto px-6">
                    <div class="grid lg:grid-cols-2 gap-16">
                        <div id="contact-form-section">
                            <div class="bg-white rounded-2xl p-8 shadow-lg">
                                <h2 class="text-3xl font-bold text-black/80 mb-6">Send us a Message</h2>
                                <form class="space-y-6">
                                    <div class="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label class="block text-sm font-medium text-black/75 mb-2">First Name</label>
                                            <input type="text" class="w-full px-4 py-3 border border-gray-700/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A0663C] focus:border-transparent transition-all" />
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-black/75 mb-2">Last Name</label>
                                            <input type="text" class="w-full px-4 py-3 border border-gray-700/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A0663C] focus:border-transparent transition-all" />
                                        </div>
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-black/75 mb-2">Email Address</label>
                                        <input type="email" class="w-full px-4 py-3 border border-gray-700/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A0663C] focus:border-transparent transition-all" />
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-black/75 mb-2">Subject</label>
                                        <select class="w-full px-4 py-3 border border-gray-700/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A0663C] focus:border-transparent transition-all">
                                            <option>General Inquiry</option>
                                            <option>Product Question</option>
                                            <option>Order Support</option>
                                            <option>Care Instructions</option>
                                            <option>Wholesale Inquiry</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-black/75 mb-2">Message</label>
                                        <textarea rows="5" class="w-full px-4 py-3 border border-gray-700/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A0663C] focus:border-transparent transition-all resize-none" placeholder="Tell us how we can help you..."></textarea>
                                    </div>
                                    <button type="submit" class="w-full cursor-pointer bg-[#A0663C] hover:bg-[#53341d] text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2">
                                        <span>Send Message</span>
                                        <FaPaperPlane />
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div id="contact-info-section" class="space-y-8">
                            <div class="bg-white rounded-2xl p-8 shadow-lg">
                                <h3 class="text-2xl font-bold text-black/75 mb-6">Contact Information</h3>
                                <div class="space-y-6">
                                    <div class="flex items-start space-x-4">
                                        <div class="w-12 h-12 bg-[#BD7B62]/40 rounded-lg flex items-center justify-center shrink-0">
                                            <FaLocationDot className=' text-lg text-[#BD7B62] ' />
                                        </div>
                                        <div>
                                            <h4 class="font-semibold text-black/75 mb-1">Visit Our Store</h4>
                                            <p class="text-gray-600">123 Garden Street<br />Botanical District, BD 12345</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start space-x-4">
                                        <div class="w-12 h-12 bg-[#BD7B62]/40 rounded-lg flex items-center justify-center shrink-0">
                                            <IoCall className=' text-lg text-[#BD7B62] ' />
                                        </div>
                                        <div>
                                            <h4 class="font-semibold text-black/75 mb-1">Call Us</h4>
                                            <p class="text-gray-600">+1 (555) 123-4567<br />Mon-Sat 9AM-7PM</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start space-x-4">
                                        <div class="w-12 h-12 bg-[#BD7B62]/40 rounded-lg flex items-center justify-center shrink-0">
                                            <MdEmail className=' text-lg text-[#BD7B62] ' />
                                        </div>
                                        <div>
                                            <h4 class="font-semibold text-black/75 mb-1">Email Us</h4>
                                            <p class="text-gray-600">hello@botanica.com<br />support@botanica.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-white rounded-2xl p-8 shadow-lg">
                                <h3 class="text-2xl font-bold text-black/75 mb-6">Store Hours</h3>
                                <div class="space-y-3">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Monday - Friday</span>
                                        <span class="font-medium text-black/75">9:00 AM - 7:00 PM</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Saturday</span>
                                        <span class="font-medium text-black/75">10:00 AM - 6:00 PM</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Sunday</span>
                                        <span class="font-medium text-black/75">11:00 AM - 5:00 PM</span>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-white rounded-2xl p-8 shadow-lg">
                                <h3 class="text-2xl font-bold text-black/75 mb-6">Follow Us</h3>
                                <div class="flex space-x-4">
                                    <a href="#" class="w-12 h-12 bg-[#BD7B62]/40 hover:bg-sage rounded-lg flex items-center justify-center transition-colors group">
                                        <FaInstagram className=' text-[#BD7B62] group-hover:text-white text-lg ' />
                                    </a>
                                    <a href="#" class="w-12 h-12 bg-[#BD7B62]/40 hover:bg-sage rounded-lg flex items-center justify-center transition-colors group">
                                        <SiFacebook className=' text-[#BD7B62] group-hover:text-white text-lg ' />
                                    </a>
                                    <a href="#" class="w-12 h-12 bg-[#BD7B62]/40 hover:bg-sage rounded-lg flex items-center justify-center transition-colors group">
                                        <IoLogoYoutube className=' text-[#BD7B62] group-hover:text-white text-lg ' />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="faq-section" class="py-20 bg-white">
                <div class="max-w-4xl mx-auto px-6">
                    <div class="text-center mb-12">
                        <h2 class="text-3xl font-bold text-charcoal mb-4">Frequently Asked Questions</h2>
                        <p class="text-gray-600">Quick answers to common questions about our flower pots and services</p>
                    </div>
                    <div class="space-y-4">
                        <div class="bg-[#F9F6F1] rounded-lg p-6 border border-sage-light/20">
                            <h3 class="font-semibold text-charcoal mb-2">Do you offer plant care guidance with purchases?</h3>
                            <p class="text-gray-600">Yes! Every purchase comes with detailed care instructions, and our team is always available for ongoing support.</p>
                        </div>
                        <div class="bg-[#F9F6F1] rounded-lg p-6 border border-sage-light/20">
                            <h3 class="font-semibold text-charcoal mb-2">What materials are your pots made from?</h3>
                            <p class="text-gray-600">We offer pots in ceramic, terracotta, fiberglass, and sustainable bamboo fiber materials, all designed for optimal plant health.</p>
                        </div>
                        <div class="bg-[#F9F6F1] rounded-lg p-6 border border-sage-light/20">
                            <h3 class="font-semibold text-charcoal mb-2">Do you provide delivery and setup services?</h3>
                            <p class="text-gray-600">Yes, we offer local delivery and can arrange setup for larger orders. Contact us for delivery areas and pricing.</p>
                        </div>
                        <div class="bg-[#F9F6F1] rounded-lg p-6 border border-sage-light/20">
                            <h3 class="font-semibold text-charcoal mb-2">Can I return or exchange my purchase?</h3>
                            <p class="text-gray-600">We accept returns within 30 days of purchase. Plants must be in original condition, and pots should be unused.</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Contact