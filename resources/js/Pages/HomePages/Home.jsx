import Blog from "@/MainComponents/Blog";
import Category from "@/MainComponents/Category";
import DiscountedProducts from "@/MainComponents/DiscountedProducts";
import Fashion from "@/MainComponents/Fashion";
import Footer from "@/MainComponents/Footer";
import Hero from "@/MainComponents/Hero";
import LatestProducts from "@/MainComponents/LatestProducts";
import Navbar from "@/MainComponents/Navbar";
import PopularProducts from "@/MainComponents/PopularProducts";
import Testimonial from "@/MainComponents/Testimonial";
import React from "react";

const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <Category/>
            <PopularProducts/>
            <Fashion/>
            <DiscountedProducts/>
            <LatestProducts/>
            <Testimonial />
             <Blog />
            <Footer />
        </div>
    );
};

export default Home;
