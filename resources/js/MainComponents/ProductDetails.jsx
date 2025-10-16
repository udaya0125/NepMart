import React, { useState } from "react";
import {
    Star,
    Flame,
    Minus,
    Plus,
    Heart,
    MessageCircle,
    Share2,
    CheckCircle,
    Truck,
    Shield,
    ChevronUp,
    ChevronDown,
    BarChart2,
    Check,
    DollarSign,
} from "lucide-react";

const productData = {
    id: 1,
    name: "Longines Watchmaking Tradition 25.5 mm Watch",
    price: 22,
    rating: 5,
    images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1547996160-81dfd9c4b1cd?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1518131672697-613becd4fab5?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
    ],
    discount: null,
    shortDescription:
        "Elegant traditional watch with precision movement and classic design.",
    longDescription:
        "The Longines Watchmaking Tradition collection embodies the brand's expertise and heritage. This 25.5 mm watch features a sleek stainless steel case, scratch-resistant sapphire crystal, and a precise quartz movement. The elegant white dial with Roman numerals and blue hands offers a timeless look suitable for both formal and casual occasions.",
    sizes: ["20mm", "22mm", "25.5mm"],
    colors: ["Silver", "Rose Gold", "Black"],
    inStock: true,
    stockQuantity: 15,
    reviews: [
        {
            user: "Sarah Johnson",
            rating: 5,
            comment:
                "Absolutely beautiful! The craftsmanship is outstanding and it keeps perfect time.",
            date: "2024-01-15",
        },
        {
            user: "Michael Chen",
            rating: 5,
            comment:
                "Great value for money. Looks much more expensive than it is.",
            date: "2024-01-08",
        },
    ],
    estimatedDelivery: "3-5 business days",
    freeShipping: true,
    returns: "30-day free returns",
    features: [
        "Water Resistant",
        "Sapphire Crystal",
        "Stainless Steel",
        "Quartz Movement",
    ],
    brand: "Longines",
    category: "Watches",
    sku: "LNG-TRD-255",
};

const ProductDetails = ({ product = productData }) => {
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState("description");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");

    const decrementQuantity = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const incrementQuantity = () => {
        setQuantity(quantity + 1);
    };

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                className={`w-4 h-4 md:w-5 md:h-5 ${
                    i < rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                }`}
            />
        ));
    };

    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            {/* Product Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Side - Product Images */}
                    <div className="flex flex-col gap-6 sticky top-20 self-start">
                        <div className="flex flex-col lg:flex-row gap-4">
                            {/* Thumbnail Column */}
                            <div className="flex lg:flex-col gap-2 order-2 lg:order-1">
                                <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
                                    {product.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImage(idx)}
                                            className={`flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 bg-gray-100 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                                                selectedImage === idx
                                                    ? "border-blue-500 ring-2 ring-blue-200"
                                                    : "border-transparent hover:border-gray-300"
                                            }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`Thumbnail ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Main Image */}
                            <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden relative order-1 lg:order-2">
                                {product.discount && (
                                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-sm font-semibold rounded-full z-10">
                                        -{product.discount}%
                                    </div>
                                )}
                                <div className="aspect-square flex items-center justify-center p-8">
                                    <img
                                        src={product.images[selectedImage]}
                                        alt={product.name}
                                        className="w-full h-full object-contain rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Features Bar */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 border border-gray-200 bg-white rounded-2xl shadow-sm overflow-hidden">
                            <div className="flex items-center justify-center gap-3 py-4 px-4">
                                <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                <span className="font-semibold text-gray-900 text-sm text-center">
                                    100% Original
                                </span>
                            </div>
                            <div className="flex items-center justify-center gap-3 py-4 px-4">
                                <DollarSign className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                <span className="font-semibold text-gray-900 text-sm text-center">
                                    Lowest Price
                                </span>
                            </div>
                            <div className="flex items-center justify-center gap-3 py-4 px-4">
                                <Truck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                <span className="font-semibold text-gray-900 text-sm text-center">
                                    {product.freeShipping
                                        ? "Free Shipping"
                                        : "Fast Shipping"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Product Details */}
                    <div className="space-y-6">
                        {/* Header */}
                        <div>
                            <div className="text-sm text-gray-600 mb-2">
                                Brand:{" "}
                                <span className="font-semibold text-gray-900">
                                    {product.brand}
                                </span>
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                                {product.name}
                            </h1>

                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                                <div className="flex items-center gap-2">
                                    {product.discount && (
                                        <span className="text-gray-400 line-through text-lg">
                                            $
                                            {(
                                                product.price /
                                                (1 - product.discount / 100)
                                            ).toFixed(0)}
                                        </span>
                                    )}
                                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                                        ${product.price}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    {renderStars(product.rating)}
                                    <span className="text-sm text-gray-600">
                                        ({product.reviews.length} review
                                        {product.reviews.length !== 1 ? "s" : ""})
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <Flame className="w-4 h-4 text-red-500" />
                                <span className="text-sm font-medium text-gray-700">
                                    {Math.floor(product.stockQuantity * 0.3)} products sold in last 4 hours
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {product.shortDescription}
                        </p>

                        {/* Size Selection */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-3 block">
                                    Size {selectedSize && `• ${selectedSize}`}
                                </label>
                                <div className="flex gap-2 flex-wrap">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-4 py-2.5 border rounded-xl text-sm font-medium transition-all duration-200 ${
                                                selectedSize === size
                                                    ? "border-gray-900 bg-gray-900 text-white shadow-md"
                                                    : "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Color Selection */}
                        {product.colors && product.colors.length > 0 && (
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-3 block">
                                    Color {selectedColor && `• ${selectedColor}`}
                                </label>
                                <div className="flex gap-2 flex-wrap">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`px-4 py-2.5 border rounded-xl text-sm font-medium transition-all duration-200 ${
                                                selectedColor === color
                                                    ? "border-gray-900 bg-gray-900 text-white shadow-md"
                                                    : "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                                            }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Stock Status */}
                        <div>
                            <span
                                className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${
                                    product.inStock
                                        ? "bg-green-50 text-green-700 border border-green-200"
                                        : "bg-red-50 text-red-700 border border-red-200"
                                }`}
                            >
                                {product.inStock
                                    ? `✓ ${product.stockQuantity} in stock`
                                    : "✗ Out of stock"}
                            </span>
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="flex items-center border border-gray-300 rounded-xl self-start overflow-hidden">
                                    <button
                                        onClick={decrementQuantity}
                                        disabled={quantity <= 1}
                                        className="px-4 py-3 hover:bg-gray-50 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        <Minus size={18} />
                                    </button>
                                    <input
                                        type="text"
                                        value={quantity}
                                        readOnly
                                        className="w-16 text-center border-x border-gray-300 py-3 bg-white font-medium"
                                    />
                                    <button
                                        onClick={incrementQuantity}
                                        className="px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>
                                <button
                                    className="flex-1 bg-gray-900 text-white font-semibold py-3.5 rounded-xl hover:bg-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                                    disabled={!product.inStock}
                                >
                                    ADD TO CART
                                </button>
                            </div>

                            <button
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3.5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                                disabled={!product.inStock}
                            >
                                BUY NOW
                            </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-4 pt-2">
                            {[
                                { icon: BarChart2, label: "COMPARE" },
                                { icon: Heart, label: "WISHLIST" },
                                { icon: MessageCircle, label: "ASK US" },
                                { icon: Share2, label: "SHARE" },
                            ].map(({ icon: Icon, label }) => (
                                <button
                                    key={label}
                                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                >
                                    <Icon size={18} />
                                    {label}
                                </button>
                            ))}
                        </div>

                        {/* Delivery Info */}
                        <div className="space-y-3 pt-4 border-t border-gray-200">
                            <div className="flex items-center gap-3 text-sm text-gray-700">
                                <Check size={18} className="text-green-600 flex-shrink-0" />
                                <span>
                                    <span className="font-semibold">Estimated Delivery:</span>{" "}
                                    {product.estimatedDelivery}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-700">
                                <Check size={18} className="text-green-600 flex-shrink-0" />
                                <span>
                                    <span className="font-semibold">Free Shipping & Returns:</span>{" "}
                                    {product.freeShipping ? "Free shipping available" : "Shipping costs apply"} • {product.returns}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Section */}
                <div className="mt-12 bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className="border-b border-gray-200">
                        <div className="flex gap-8 px-6 overflow-x-auto">
                            {[
                                { id: "description", label: "Description" },
                                { id: "additional", label: "Additional Info" },
                                { id: "reviews", label: `Reviews (${product.reviews.length})` },
                                { id: "shipping", label: "Shipping & Return" },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`py-5 px-2 font-semibold whitespace-nowrap border-b-2 transition-all duration-200 ${
                                        activeTab === tab.id
                                            ? "border-blue-600 text-blue-600"
                                            : "border-transparent text-gray-600 hover:text-gray-900"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 lg:p-8">
                        {activeTab === "description" && (
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                        About this item
                                    </h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        {product.longDescription}
                                    </p>
                                </div>

                                {product.features && product.features.length > 0 && (
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                                            Product Features
                                        </h3>
                                        <div className="bg-gray-50 p-6 rounded-xl">
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {product.features.map((feature, index) => (
                                                    <li key={index} className="flex items-center gap-3">
                                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                                                        <span className="text-gray-700">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        Product Details
                                    </h3>
                                    <div className="overflow-hidden rounded-xl border border-gray-200">
                                        <table className="w-full">
                                            <tbody>
                                                {[
                                                    ["Brand", product.brand],
                                                    ["Category", product.category],
                                                    ["SKU", product.sku],
                                                    ["In Stock", product.inStock ? "Yes" : "No"],
                                                    ["Stock Quantity", product.stockQuantity],
                                                    ["Available Sizes", product.sizes?.join(", ") || "One Size"],
                                                    ["Available Colors", product.colors?.join(", ") || "Multiple"],
                                                ].map(([key, value], idx) => (
                                                    <tr key={idx} className="border-b border-gray-200 last:border-b-0">
                                                        <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-900 w-1/3">
                                                            {key}
                                                        </td>
                                                        <td className="px-6 py-4 text-gray-700">
                                                            {value}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "additional" && (
                            <div className="text-gray-600 space-y-6">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    Additional Information
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-3">
                                            Features
                                        </h4>
                                        <ul className="list-disc list-inside space-y-2">
                                            {product.features?.map((feature, index) => (
                                                <li key={index} className="text-gray-700">
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-3">
                                            Specifications
                                        </h4>
                                        <p className="text-gray-600">
                                            All specifications are based on manufacturer data and may vary.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "reviews" && (
                            <div className="space-y-8">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    Customer Reviews ({product.reviews.length})
                                </h3>

                                <div className="flex items-center gap-8">
                                    <div className="text-center">
                                        <div className="text-4xl font-bold text-gray-900">
                                            {product.rating}.0
                                        </div>
                                        <div className="flex justify-center mt-2">
                                            {renderStars(product.rating)}
                                        </div>
                                        <div className="text-sm text-gray-500 mt-1">
                                            {product.reviews.length} review{product.reviews.length !== 1 ? "s" : ""}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {product.reviews.map((review, index) => (
                                        <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                                            <div className="flex items-center gap-4 mb-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                                                    <span className="font-semibold text-white text-sm">
                                                        {review.user.charAt(0)}
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900">
                                                        {review.user}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        {renderStars(review.rating)}
                                                        <span className="text-sm text-gray-500">
                                                            {new Date(review.date).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-gray-700 leading-relaxed">
                                                {review.comment}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === "shipping" && (
                            <div className="space-y-8">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    Shipping & Return Policy
                                </h3>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-4 text-lg">
                                            Shipping Information
                                        </h4>
                                        <div className="space-y-3 text-gray-600">
                                            <p><strong>Estimated Delivery:</strong> {product.estimatedDelivery}</p>
                                            <p><strong>Free Shipping:</strong> {product.freeShipping ? "Yes" : "No"}</p>
                                            <p><strong>Processing Time:</strong> 1-2 business days</p>
                                            <p><strong>International Shipping:</strong> Available to most countries</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-4 text-lg">
                                            Return Policy
                                        </h4>
                                        <div className="space-y-3 text-gray-600">
                                            <p><strong>Returns:</strong> {product.returns}</p>
                                            <p><strong>Condition:</strong> Items must be in original condition with tags attached</p>
                                            <p><strong>Process:</strong> Contact customer service within 30 days of delivery</p>
                                            <p><strong>Refund Time:</strong> 5-10 business days after receipt</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;