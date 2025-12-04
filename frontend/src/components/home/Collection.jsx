import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Collection = () => {
    return (
        <div className="bg-white">
            <div className="flex flex-col items-center mt-[100px] mb-[70px]">
                {/* Heading */}
                <p className="font-[SFMono-Regular] font-medium text-5xl">
                    Our Collections
                </p>
                <p className="mt-[5px] text-gray-600 font-normal text-[17px] 
                font-[Segoe UI Symbol]">
                    Curated styles for every plant and personality.
                </p>

                {/* Collection Grid */}
                <div className="grid grid-cols-3 gap-8 mt-10 max-w-7xl">

                    {/* First Card */}
                    <div className="group relative overflow-hidden rounded-lg shadow-lg">
                        <div className="h-96 overflow-hidden">
                            <img
                                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/147c2cadba-3a45dc8ce29c3d3f1a3d.png"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                alt="A collection of minimalist, sleek ceramic pots in neutral colors like white, grey, and beige, arranged on a wooden shelf. Modern design."
                            />
                        </div>

                        <div className="absolute inset-0 bg-black/40 flex items-end">
                            <div className="p-6 text-white">
                                <h3 className="text-3xl font-[SFMono-Regular]  font-bold">
                                    Ceramic Charm
                                </h3>
                                <Link
                                    to='/shop'
                                    className="mt-2 inline-flex items-center font-semibold text-white border-b-2 border-white group-hover:text-green-900 group-hover:border-green-900 transition-all duration-300"
                                >
                                    Explore Now
                                    <FaArrowRight className="ml-2 text-sm group-hover:text-green-900 group-hover:translate-x-1 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Second Card */}
                    <div className="group relative overflow-hidden rounded-lg shadow-lg">
                        <div className="h-96 overflow-hidden">
                            <img
                                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/f83e3c5f33-dd0b35851c213d16a2b2.png"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                alt="Warm, rustic terracotta pots of various sizes with a classic, earthy texture, some with succulents, on a stone patio. Rustic style."
                            />
                        </div>

                        <div className="absolute inset-0 bg-black/40 flex items-end">
                            <div className="p-6 text-white">
                                <h3 className="text-3xl font-[SFMono-Regular] font-bold">
                                    Earthy Terracotta
                                </h3>
                                <Link
                                    to='/shop'
                                    className="mt-2 inline-flex items-center font-semibold text-white border-b-2 border-white group-hover:text-green-900 group-hover:border-green-900 transition-all duration-300"
                                >
                                    Explore Now
                                    <FaArrowRight className="ml-2 text-sm group-hover:text-green-900 group-hover:translate-x-1 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Thired Card */}
                    <div className="group relative overflow-hidden rounded-lg shadow-lg">
                        <div className="h-96 overflow-hidden">
                            <img
                                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/672fc6bb93-d6a538f0b46e1dc7a0d2.png"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                alt="MStylish hanging planters made of macrame and ceramic, holding trailing plants like ivy and string of pearls, against a clean white wall. Bohemian style."
                            />
                        </div>

                        <div className="absolute inset-0 bg-black/40 flex items-end">
                            <div className="p-6 text-white">
                                <h3 className="text-3xl font-[SFMono-Regular] font-bold">
                                    Hanging Gardens
                                </h3>
                                <Link
                                    to='/shop'
                                    className="mt-2 inline-flex items-center font-semibold text-white border-b-2 border-white group-hover:text-green-900 group-hover:border-green-900 transition-all duration-300"
                                >
                                    Explore Now
                                    <FaArrowRight className="ml-2 text-sm group-hover:text-green-900 group-hover:translate-x-1 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default Collection
