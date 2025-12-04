const { uploadFilesToCloudinary } = require('../utils/fileUploader');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const ProductCategory = require('../models/ProductCategory');

exports.createProduct = async (req, res) => {
    try {
        const { name, category, price, description, stock } = req.body;
        if (!name || !price) {
            return res.status(400).json({
                success: false,
                message: "Name and price are required"
            })
        }
        if (!req.files || !req.files.images) {
            return res.status(400).json({
                success: false,
                message: "At least one image is required"
            })
        }

        const uploadedImages = await uploadFilesToCloudinary(req.files.images, "flower_pots_store");

        const findCategory = await ProductCategory.findById(category);
        if (!findCategory) {
            return res.status(401).json({
                success: false,
                message: "Category did't found"
            })
        }

        const product = await Product.create({
            name,
            category: findCategory._id,
            price,
            description,
            stock: stock || 0,
            images: uploadedImages
        })

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        })

    } catch (error) {
        console.log("Error creating product:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while creating the product",
            error: error.message,
        })
    }
}

exports.getAllProducts = async (req, res) => {
    try {
        let {
            category,
            search,
            minPrice,
            maxPrice,
            sort,
            page = 1,
            limit = 9
        } = req.query;

        const filter = {};

        // CATEGORY FILTER
        if (category) {

            // Validate category ID
            if (!mongoose.Types.ObjectId.isValid(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID format",
                });
            }

            const checkCategory = await ProductCategory.findById(category);
            if (!checkCategory) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found",
                });
            }

            filter.category = category;
        }

        // SEARCH FILTER
        if (search) {
            filter.name = { $regex: search, $options: "i" };
        }

        // PRICE FILTER
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        // SORTING
        let sortOption = {};
        if (sort === "latest") sortOption = { createdAt: -1 };
        if (sort === "low-high") sortOption = { price: 1 };
        if (sort === "high-low") sortOption = { price: -1 };
        if (sort === "popularity") sortOption = { sold: -1 }; // OPTIONAL

        // PAGINATION
        page = Number(page);
        limit = Number(limit);
        const skip = (page - 1) * limit;

        // COUNT (for pagination)
        const totalProducts = await Product.countDocuments(filter);

        // FETCH PRODUCTS
        const products = await Product.find(filter)
            .populate("category")
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            success: true,
            message: products.length ? "Products fetched successfully" : "No products found",
            products,
            totalProducts,
            page,
            totalPages: Math.ceil(totalProducts / limit),
        });

    } catch (error) {
        console.error("Error while fetching products:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch products",
            error: error.message,
        });
    }
};

exports.searchProduct = async (req, res) => {
    try {
        const q = req.query.query || "";

        if (!q.trim()) return res.json([]);

        const products = await Product.find({
            name: { $regex: q, $options: "i" }
        });

        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json([]);
    }
};


exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id).populate('category');

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            product,
        });
    } catch (error) {
        console.error("Error while fetching the particular product", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch product details",
            error: error.message,
        });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const product = await Product.findById(id).populate('category');
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // ✅ Handle image uploads if provided
        if (req.files && req.files.images) {
            const uploadedImages = await uploadFilesToCloudinary(
                req.files.images,
                "flower_pots_store"
            );

            // Replace or append images based on flag
            if (req.body.replaceImages === "true") {
                product.images = uploadedImages;
            } else {
                product.images.push(...uploadedImages);
            }
        }

        // ✅ Update other fields
        Object.keys(updates).forEach((key) => {
            if (key !== "replaceImages") {
                product[key] = updates[key];
            }
        });

        await product.save();

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product,
        });
    } catch (error) {
        console.error("Error updating product:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update product",
            error: error.message,
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // Optional: If you want to delete images from Cloudinary too,
        // you’d need to store public_id in DB instead of just URLs.
        // For now, we’ll skip Cloudinary deletion since only URLs are stored.

        await Product.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting product:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete product",
            error: error.message,
        });
    }
};

exports.getRandomProducts = async (req, res) => {
    try {
        const { id } = req.params;                 // optional
        const limit = parseInt(req.query.limit) || 4; // default 4

        let matchStage = {};

        // If ID exists → exclude that product
        if (id) {
            matchStage = {
                _id: { $ne: new mongoose.Types.ObjectId(id) }
            };
        }

        const randomProducts = await Product.aggregate([
            { $match: matchStage },
            { $sample: { size: limit } }
        ]);

        res.status(200).json({
            success: true,
            count: randomProducts.length,
            products: randomProducts
        });

    } catch (error) {
        console.error("Error fetching random products:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};



// Product Category
exports.createProductCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            })
        }

        if (!req.files || !req.files.images) {
            return res.status(400).json({
                success: false,
                message: "An image is required"
            })
        }

        const uploadedImages = await uploadFilesToCloudinary(req.files.images, "flower_pots_store");

        const createCategory = await ProductCategory.create({
            name,
            image: uploadedImages[0],
            description
        });

        return res.status(201).json({
            success: true,
            message: "Product Category created successfully",
            createCategory
        })

    } catch (error) {
        console.log("Error creating product Category:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while creating the product Category",
            error: error.message,
        })
    }
}

exports.getAllCategory = async (req, res) => {
    try {

        const categories = await ProductCategory.find();

        // If no categories found
        if (!categories || categories.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No categories found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "all category fetched successfully",
            categories,
        })

    } catch (error) {
        console.log("Error while fething product Category:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while fetching the product Category",
            error: error.message,
        })
    }
}