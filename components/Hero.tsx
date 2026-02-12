"use client";

import React from "react";
import { brandConfig } from "@/app/config/brand";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">

            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src={brandConfig.hero.video} type="video/mp4" />
                </video>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-8xl font-light text-white mb-6 leading-tight tracking-tight"
                >
                    {brandConfig.hero.title}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-normal leading-relaxed"
                >
                    {brandConfig.hero.subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Button
                        asChild
                        size="lg"
                        className="rounded-none bg-white text-black hover:bg-white/90 text-sm font-bold uppercase py-6 px-10"
                    >
                        <Link href="#waitlist">{brandConfig.hero.cta}</Link>
                    </Button>
                </motion.div>
            </div>



        </section>
    );
};

export default Hero;
