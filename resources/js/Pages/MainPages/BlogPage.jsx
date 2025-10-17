import Footer from "@/ContentWrapper/Footer";
import Navbar from "@/ContentWrapper/Navbar";
import { ArrowRight, Calendar, Tag, User, ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";

const BlogPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    const blogPosts = [
        {
            id: 1,
            title: "Top 10 Fashion Trends for Fall 2025",
            excerpt:
                "Discover the hottest fashion trends this season, from cozy knits to bold patterns that will elevate your wardrobe.",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
            author: "Sarah Johnson",
            date: "Oct 12, 2025",
            category: "Fashion",
            readTime: "5 min read",
        },
        {
            id: 2,
            title: "Smart Home Gadgets Worth Your Investment",
            excerpt:
                "Explore the latest smart home technology that combines convenience, security, and energy efficiency.",
            image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
            author: "Michael Chen",
            date: "Oct 10, 2025",
            category: "Electronics",
            readTime: "7 min read",
        },
        {
            id: 3,
            title: "Sustainable Shopping: A Complete Guide",
            excerpt:
                "Learn how to make eco-friendly choices while shopping online and support brands that care about the planet.",
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
            author: "Emma Green",
            date: "Oct 8, 2025",
            category: "Lifestyle",
            readTime: "6 min read",
        },
        {
            id: 4,
            title: "Essential Kitchen Tools Every Home Chef Needs",
            excerpt:
                "Upgrade your cooking game with these must-have kitchen gadgets and tools for the modern home chef.",
            image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
            author: "David Miller",
            date: "Oct 5, 2025",
            category: "Home & Kitchen",
            readTime: "4 min read",
        },
        {
            id: 5,
            title: "Beauty Hacks: Budget-Friendly Skincare Routine",
            excerpt:
                "Achieve glowing skin without breaking the bank with these affordable skincare tips and product recommendations.",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
            author: "Lisa Anderson",
            date: "Oct 3, 2025",
            category: "Beauty",
            readTime: "5 min read",
        },
        {
            id: 6,
            title: "Fitness Tech: Best Wearables of 2025",
            excerpt:
                "Compare the top fitness trackers and smartwatches to find the perfect companion for your wellness journey.",
            image: "https://images.unsplash.com/photo-1575313281549-6071bc7cfd9b?w=800&q=80",
            author: "Ryan Taylor",
            date: "Oct 1, 2025",
            category: "Electronics",
            readTime: "6 min read",
        },
        // Add more posts to demonstrate pagination
        {
            id: 7,
            title: "Minimalist Home Decor Ideas for 2025",
            excerpt:
                "Transform your living space with these minimalist decor ideas that promote peace and organization.",
            image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
            author: "Sophia Martinez",
            date: "Sep 28, 2025",
            category: "Home & Kitchen",
            readTime: "5 min read",
        },
        {
            id: 8,
            title: "The Future of Electric Vehicles",
            excerpt:
                "Discover what's next in the world of electric vehicles and sustainable transportation.",
            image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
            author: "James Wilson",
            date: "Sep 25, 2025",
            category: "Technology",
            readTime: "8 min read",
        },
        {
            id: 9,
            title: "Healthy Meal Prep for Busy Professionals",
            excerpt:
                "Learn how to prepare nutritious meals in advance to maintain a healthy lifestyle during busy weeks.",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
            author: "Maria Garcia",
            date: "Sep 22, 2025",
            category: "Lifestyle",
            readTime: "6 min read",
        },
        {
            id: 10,
            title: "Digital Detox: Reclaim Your Time",
            excerpt:
                "Practical tips for reducing screen time and improving your mental health through digital detox.",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
            author: "Thomas Brown",
            date: "Sep 18, 2025",
            category: "Wellness",
            readTime: "7 min read",
        },
        {
            id: 11,
            title: "Remote Work Setup Essentials",
            excerpt:
                "Create the perfect home office with these essential gadgets and ergonomic furniture pieces.",
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
            author: "Jennifer Lee",
            date: "Sep 15, 2025",
            category: "Lifestyle",
            readTime: "5 min read",
        },
        {
            id: 12,
            title: "Sustainable Fashion Brands to Watch",
            excerpt:
                "Explore eco-friendly fashion brands that are making a positive impact on the environment.",
            image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
            author: "Robert Davis",
            date: "Sep 12, 2025",
            category: "Fashion",
            readTime: "6 min read",
        },
    ];

    // Calculate pagination
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);
    const totalPages = Math.ceil(blogPosts.length / postsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const Pagination = () => {
        const pageNumbers = [];
        const maxVisiblePages = 5;

        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }

        return (
            <div className="flex justify-center items-center space-x-2 mt-12">
                {/* Previous Button */}
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center px-3 py-2 rounded-lg border ${
                        currentPage === 1
                            ? "text-gray-400 border-gray-300 cursor-not-allowed"
                            : "text-gray-700 border-gray-300 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-600"
                    }`}
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                </button>

                {/* Page Numbers */}
                {startPage > 1 && (
                    <>
                        <button
                            onClick={() => handlePageChange(1)}
                            className={`px-3 py-2 rounded-lg border ${
                                1 === currentPage
                                    ? "bg-purple-600 text-white border-purple-600"
                                    : "text-gray-700 border-gray-300 hover:bg-purple-50 hover:border-purple-300"
                            }`}
                        >
                            1
                        </button>
                        {startPage > 2 && (
                            <span className="px-2 py-2 text-gray-500">...</span>
                        )}
                    </>
                )}

                {pageNumbers.map((number) => (
                    <button
                        key={number}
                        onClick={() => handlePageChange(number)}
                        className={`px-3 py-2 rounded-lg border ${
                            number === currentPage
                                ? "bg-purple-600 text-white border-purple-600"
                                : "text-gray-700 border-gray-300 hover:bg-purple-50 hover:border-purple-300"
                        }`}
                    >
                        {number}
                    </button>
                ))}

                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && (
                            <span className="px-2 py-2 text-gray-500">...</span>
                        )}
                        <button
                            onClick={() => handlePageChange(totalPages)}
                            className={`px-3 py-2 rounded-lg border ${
                                totalPages === currentPage
                                    ? "bg-purple-600 text-white border-purple-600"
                                    : "text-gray-700 border-gray-300 hover:bg-purple-50 hover:border-purple-300"
                            }`}
                        >
                            {totalPages}
                        </button>
                    </>
                )}

                {/* Next Button */}
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`flex items-center px-3 py-2 rounded-lg border ${
                        currentPage === totalPages
                            ? "text-gray-400 border-gray-300 cursor-not-allowed"
                            : "text-gray-700 border-gray-300 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-600"
                    }`}
                >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                </button>
            </div>
        );
    };

    return (
        <div>
          <Navbar/>
            {/* Hero Section */}
            <div className="relative h-[550px] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg"
                    alt="Blog hero image"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
                        Our Blog
                    </h1>
                    <p className="text-xl md:text-2xl text-center max-w-2xl mb-8">
                        Insights, trends, and stories from the world of style, tech, and lifestyle.
                    </p>
                </div>
            </div>

            {/* Blog Grid */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {currentPosts.map((blog) => (
                        <article
                            key={blog.id}
                            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                        >
                            <div className="relative overflow-hidden h-48">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className="bg-white text-purple-600 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                                        <Tag className="w-3 h-3" />
                                        {blog.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                                    {blog.title}
                                </h2>
                                <p className="text-gray-600 mb-4 line-clamp-2">
                                    {blog.excerpt}
                                </p>

                                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        <span>{blog.author}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>{blog.date}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                    <span className="text-sm text-gray-500">
                                        {blog.readTime}
                                    </span>
                                    <a
                                        href={`/blog/${blog.id}`}
                                        className="flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
                                    >
                                        Read More
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Pagination */}
                <Pagination />              
            </div>
            <Footer/>
        </div>
    );
};

export default BlogPage;