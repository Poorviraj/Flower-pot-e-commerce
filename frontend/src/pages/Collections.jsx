import React, { useEffect, useState } from 'react'

import Card from '../components/collections/Card';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaLeaf } from "react-icons/fa6";
import { FaHandFist } from "react-icons/fa6";
import { FaBoxOpen } from "react-icons/fa";

const Collections = () => {


    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:4000/api/v1/product/getCategory');
            if (!res.data.success) {
                toast.error(res.data.message);
                return;
            }
            setData(res.data.categories);
            setLoading(false);
        } catch (error) {
            toast.error(error);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);



    return <div className=' pt-[62px] bg-[#F8F6F2] ' >
        <section id="collections-showcase" class="py-20 md:py-28">
            <div class="container mx-auto px-6">
                <div class="text-center mb-16">
                    <h1 class="text-4xl md:text-6xl font-serif text-[#3C413A] mb-4">Our Collections</h1>
                    <p class="text-lg text-black/70 max-w-2xl mx-auto">Explore our curated collections of artisanal flower pots, designed to bring nature's beauty into your home.</p>
                </div>

                <div id="collections-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {/* <!-- Collection Cards --> */}
                    {
                        data.map((item, index) => {
                            return <Card image={item.image} name={item.name} description={item.description} id={item._id} key={index} />
                        })
                    }
                </div>
            </div>
        </section>
        <section id="about-us" class="bg-[#EAE8E3] py-20 md:py-28">
            <div class="container mx-auto px-6">
                <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div class="w-full lg:w-1/2">
                        <div class="relative h-[500px] rounded-lg overflow-hidden shadow-lg">
                            <img class="absolute inset-0 w-full h-full object-cover" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/9905cc9b94-4459a6c556169cadb35b.png" alt="potter" />
                            <div class="absolute inset-0 bg-black/20"></div>
                        </div>
                    </div>
                    <div class="w-full lg:w-1/2 text-center lg:text-left">
                        <h2 class="text-4xl md:text-5xl font-serif text-[#3C413A] mb-6">From Our Hands to Your Home</h2>
                        <p class="text-lg text-black/70 leading-relaxed mb-6">
                            Terra was born from a simple love for pottery and plants. We believe that the vessel a plant lives in is as important as the plant itself. Each of our pots is designed with intention and crafted with care, using sustainable materials and timeless techniques.
                        </p>
                        <p class="text-lg text-black/70 leading-relaxed mb-8">
                            Our mission is to create beautiful, functional pieces that help you cultivate your own green sanctuary, connecting you with the natural world one pot at a time.
                        </p>
                        <a href="#" class="bg-[#586450] text-white font-semibold py-3 px-8 rounded-full hover:bg-brand-dark transition-colors duration-300">
                            Meet The Founder
                        </a>
                    </div>
                </div>
            </div>
        </section>
        <section id="our-values" class="py-20 md:py-24">
            <div class="container mx-auto px-6">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    <div id="value-1" class="flex flex-col items-center">
                        <div class="flex items-center justify-center h-20 w-20 rounded-full bg-[#EAE8E3] mb-6">
                            <FaLeaf className="text-3xl text-[#586450]" />
                        </div>
                        <h4 class="text-2xl font-serif text-[#3C413A] mb-3">Sustainably Sourced</h4>
                        <p class="text-[18px] text-black/70 leading-relaxed max-w-xs">We use natural, eco-friendly materials that are kind to the earth and your plants.</p>
                    </div>
                    <div id="value-2" class="flex flex-col items-center">
                        <div class="flex items-center justify-center h-20 w-20 rounded-full bg-[#EAE8E3] mb-6">
                            <FaHandFist className="text-3xl text-[#586450]" />
                        </div>
                        <h4 class="text-2xl font-serif text-brand-dark mb-3">Handcrafted Quality</h4>
                        <p class="text-[18px] text-black/70 leading-relaxed max-w-xs">Every pot is thoughtfully designed and meticulously crafted by skilled artisans.</p>
                    </div>
                    <div id="value-3" class="flex flex-col items-center">
                        <div class="flex items-center justify-center h-20 w-20 rounded-full bg-[#EAE8E3] mb-6">  
                            <FaBoxOpen className="text-3xl text-[#586450]" />
                        </div>
                        <h4 class="text-2xl font-serif text-brand-dark mb-3">Mindful Packaging</h4>
                        <p class="text-[18px] text-black/70 leading-relaxed max-w-xs">Your new pots arrive safely in 100% recyclable and plastic-free packaging.</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
}

export default Collections