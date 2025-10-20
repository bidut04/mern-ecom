import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/mongodb.js';

// Function to add a product
const addProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            subCategory,
            sizes,
            bestseller
        } = req.body;

        // Collect uploaded images
        const images = [
            req.files.image1?.[0],
            req.files.image2?.[0],
            req.files.image3?.[0],
            req.files.image4?.[0]
        ].filter(Boolean); // Filter out any undefined values

        if (images.length === 0) {
            return res.status(400).json({ success: false, message: "No images provided" });
        }

        // Upload images to Cloudinary
        const imageUrls = await Promise.all(
            images.map(async (item) => {
                const result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                console.log(result);
                
                return result.secure_url;
            })
        );

        // Prepare product data
        const productData = {
            name,
            description,
            price: Number(price),
            image: imageUrls,
            category,
            subCategory,
            sizes: JSON.parse(sizes),
            bestseller: bestseller === "true",
            date: Date.now()
        };

        // Create a new product
        const product = new productModel(productData);
        await product.save();

        // Respond with success
        res.json({ success: true, message: "Product added", product });
    } catch (err) {
        console.error(err); // Log error for debugging
        res.status(500).json({ success: false, message: err.message });
    }
};

// Function to remove a product
const removeProduct = async (req, res) => {
    try {
       await productModel.findByIdAndDelete(req.body.id)
        
        res.json({ success: true, message: "Product removed" });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
};


// Function to list all products
const productList = async (req, res) => {
    try {
        const products = await productModel.find();
        res.json({ success: true, products });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
};

// Function to get information for a single product
const singleProductInfo = async (req, res) => {
    try {
        const { id } = req.body; // Assuming ID is passed as a route parameter
        const product = await productModel.findById(id);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        res.json({ success: true, product });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
};

export { addProduct, removeProduct, productList, singleProductInfo };
