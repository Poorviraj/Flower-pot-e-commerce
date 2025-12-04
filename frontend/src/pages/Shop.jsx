import React, { useEffect, useState } from "react";
import axios from "axios";
import useDebounce from "../hooks/useDebounce";
import { FaArrowLeft, FaArrowRight, FaArrowDown } from "react-icons/fa6";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import FavouriteSkeleton from "../components/home/FavouriteSkeleton";
import CategorySkeleton from "../components/skeleton/CategorySkeleton";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const API_BASE_URL = "http://localhost:4000/api/v1/product";

const Shop = () => {


    const dispatch = useDispatch();

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);
    const [Catloading, setCatLoading] = useState(false);

    // Filters
    const [selectedCategory, setSelectedCategory] = useState("");
    const [priceRange, setPriceRange] = useState(5000);
    const [sortBy, setSortBy] = useState("");

    // Pagination
    const [page, setPage] = useState(1);
    const [limit] = useState(9);
    const [totalProducts, setTotalProducts] = useState(0);

    // Fetch categories
    const fetchCategories = async () => {
        try {
            setCatLoading(true);
            const res = await axios.get(`${API_BASE_URL}/getCategory`);
            if (res.data.success) {
                
                setCategories(res.data.categories);
                setCatLoading(false);
            }
        } catch (error) {
            setCatLoading(false);
            toast.error("Failed to load categories");
        }
    };

    // Fetch products
    const fetchProducts = async () => {
        try {
            setLoading(true);

            const res = await axios.get(`${API_BASE_URL}/`, {
                params: {
                    search: "",
                    category: selectedCategory,
                    maxPrice: priceRange,
                    sort: sortBy,
                    page,
                    limit,
                },
            });

            if (!res.data.success) {
                toast.error(res.data.message);
                return;
            }

            
            setProducts(res.data.products);
            setTotalProducts(res.data.totalProducts);
            setLoading(false);

        } catch (error) {
            toast.error("Failed to load products");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const debouncedCategory = useDebounce(selectedCategory, 500);
    const debouncedPrice = useDebounce(priceRange, 500);
    const debouncedSort = useDebounce(sortBy, 500);
    const debouncedPage = useDebounce(page, 300);

    useEffect(() => {
        fetchProducts();
    }, [debouncedCategory, debouncedPrice, debouncedSort, debouncedPage]);


    const totalPages = Math.ceil(totalProducts / limit);

    return (
        <div className="pt-[62px] bg-[#F9F6F1]">
            {/* HERO SECTION */}
            <section id="shop-hero" className="relative h-[450px] bg-[#404e34]">
                <div className="absolute inset-0">
                    <img
                        className="w-full h-full object-cover opacity-20"
                        src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2335df88f7-bb9953a598685094afd9.png"
                        alt=""
                    />
                </div>
                <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
                    <h1 className="text-5xl md:text-7xl font-bold font-serif tracking-tight">
                        Our Handcrafted Pots
                    </h1>
                    <p className="max-w-2xl text-lg text-gray-200">
                        Discover the perfect home for your plants from our artisan-made pottery.
                    </p>
                </div>
            </section>

            {/* MAIN CONTENT */}
            <section className="container mx-auto px-6 py-16">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* FILTERS SIDEBAR */}
                    <aside className="w-full md:w-1/4 lg:w-1/5 space-y-8">
                        {/* Categories */}
                        <div>
                            <h3 className="font-serif text-xl font-semibold mb-4 border-b pb-2 border-green-950/20">
                                Categories
                            </h3>
                            <ul className="space-y-3 text-[#A0A0A0]">
                                <li
                                    className={`cursor-pointer ${selectedCategory === "" ? "text-[#B06638]" : ""
                                        }`}
                                    onClick={() => setSelectedCategory("")}
                                >
                                    All Pots
                                </li>

                                {
                                    Catloading ? (
                                        <CategorySkeleton />
                                    ) : (categories.map((cat) => (
                                        <li
                                            key={cat._id}
                                            className={`cursor-pointer ${selectedCategory === cat._id ? "text-[#B06638]" : ""
                                                }`}
                                            onClick={() => setSelectedCategory(cat._id)}
                                        >
                                            {cat.name}
                                        </li>
                                    )))
                                }
                            </ul>
                        </div>

                        {/* Price Filter */}
                        <div>
                            <h3 className="font-serif text-xl font-semibold mb-4 border-b pb-2 border-green-950/20">
                                Filter by Price
                            </h3>
                            <input
                                type="range"
                                min="1000"
                                max="5000"
                                value={priceRange}
                                onChange={(e) => setPriceRange(e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
                            />
                            <div className="flex justify-between text-sm mt-2">
                                <span>₹1999</span>
                                <span>₹{priceRange}</span>
                            </div>
                        </div>

                        {/* Size (Static — or make dynamic later) */}
                        {/* <div>
                            <h3 className="font-serif text-xl font-semibold mb-4 border-b pb-2 border-green-950/20">
                                By Size
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                <button className="px-4 py-2 border rounded-full text-sm hover:bg-[#4A5C43] hover:text-white">
                                    Small
                                </button>
                                <button className="px-4 py-2 border rounded-full text-sm hover:bg-[#4A5C43] hover:text-white">
                                    Medium
                                </button>
                                <button className="px-4 py-2 border rounded-full text-sm hover:bg-[#4A5C43] hover:text-white">
                                    Large
                                </button>
                            </div>
                        </div> */}
                    </aside>

                    {/* PRODUCTS GRID */}
                    <div className="w-full md:w-3/4 lg:w-4/5">
                        <div className="flex justify-between items-center mb-8">
                            <p className="text-black/80">
                                Showing {(page - 1) * limit + 1}-
                                {Math.min(page * limit, totalProducts)} of {totalProducts} results
                            </p>

                            <div className="relative">
                                <select
                                    className="appearance-none cursor-pointer bg-white border rounded-md py-2 pl-3 pr-10 text-sm"
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="">Sort by default</option>
                                    <option value="popularity">Sort by popularity</option>
                                    <option value="latest">Sort by latest</option>
                                    <option value="low-high">Price: low to high</option>
                                    <option value="high-low">Price: high to low</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                    <FaArrowDown />
                                </div>
                            </div>
                        </div>

                        {/* PRODUCT CARDS */}
                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" >
                                {[...Array(4)].map((_, i) => (
                                    <FavouriteSkeleton key={i} />
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products.map((p) => (
                                    <div key={p._id} className="group">
                                        <div className="bg-white rounded-lg shadow-sm hover:shadow-xl overflow-hidden">

                                            {/* CLICKABLE IMAGE ONLY */}
                                            <Link to={`/product/${p._id}`}>
                                                <div className="relative h-80 overflow-hidden cursor-pointer">
                                                    <img
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                        src={p.images[0]}
                                                        alt={p.name}
                                                    />
                                                </div>
                                            </Link>

                                            {/* DETAILS + ADD TO CART */}
                                            <div className="p-5 text-center">
                                                <h4 className="text-lg font-serif">{p.name}</h4>
                                                <p className="text-[#A0A0A0] font-semibold mt-1">
                                                    ₹{p.price}
                                                </p>

                                                <button
                                                onClick={() => dispatch(addToCart(p))}
                                                    className="bg-[#4A5C43] mt-4 w-full text-white py-2 rounded-md cursor-pointer opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                                                >
                                                    Add to Cart
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                ))}
                            </div>


                        )}

                        {/* PAGINATION */}
                        <div className="flex justify-center items-center mt-12 space-x-2">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                                className="px-4 py-3 bg-white border cursor-pointer border-[#4A5C43] rounded-md"
                            >
                                <FaArrowLeft />
                            </button>

                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setPage(i + 1)}
                                    className={`px-4 py-2 border-[#4A5C43] rounded-md ${page === i + 1
                                        ? "bg-[#4A5C43] text-white"
                                        : "bg-white text-black"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                disabled={page === totalPages}
                                onClick={() => setPage(page + 1)}
                                className="px-4 py-3 bg-white border-[#4A5C43] cursor-pointer border rounded-md"
                            >
                                <FaArrowRight />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Shop;
