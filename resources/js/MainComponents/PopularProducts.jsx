import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, TrendingUp, Eye, ExternalLink, ShoppingCart } from 'lucide-react';

const PopularProducts = () => {
  const [activeTab, setActiveTab] = useState('Fashion');
  const [scrollPosition, setScrollPosition] = useState(0);

  const products = {
    Fashion: [
      {
        id: 1,
        name: 'Longines Watchmaking Tradition 25.5 mm Watch',
        price: 22,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 2,
        name: 'Cindy & Wendy Large Soft Cashmere Silky Shawl',
        price: 16,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 3,
        name: 'Moshi Latest Venturo Premium Laptop Backpack',
        price: 22,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 4,
        name: 'Denim Jean Top Jacket Sleeve Crop Women',
        price: 16,
        priceMax: 28,
        rating: 4,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
        discount: 5,      
      },
      {
        id: 5,
        name: 'Just Style Men Black Artificial Leather Belt',
        price: 21,
        priceMax: 28,
        rating: 4,
        image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400&h=400&fit=crop',
        discount: 5
      }
    ],
    Accessories: [
      {
        id: 6,
        name: 'Wireless Bluetooth Headphones',
        price: 45,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        discount: 10
      },
      {
        id: 7,
        name: 'Designer Sunglasses UV Protection',
        price: 35,
        rating: 4,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 8,
        name: 'Leather Wallet Card Holder',
        price: 28,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 9,
        name: 'Smart Watch Fitness Tracker',
        price: 89,
        priceMax: 120,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        discount: 15
      },
      {
        id: 10,
        name: 'Premium Phone Case Leather',
        price: 18,
        priceMax: 25,
        rating: 4,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
        discount: null
      }
    ],
    Apparel: [
      {
        id: 11,
        name: 'Cotton Casual T-Shirt Pack',
        price: 24,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 12,
        name: 'Slim Fit Denim Jeans',
        price: 42,
        rating: 4,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
        discount: 20
      },
      {
        id: 13,
        name: 'Hooded Sweatshirt Pullover',
        price: 38,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
        discount: null
      },
      {
        id: 14,
        name: 'Summer Beach Dress Floral',
        price: 32,
        priceMax: 45,
        rating: 5,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
        discount: 10
      },
      {
        id: 15,
        name: 'Formal Blazer Business Suit',
        price: 68,
        priceMax: 95,
        rating: 4,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=400&fit=crop',
        discount: 5
      }
    ]
  };

  const activeProducts = products[activeTab];

  const scroll = (direction) => {
    const container = document.getElementById('products-container');
    const scrollAmount = 320;
    if (direction === 'left') {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <h2 className="text-4xl font-semibold text-center mb-8 text-gray-900">
        Popular Products
      </h2>

      {/* Tabs */}
      <div className="flex justify-center gap-8 mb-10">
        {['Fashion', 'Accessories', 'Apparel'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-lg font-medium pb-2 transition-all ${
              activeTab === tab
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Products Carousel */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        {/* Products Container */}
        <div
          id="products-container"
          className="flex gap-6 overflow-x-auto scroll-smooth hide-scrollbar pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {activeProducts.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-72 bg-gray-50 rounded-lg overflow-hidden group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative bg-white h-72 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Discount Badge */}
                {product.discount && (
                  <div className="absolute top-3 left-3 bg-black text-white px-2 py-1 text-xs font-semibold">
                    -{product.discount}%
                  </div>
                )}

                {/* Number Badge */}
                {product.badge && (
                  <div className="absolute top-3 right-3 bg-black text-white px-2 py-1 text-xs font-semibold">
                    {product.badge}
                  </div>
                )}

                {/* Action Icons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!product.badge && (
                    <>
                      <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
                        <Heart className="w-4 h-4 text-gray-700" />
                      </button>
                      <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
                        <ShoppingCart className="w-4 h-4 text-gray-700" />
                      </button>
                      <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
                        <Eye className="w-4 h-4 text-gray-700" />
                      </button>
                      <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
                        <ExternalLink className="w-4 h-4 text-gray-700" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2 h-10 line-clamp-2">
                  {product.name}
                </h3>
                
                {/* Rating */}
                <div className="mb-2">{renderStars(product.rating)}</div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-gray-900">
                    ${product.price}
                  </span>
                  {product.priceMax && (
                    <>
                      <span className="text-gray-400">–</span>
                      <span className="text-lg font-semibold text-gray-900">
                        ${product.priceMax}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default PopularProducts;