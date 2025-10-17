import Navbar from "@/MainComponents/Navbar";
import React from "react";
import { Calendar, User } from "lucide-react";
import Footer from "@/ContentWrapper/Footer";

const BlogDetails = () => {
    const blogPosts = [
        {
            id: 1,
            title: "Top 10 Fashion Trends for Fall 2025",
            description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Cum fugiat reprehenderit assumenda expedita veritatis neque incidunt 
            similique distinctio quas et. Doloribus provident fugit laboriosam. 
            Labore cum necessitatibus molestias eius? Eius, vel. Earum, qui. 
            Esse minus cum quam reiciendis, labore tempora dicta aliquid? 
            Totam fugit non reprehenderit neque vel quo distinctio.`,
            excerpt:
                "Discover the hottest fashion trends this season, from cozy knits to bold patterns that will elevate your wardrobe.",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80",
            author: "Sarah Johnson",
            date: "October 15, 2025",
        },
    ];

    return (
        <div className="bg-gray-50 text-gray-800">
            <Navbar />

            {/* ===== HERO SECTION ===== */}
            <div className="relative h-[500px] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg"
                    alt="Blog hero background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                        Blog Details
                    </h1>
                    <p className="text-lg md:text-2xl max-w-2xl">
                        Explore our latest insights and expert fashion guides
                    </p>
                </div>
            </div>

            {/* ===== BLOG CONTENT ===== */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                {blogPosts.map((blog) => (
                    <div
                        key={blog.id}
                        className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-100"
                    >
                        {/* Blog Image */}
                        <div className="h-[450px] overflow-hidden">
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-8 md:p-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                                {blog.title}
                            </h2>

                            {/* Author & Date */}
                            <div className="flex items-center gap-6 text-gray-500 text-sm mb-6">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    <span>{blog.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{blog.date}</span>
                                </div>
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                                {blog.description}
                            </p>

                            {/* Excerpt or highlight section */}
                            <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-gray-600 bg-indigo-50 py-4 px-6 rounded-md">
                                “{blog.excerpt}”
                            </blockquote>
                        </div>
                    </div>
                ))}
            </div>

            {/* ===== RELATED POSTS SECTION (Optional aesthetic touch) ===== */}
            <div className="bg-gray-100 py-16">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h3 className="text-2xl md:text-3xl font-semibold mb-6">
                        You May Also Like
                    </h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore more stories, style tips, and fashion insights from our blog collection.
                    </p>
                </div>
            </div>

            <Footer/>
        </div>
    );
};

export default BlogDetails;
