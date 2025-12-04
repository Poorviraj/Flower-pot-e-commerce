import React from 'react'
import { FaCubesStacked } from "react-icons/fa6";
import { FaHandSparkles } from "react-icons/fa";
import { IoColorPalette } from "react-icons/io5";
import { FaFire } from "react-icons/fa";

const About = () => {
    return <div className=' mt-[50px] ' >

            {/* <!-- Hero Section --> */}
            <section id="about-hero" className="h-[600px] relative flex items-center justify-center text-white">
                <div class="absolute inset-0 bg-black/40 z-10"></div>
                <div class="w-full h-full overflow-hidden">
                    <img class="w-full h-full object-cover" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/783007cf5d-d32ab9c01b7ba492434b.png" alt="A serene, sun-drenched pottery studio with beautifully crafted earthenware flower pots on wooden shelves, style of a lifestyle magazine."/>
                </div>
                <div class="relative z-20 text-center px-6  ">
                    <h1 class="text-5xl md:text-7xl font-[sans] font-bold">From Earth, For Your Home</h1>
                    <p class="mt-4 max-w-2xl mx-auto text-lg text-gray-200">We believe every plant deserves a beautiful home. Discover the story behind our handcrafted pottery, designed to bring nature's elegance indoors.</p>
                </div>
            </section>

            {/* <!-- Our Mission Section --> */}
            <section id="mission-section" class="py-20 md:py-28 bg-white">
                <div class="container mx-auto px-6">
                    <div class="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                        <div id="mission-image-container" class="h-96 md:h-[500px] rounded-lg overflow-hidden">
                            <img class="w-full h-full object-cover" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/b56a53b484-682cab740bebb674da3d.png" alt="Close-up shot of a potter"/>
                        </div>
                        <div id="mission-text-content">
                            <h2 class="text-sm uppercase tracking-widest text-[#AD7C7C] font-semibold">Our Philosophy</h2>
                            <h3 class="mt-3 text-4xl md:text-5xl font-[playfair] font-bold text-[#3A4D39]">Rooted in Passion &amp; Craft</h3>
                            <p class="mt-6 text-lg text-[#6B4F4F] leading-relaxed">At PotteryCo., our journey began with a simple love for pottery and plants. We saw a world of mass-produced, soulless pots and envisioned something better – something with character, quality, and a story.</p>
                            <p class="mt-4 text-lg text-[#6B4F4F] leading-relaxed">Every piece we create is a testament to sustainable practices and timeless design. We use locally sourced, natural clays and eco-friendly glazes, ensuring that each pot is not only beautiful but also kind to the earth. Our mission is to craft containers that elevate your living spaces and honor the life they hold.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Meet the Founders Section --> */}
            <section id="team-section" class="py-20 md:py-28 bg-[#F8F5F2]">
                <div class="container mx-auto px-6 text-center">
                    <h2 class="text-sm uppercase tracking-widest text-[#AD7C7C] font-semibold">The Artisans</h2>
                    <h3 class="mt-3 text-4xl md:text-5xl font-[playfair] font-bold text-[#3A4D39]">Meet Our Founders</h3>
                    <p class="mt-4 max-w-3xl mx-auto text-lg text-[#6B4F4F]">The heart and hands behind our collections.</p>
                    <div class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                        <div id="founder-card-1" class="text-center">
                            <div class="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg">
                                <img src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg" alt="Founder Clara Mae" class="w-full h-full object-cover"/>
                            </div>
                            <h4 class="mt-6 text-2xl font-[playfair] font-bold text-[#3A4D39]">Clara Mae</h4>
                            <p class="mt-1 text-[#AD7C7C]">Lead Potter &amp; Designer</p>
                            <p class="mt-3 text-[#6B4F4F] max-w-sm mx-auto">With a background in fine arts, Clara brings an artist's eye to every curve and contour, ensuring each pot is a masterpiece of form and function.</p>
                        </div>
                        <div id="founder-card-2" class="text-center">
                            <div class="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg">
                                <img src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" alt="Founder Leo Evans" class="w-full h-full object-cover"/>
                            </div>
                            <h4 class="mt-6 text-2xl font-playfair font-bold text-[#3A4D39]">Leo Evans</h4>
                            <p class="mt-1 text-[#AD7C7C]">Kiln Master &amp; Operations</p>
                            <p class="mt-3 text-[#6B4F4F] max-w-sm mx-auto">Leo is the technical wizard behind our durable, high-quality finishes. He ensures every piece is fired to perfection for lasting beauty.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Our Process Section --> */}
            <section id="process-section" class="py-20 md:py-28 bg-white">
                <div class="container mx-auto px-6">
                    <div class="text-center mb-16">
                        <h2 class="text-sm uppercase tracking-widest text-[#AD7C7C] font-semibold">Craftsmanship</h2>
                        <h3 class="mt-3 text-4xl md:text-5xl font-playfair font-bold text-[#3A4D39]">The Journey of a Pot</h3>
                        <p class="mt-4 max-w-3xl mx-auto text-lg text-[#6B4F4F]">From a lump of clay to a work of art, each step is performed with meticulous care.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
                        <div id="process-step-1" class="flex flex-col items-center">
                            <div class="flex items-center justify-center h-20 w-20 rounded-full bg-brand-cream border-2 border-[#3A4D39]/20">
                            <FaCubesStacked className="text-3xl text-[#3A4D39]" />
                            </div>
                            <h4 class="mt-5 text-xl font-playfair font-bold text-[#3A4D39]">1. Sourcing Clay</h4>
                            <p class="mt-2 text-[#6B4F4F]">We begin with ethically sourced, high-quality clay, chosen for its texture and durability.</p>
                        </div>
                        <div id="process-step-2" class="flex flex-col items-center">
                            <div class="flex items-center justify-center h-20 w-20 rounded-full bg-brand-cream border-2 border-[#3A4D39]/20">
                            <FaHandSparkles className="text-3xl text-[#3A4D39]" />
                            </div>
                            <h4 class="mt-5 text-xl font-playfair font-bold text-[#3A4D39]">2. Wheel Throwing</h4>
                            <p class="mt-2 text-[#6B4F4F]">Each pot is individually shaped by hand on the potter's wheel, giving it a unique character.</p>
                        </div>
                        <div id="process-step-3" class="flex flex-col items-center">
                            <div class="flex items-center justify-center h-20 w-20 rounded-full bg-brand-cream border-2 border-[#3A4D39]/20">
                            <IoColorPalette className="text-3xl text-[#3A4D39]" />
                            </div>
                            <h4 class="mt-5 text-xl font-playfair font-bold text-[#3A4D39]">3. Glazing</h4>
                            <p class="mt-2 text-[#6B4F4F]">We apply our custom, non-toxic glazes to create beautiful, lasting finishes.</p>
                        </div>
                        <div id="process-step-4" class="flex flex-col items-center">
                            <div class="flex items-center justify-center h-20 w-20 rounded-full bg-brand-cream border-2 border-[#3A4D39]/20">
                            <FaFire className="text-3xl text-[#3A4D39]" />
                            </div>
                            <h4 class="mt-5 text-xl font-playfair font-bold text-[#3A4D39]">4. Firing</h4>
                            <p class="mt-2 text-[#6B4F4F]">The pots are fired at high temperatures in our kiln, ensuring they are strong and resilient.</p>
                        </div>
                    </div>
                </div>
            </section>
            
    </div>
}

export default About