import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../../redux/cartSlice';

const FavoriteCard = ({ image, name, description, price, id }) => {
    const dispatch = useDispatch();

    // Payload to send to Redux
    const product = {
        _id: id,
        name,
        price,
        images: [image],
    };

    return (
        <div id="product-card-1" className="bg-white rounded-lg shadow-sm overflow-hidden group">
            <div className="h-72 overflow-hidden relative">
                <img className="w-full h-full object-cover" src={image} alt={description} />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={() => dispatch(addToCart(product))}
                        className="bg-[#4A5C43] text-white py-2 px-6 cursor-pointer rounded-full font-semibold"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
            <div className="p-4 text-center">
                <Link
                    to={`/product/${id}`}
                    className="font-semibold text-lg text-black cursor-pointer hover:text-gray-500 transition-all duration-150"
                >
                    {name}
                </Link>
                <p className="text-[#92663C] font-bold mt-1">₹{price}</p>
            </div>
        </div>
    );
};

export default FavoriteCard;
