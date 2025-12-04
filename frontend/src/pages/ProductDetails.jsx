import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";
import { IoIosArrowForward } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, decreaseQty, increaseQty, removeFromCart } from "../redux/cartSlice";

const API_BASE_URL = "http://localhost:4000/api/v1/product";

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedColor, setSelectedColor] = useState('Terracotta');
    const [selectedSize, setSelectedSize] = useState(`Medium (6')`);
    const [activeTab, setActiveTab] = useState("description");
    const [fourData, setFoutData] = useState([]);


    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems || []);

    const isInCart = cartItems.some(
        (item) => item && item._id === product?._id
    );
    const cartItem = cartItems.find(
        (item) => item && item._id === product?._id
    );
    const quantity = cartItem?.quantity || 1;




    const [mainImage, setMainImage] = useState("");

    const fetchProduct = async () => {
        const res = await axios.get(`${API_BASE_URL}/${id}`);
        setProduct(res.data.product);

        // Set main image from first image
        if (res.data.product?.images?.length > 0) {
            setMainImage(res.data.product.images[0]);
        }
    };

    const mathProduct = async () => {
        const res = await axios.get(
            `${API_BASE_URL}/random/${product?._id || ""}?limit=4`
        );
        setFoutData(res.data.products);
    };


    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        fetchProduct();        // fetch product whenever product id changes
    }, [id]);

    useEffect(() => {
        if (product?._id) {
            mathProduct();     // fetch 4 random products after product loads
        }
    }, [product]);

    if (!product) return <p>Loading...</p>;

    return (
        <div className="pt-[62px] bg-[#F5F1ED]">

            <main id="main-product-section" className="container mx-auto px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* ---------------- IMAGE GALLERY (DYNAMIC) ---------------- */}
                    <div id="product-gallery" className="flex flex-col-reverse md:flex-row gap-4">

                        {/* ----- Thumbnails ----- */}
                        <div id="thumbnail-container" className="flex md:flex-col gap-4 w-full md:w-24">
                            {product.images?.map((img, index) => (
                                <div
                                    key={index}
                                    className={`h-24 w-full cursor-pointer border-2 rounded-lg p-1 ${mainImage === img ? "border-[#4D5D53]" : "border-transparent"
                                        }`}
                                    onClick={() => setMainImage(img)}
                                >
                                    <img
                                        className="w-full h-full object-cover rounded-md"
                                        src={img}
                                        alt={product.name}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* ----- Main Image ----- */}
                        <div id="main-image-container" className="flex-1">
                            <div className="h-128 w-full rounded-lg overflow-hidden bg-white shadow-sm">
                                <img
                                    className="w-full h-full object-cover"
                                    src={mainImage}
                                    alt={product.name}
                                />
                            </div>
                        </div>

                    </div>

                    {/* ---------------- PRODUCT DETAILS (DYNAMIC) ---------------- */}
                    <div id="product-details" className="flex flex-col gap-6">

                        {/* Breadcrumb */}
                        <nav aria-label="Breadcrumb">
                            <ol className="flex items-center gap-2 text-xs text-[#A9A9A9]">
                                <li><a href="/" className="hover:underline">Home</a></li>
                                <li><IoIosArrowForward /></li>
                                <li><a href="/shop" className="hover:underline">Shop</a></li>
                                <li><IoIosArrowForward /></li>
                                <li><span>{product.name}</span></li>
                            </ol>
                        </nav>

                        {/* Name */}
                        <h1 className="text-4xl font-[playfair] font-semibold mt-2 text-black">
                            {product.name}
                        </h1>

                        {/* Description */}
                        <p className="mt-4 text-black/80 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Price */}
                        <div className="text-4xl font-[playfair] font-bold text-[#4D5D53]">
                            ₹ {product.price}
                        </div>

                        {/* COLOR SELECTION */}
                        <div className="mt-2">
                            <h3 className="font-semibold text-black text-sm mb-2">Colors</h3>

                            <div className="flex items-center gap-3">
                                {[
                                    { name: "Terracotta", color: "#b35438" },
                                    { name: "Cream", color: "#A37B73" },
                                    { name: "Black", color: "#6B5B55" }
                                ].map((c, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setSelectedColor(c.name)}
                                        className={`w-8 h-8 rounded-full cursor-pointer border-2 transition-transform 
                    hover:scale-110 ${selectedColor === c.name
                                                ? "border-[#4D5D53] ring-2 ring-offset-2 ring-[#4D5D53]"
                                                : "border-transparent"
                                            }`}
                                        style={{ background: c.color }}
                                        title={c.name}
                                    ></div>
                                ))}
                            </div>
                        </div>

                        {/* SIZE SELECTION */}
                        <div className="mt-2">
                            <h3 className="font-semibold text-black text-sm mb-2">Select Size:</h3>

                            <div className="flex items-center gap-3">
                                {["Small (4')", "Medium (6')", "Large (8')"].map((size, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 rounded-full cursor-pointer text-sm border transition-all
                    ${selectedSize === size
                                                ? "bg-[#4D5D53] text-white border-[#4D5D53]"
                                                : "border-gray-300 text-black hover:bg-[#4D5D53] hover:text-white"
                                            }`}
                                    >
                                        {size}
                                    </div>
                                ))}
                            </div>
                        </div>


                        {/* QUANTITY + ADD TO CART */}
                        <div id="product-actions" className="flex items-center gap-4 mt-4">
                            <div className="flex items-center border border-gray-300 rounded-full">
                                <button onClick={() => dispatch(decreaseQty(product._id))} className="px-4 py-3 cursor-pointer text-[#A9A9A9] hover:text-black">
                                    <FaMinus />
                                </button>
                                <span className="px-4 font-semibold">{quantity}</span>
                                <button onClick={() => dispatch(increaseQty(product._id))} className="px-4 py-3 cursor-pointer text-[#A9A9A9] hover:text-black">
                                    <FaPlus />
                                </button>
                            </div>

                            {isInCart ? (
                                <button
                                    onClick={() => dispatch(removeFromCart(product._id))}
                                    className="flex-1 bg-red-600 text-white font-semibold py-3 px-8 rounded-full cursor-pointer hover:bg-red-700 transition-colors shadow-md"
                                >
                                    Remove from Cart
                                </button>
                            ) : (
                                <button
                                    onClick={() => dispatch(addToCart(product))}
                                    className="flex-1 bg-[#4D5D53] text-white font-semibold py-3 px-8 rounded-full cursor-pointer hover:bg-[#28302b] transition-colors shadow-md"
                                >
                                    Add to Cart
                                </button>
                            )}


                            <button className="border border-gray-300 px-3 py-3 rounded-full text-[#A9A9A9] hover:text-[#C87E68] hover:border-[#C87E68] transition-colors">
                                <CiHeart className="text-[20px]" />
                            </button>
                        </div>

                        {/* META DATA */}
                        <div id="product-meta" className="border-t pt-6 mt-4 space-y-2 text-sm">
                            <p><span className="font-semibold text-black">SKU:</span> <span className="text-[#A9A9A9]">{product._id}</span></p>
                            <p><span className="font-semibold text-black">Category:</span> <span className="text-[#A9A9A9]">{product.category?.name || "Terracotta Pot"}</span></p>
                            {/* <p><span className="font-semibold text-black">Tags:</span> <span className="text-[#A9A9A9]">{product.tags?.join(", ")}</span></p> */}
                        </div>

                    </div>

                </div>
            </main>


            <section id="product-info-tabs" className="bg-white/50 py-16">
                <div className="container mx-auto px-8">

                    {/* ------------ TABS HEADER ------------ */}
                    <div className="border-b border-gray-200">
                        <nav className="flex gap-8 -mb-px">
                            {[
                                { id: "description", label: "Description" },
                                { id: "specs", label: "Specifications" },
                                { id: "reviews", label: "Reviews (121)" },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`py-4 px-1 cursor-pointer border-b-2 font-semibold transition-colors ${activeTab === tab.id
                                        ? "border-brand-green text-brand-green"
                                        : "border-transparent text-[#A9A9A9] hover:border-brand-gray"
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* ------------ TABS CONTENT ------------ */}
                    <div className="py-8 text-brand-dark/80 leading-loose">

                        {/* DESCRIPTION TAB */}
                        {activeTab === "description" && (
                            <div>
                                <h3 className="font-[playfair] text-2xl font-bold text-black/80 mb-4">
                                    Timeless Design, Thriving Plants
                                </h3>
                                <p className=" text-gray-700 " >
                                    Discover the perfect harmony of form and function with our Classic Terracotta Pot. For centuries, gardeners have trusted terracotta for its porous nature, which allows air and water to move through the sides of the pot, ensuring your plants don't suffer from root rot. This natural material helps balance moisture levels, creating an ideal environment for a wide variety of plants, from succulents and cacti to lush ferns and vibrant flowers.
                                </p>
                                <p className="mt-4 text-gray-700 ">
                                    Each pot is uniquely crafted, featuring subtle variations that add to its rustic charm. The warm, earthy tones of the terracotta clay evolve over time, developing a beautiful patina that tells the story of your gardening journey. Our classic design includes a drainage hole and a matching saucer to protect your surfaces, making it a practical and stylish choice for any indoor or outdoor space.
                                </p>
                            </div>
                        )}

                        {/* SPECIFICATIONS TAB */}
                        {activeTab === "specs" && (
                            <div>
                                <h3 className="font-[playfair] text-2xl font-bold text-black/80 mb-4">
                                    Product Specifications
                                </h3>
                                <ul className="list-disc text-gray-700 pl-6">
                                    <li>Material: High-quality Terracotta</li>
                                    <li>Diameter: 8 inches</li>
                                    <li>Weight: 450g</li>
                                    <li>Drainage hole included</li>
                                    <li>Perfect for indoor & outdoor</li>
                                </ul>
                            </div>
                        )}

                        {/* REVIEWS TAB */}
                        {activeTab === "reviews" && (
                            <div>
                                <h3 className="text-2xl font-[playfair] font-bold">Customer Reviews</h3>
                                <p className="mt-4 text-gray-700 italic">⭐ 4.8/5 from 121 Reviews</p>
                                <p className="mt-2 text-gray-700 italic">"Amazing pot! My plants love it!" – Rajesh</p>
                                <p className="mt-2 text-gray-700 italic">"Premium quality, worth the money." – Aditi</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>


            <section id="related-products" class="py-20">
                <div class="container mx-auto px-8">
                    <h2 class="text-center text-3xl font-[playfair] font-bold text-black/80 mb-10">You Might Also Like</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* <!-- Product Card 1 --> */}

                        {
                            fourData.map((data) => (
                                <Link to={`/product/${data._id}`} key={data._id} className="group">
                                    <div className="h-80 rounded-lg overflow-hidden bg-white shadow-sm relative">
                                        <img
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            src={data.images[0]}
                                            alt={data.name}
                                        />
                                    </div>
                                    <div className="mt-4 text-center">
                                        <h3 className="font-semibold text-black/70">{data.name}</h3>
                                        <p className="text-gray-500 font-medium mt-1">₹{data.price}</p>
                                    </div>
                                </Link>
                            ))

                        }
                    </div>
                </div>
            </section>

        </div>
    );
};

export default ProductDetails;
