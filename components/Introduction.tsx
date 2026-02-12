"use client";

import React from "react";
import { brandConfig } from "@/app/config/brand";
import { motion } from "framer-motion";

const Introduction = () => {
    return (
        <section className="py-24 bg-white px-6">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-[10px] font-bold tracking-[0.3em] text-blue-500 uppercase block mb-10">
                        {brandConfig.introduction.label}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-light text-black leading-[1.1] tracking-tight max-w-5xl">
                        {brandConfig.introduction.text}
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};

export default Introduction;
