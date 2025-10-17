import Footer from "@/ContentWrapper/Footer";
import Navbar from "@/ContentWrapper/Navbar";
import ProductDetails from "@/Pages/DetailsPage/ProductDetails";
import React from "react";

const ProductsPage = () => {
    return (
        <div className="relative">
            <Navbar />           
            {/* Hero Section with Image */}
            <div className="relative h-[550px] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg"
                    alt="Products hero image"
                    className="w-full h-full object-cover"
                />
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
                
                {/* Decorative Blur Elements */}
                {/* <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                </div> */}                
                {/* Text Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
                        Our Products
                    </h1>
                    <p className="text-xl md:text-2xl text-center max-w-2xl mb-8">
                        Discover premium quality products crafted with excellence
                    </p>                  
                </div>
            </div>
           <ProductDetails/>
            <Footer/>
        </div>
    );
};

export default ProductsPage;
