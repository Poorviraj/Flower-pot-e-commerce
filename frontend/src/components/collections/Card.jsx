import React from 'react'
import { FaArrowRight } from "react-icons/fa6";

const Card = ({image,name,description,id,key}) => {
    return (
        <div key={key} className="group overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-xl transition-shadow duration-300">
                        <div className="h-80 overflow-hidden">
                            <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={image} alt="minimalist white ceramic flower pot with a lush green succulent plant, on a light wood surface, soft natural light, elegant style"/>
                        </div>
                        <div className="p-6 text-center">
                            <h3 className="text-2xl font-serif text-black mb-2">{name}</h3>
                            <p className="text-black/60 mb-4">{description}</p>
                            <a href="#" className="flex items-center justify-center text-[#BD7B62] font-semibold tracking-wide group-hover:underline">
                                View Collection <FaArrowRight className="ml-1 mt-0.5 transform group-hover:translate-x-1 transition-transform duration-300" /> 
                            </a>
                        </div>
                    </div>
    )
}

export default Card