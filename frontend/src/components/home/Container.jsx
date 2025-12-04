import React from 'react'
import img1 from '../../assets/home/main4.jpg'

const Container = () => {
    return <section id="hero" class="relative h-[calc(100vh-80px)] min-h-[700px] flex mt-10 items-center">
            <div class="absolute inset-0 bg-brand-light-gray/20 z-0">
                <div class="h-full w-full overflow-hidden">
                    <img src={img1} className=' w-full h-full object-cover ' alt="A stunning, bright living room filled with lush green plants in elegant ceramic and terracotta pots. The style is minimalist and Scandinavian, with soft natural light flooding the scene." />
                </div>
            </div>
            <div class="container mx-auto px-6 relative z-10 text-center md:text-left">
                <div class="max-w-xl bg-[rgb(248_245_241/80%)] backdrop-blur-xs p-8 md:p-12 rounded-lg">
                    <h1 class="text-5xl md:text-7xl font-[SFMono-Regular] font-bold text-[#4A5C43] leading-tight">Elevate Your Green Space</h1>
                    <p class="mt-4 text-lg text-[#4A5C43] max-w-lg">Discover handcrafted pots that bring nature's beauty into your home. Perfect vessels for your botanical friends.</p>
                    <a href="#" class="mt-8 inline-block bg-[#4A5C43] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#242922] transition-all duration-300 transform hover:scale-105">Shop All Collections</a>
                </div>
            </div>
        </section>
}

export default Container