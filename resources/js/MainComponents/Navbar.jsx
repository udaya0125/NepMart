import { ChevronDown, Heart, ShoppingCart, Store, User, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import ShoppingCard from "./ShoppingCard";

const Navbar = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div
                className={`fixed top-0 left-0 right-0 z-40  w-full flex justify-between items-center py-8 px-10 transition-all duration-300 ${
                    isScrolled ? "bg-white shadow-lg" : "bg-transparent"
                }`}
            >
                <div className="flex items-center">
                    <Store
                        className={`h-8 w-8 transition-colors duration-300 ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    />
                </div>
                <nav className="flex gap-6 font-medium">
                    <a
                        href="#"
                        className={`hover:text-red-500 transition-colors ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    >
                        Home
                    </a>
                    <a
                        href="#"
                        className={`flex items-center gap-1 hover:text-red-500 transition-colors ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    >
                        Shop
                        <ChevronDown className="h-4 w-4" />
                    </a>
                    <a
                        href="#"
                        className={`flex items-center gap-1 hover:text-red-500 transition-colors ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    >
                        Category
                        <ChevronDown className="h-4 w-4" />
                    </a>
                    <a
                        href="#"
                        className={`flex items-center gap-1 hover:text-red-500 transition-colors ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    >
                        Products
                        <ChevronDown className="h-4 w-4" />
                    </a>
                    <a
                        href="#"
                        className={`hover:text-red-500 transition-colors ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    >
                        Blog
                    </a>
                    <a
                        href="#"
                        className={`hover:text-red-500 transition-colors ${
                            isScrolled ? "text-gray-900" : "text-white"
                        }`}
                    >
                        Contact
                    </a>
                </nav>
                <div
                    className={`flex gap-5 transition-colors duration-300 ${
                        isScrolled ? "text-gray-900" : "text-white"
                    }`}
                >
                    <User className="cursor-pointer hover:text-red-500 transition-colors" />
                    <Heart className="cursor-pointer hover:text-red-500 transition-colors" />
                    <ShoppingCart
                        className="cursor-pointer hover:text-red-500 transition-colors"
                        onClick={() => setIsCartOpen(true)}
                    />
                </div>
            </div>

            <ShoppingCard
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />
        </>
    );
};

export default Navbar;
