"use client";

import React from "react";
import Image from "next/image";
import { brandConfig } from "@/app/config/brand";
import { motion } from "framer-motion";

const ReframingGallery = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-5xl font-light text-black mb-16 leading-tight tracking-tight max-w-3xl"
                >
                    {brandConfig.reframing.title}
                </motion.h2>

                <div className="flex gap-4 overflow-x-auto pb-8 no-scrollbar">
                    {brandConfig.reframing.items.map((item, index) => {
                        // Calculate width based on ratio for visual variety
                        const widths: Record<string, string> = {
                            "16:9": "w-[300px] md:w-[600px]",
                            "1:1": "w-[200px] md:w-[400px]",
                            "9:16": "w-[120px] md:w-[240px]",
                        };

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="flex flex-col gap-4"
                            >
                                <span className="text-[10px] font-bold tracking-widest text-black/30 uppercase text-center">
                                    {item.ratio}
                                </span>
                                <div className={`${widths[item.ratio]} aspect-square relative bg-gray-100 overflow-hidden`}>
                                    <Image
                                        src={item.src}
                                        alt={`Reframed ${item.ratio}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ReframingGallery;
