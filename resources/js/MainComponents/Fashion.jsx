import React from "react";
const Fashion = () => {


    const products = [
        {
            category: "2024 FASHION",
            title: "Locomotive Men Blue T-shirt",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",

        },
        {
            category: "STYLISH SHOES",
            title: "Solethreads Women Sneakers Shoes",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop",

        },
        {
            category: "LOOKOUT FASHION",
            title: "Sisterhood Beige Small Bag",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=600&fit=crop",

        },
    ];

    
    return (
        <div className="">
            {/* Products Grid */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {products.map((product, idx) => (
                        <div key={idx} className="group cursor-pointer">
                            <div
                                className={`relative h-96 rounded-lg overflow-hidden mb-6 transition-all duration-300 group-hover:scale-105 bg-gradient-to-br ${product.accent}`}
                            >
                                {/* Product Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-opacity duration-300 group-hover:opacity-90"
                                    style={{
                                        backgroundImage: `url(${product.image})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                >
                               <div className="absolute inset-0 bg-black/50"></div>
                                </div>

                                {/* Content */}
                                <div className="absolute inset-0 flex items-start justify-start p-8">
                                    <div className="text-left relative z-10">
                                        <h3 className="text-xs font-semibold text-gray-700 tracking-widest mb-4">
                                            {product.category}
                                        </h3>
                                        <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-6 max-w-xs">
                                            {product.title}
                                        </h2>
                                        <button className="inline-block text-sm font-semibold text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors duration-200">
                                            SHOP NOW
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Fashion;
