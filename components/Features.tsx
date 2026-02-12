"use client";

import React from "react";
import { brandConfig } from "@/app/config/brand";
import { motion } from "framer-motion";

import { Separator } from "./ui/separator";

const Features = () => {
    return (
        <section className="py-24 bg-white" id="features">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-light text-black text-center mb-24 tracking-tight"
                >
                    {brandConfig.production.title}
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    {brandConfig.production.features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col gap-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-green-500 rounded-sm" />
                                <h3 className="text-xl md:text-2xl font-normal text-black">
                                    {feature.title}
                                </h3>
                            </div>
                            <p className="text-black/50 leading-relaxed text-sm md:text-base">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
                <Separator />
            </div>
        </section>
    );
};

export default Features;
