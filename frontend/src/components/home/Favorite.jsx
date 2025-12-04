import React, { useEffect, useState } from 'react'
import axios from 'axios';
import FavouriteSkeleton from './FavouriteSkeleton';
import FavoriteCard from './FavoriteCard';
const Favorite = () => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:4000/api/v1/product/random');
                setTimeout(()=>{
                    setData(res.data.products || [])                 
                    setLoading(false)
                },5000);
            } catch (error) {
                console.error('Error fetching products:', error)
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    return (
        <div className="bg-[#F8F5F1]">
            <div className="flex flex-col items-center mt-[100px] mb-[70px]">
                {/* Heading */}
                <p className="font-[SFMono-Regular] font-medium text-5xl">
                    Fan Favorites
                </p>
                <p className="mt-[5px] text-gray-600 font-normal text-[17px] 
                font-[Segoe UI Symbol]">
                    Discover the pots our community loves the most.
                </p>

                {/* Collection Grid */}
                <div className="grid grid-cols-4 gap-8 mt-10 w-[90%] mx-auto ">
                    {loading ? (
                        <>
                            {[...Array(4)].map((_, i) => (
                                <FavouriteSkeleton key={i} />
                            ))}
                        </>
                    ) : (
                        data.map((item, key) => (
                            <FavoriteCard
                                key={key}
                                image={item.images?.[0]}
                                name={item.name}
                                description={item.description}
                                price={item.price}
                                id={item._id}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default Favorite