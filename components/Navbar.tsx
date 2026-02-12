"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { brandConfig } from "@/app/config/brand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
                scrolled ? "bg-white/95 backdrop-blur-md py-3 border-b border-gray-100 shadow-sm" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-10 h-10 overflow-hidden rounded-md">
                        <Image
                            src={brandConfig.logo}
                            alt={brandConfig.name}
                            fill
                            className={cn("object-contain transition-all duration-300", scrolled ? "filter invert" : "")}
                        />
                    </div>
                    <span className={cn(
                        "text-xl font-bold tracking-tight uppercase transition-colors duration-300",
                        scrolled ? "text-black" : "text-white"
                    )}>
                        {brandConfig.name}
                    </span>
                </Link>



                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-6">
                    {brandConfig.navbar.actions.map((action) => (
                        <Link
                            key={action.label}
                            href={action.href}
                            className={cn(
                                "text-xs font-bold tracking-widest transition-all duration-300",
                                action.variant === "outline"
                                    ? (scrolled ? "text-black hover:text-black/70" : "text-white hover:text-white/70")
                                    : (scrolled ? "bg-black text-white px-5 py-3 hover:bg-black/90" : "bg-white text-black px-5 py-3 hover:bg-white/90")
                            )}
                        >
                            {action.label}
                        </Link>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn("md:hidden transition-colors", scrolled ? "text-black" : "text-white")}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-black border-t border-white/10 p-6 md:hidden flex flex-col gap-6"
                    >

                        <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                            {brandConfig.navbar.actions.map((action) => (
                                <Button
                                    key={action.label}
                                    variant={action.variant as "outline" | "default"}
                                    asChild
                                    className={cn(
                                        "rounded-none w-full font-bold uppercase",
                                        action.variant === "outline"
                                            ? "border-white text-white"
                                            : "bg-white text-black"
                                    )}
                                    onClick={() => setIsOpen(false)}
                                >
                                    <Link href={action.href}>{action.label}</Link>
                                </Button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
