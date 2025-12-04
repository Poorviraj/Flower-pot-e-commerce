import React from 'react'

const Subscribe = () => {
    return (
        <section id="newsletter-cta" class="bg-[#4A5C43]">
            <div class="container mx-auto px-6 py-16 text-center text-white">
                <h2 class="text-4xl font-[Cambria] font-bold">Join Our Growing Community</h2>
                <p class="mt-4 max-w-2xl text-[17px] mx-auto">Get exclusive offers, plant care tips, and a weekly dose of green inspiration delivered straight to your inbox.</p>
                <div class="mt-8 max-w-lg mx-auto">
                    <form class="flex flex-col sm:flex-row gap-4">
                        <input type="email" placeholder="Enter your email" class="grow w-full px-4 py-3 rounded-full text-gray-500 text-[17px] bg-white focus:outline-none focus:ring-2 focus:ring-gray-200/50" />
                            <button type="submit" class="bg-[#8B5E3C] text-white font-semibold py-3 px-8 rounded-full hover:bg-white hover:text-[#8B5E3C] cursor-pointer transition-colors duration-300">Subscribe</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Subscribe