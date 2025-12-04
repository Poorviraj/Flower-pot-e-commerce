import React from 'react'
import Container from '../components/home/Container'
import Collection from '../components/home/Collection'
import Favorite from '../components/home/Favorite'
import Quality from '../components/home/Quality'

import { FaLeaf } from "react-icons/fa";
import { IoDiamondSharp } from "react-icons/io5";
import { FaTruckFast } from "react-icons/fa6";

const Home = () => {
    return (
        <div className="flex flex-col bg-[#F8F5F1]">
            <Container />

            <Collection />

            <Favorite />

            <div className=' bg-white flex items-center justify-center ' >
                <div className=' w-[90%] mx-auto flex items-center justify-between mt-[100px] mb-[70px] ' >
                    <Quality name={"Sustainable Materials"} description={"Crafted with eco-friendly clays and glazes, because we care about our planet."} icon={FaLeaf} />
                    <Quality name={"Artisan Quality"} description={"Each pot is uniquely handcrafted by skilled artisans, ensuring no two are exactly alike."} icon={IoDiamondSharp} />
                    <Quality name={"Free Shipping"} description={"Enjoy complimentary shipping on all orders over ₹2000, delivered safely to your door."} icon={FaTruckFast} />
                </div>
            </div>

        </div>
    )
}

export default Home
