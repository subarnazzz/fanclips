"use client";

import React from "react";
import Image from "next/image";
import { brandConfig } from "@/app/config/brand";
import { motion } from "framer-motion";
import { Separator } from "./ui/separator";

const HowItWorks = () => {
    return (
        <section className="relative py-24 bg-white overflow-hidden" id="how-it-works">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Left Side: Visual Grid (8 columns) */}
                    <div className="lg:col-span-8 relative">
                        {/* Dot Grid Background - Restricted to the image area */}
                        <div
                            className="absolute inset-0 opacity-[0.15] pointer-events-none -z-10 translate-x-8 translate-y-8"
                            style={{
                                backgroundImage: "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
                                backgroundSize: "24px 24px",
                                width: "calc(100% - 32px)",
                                height: "calc(100% - 32px)"
                            }}
                        />

                        <div className="grid grid-cols-[40px_1fr] gap-x-4 gap-y-4 pt-8 pr-4 pb-4">

                            {/* Top labels */}
                            <div className="col-start-2 flex justify-between px-2 mb-4">
                                <span className="text-[10px] font-bold tracking-[0.3em] text-black/40 uppercase">SIMPLE</span>
                                <span className="text-[10px] font-bold tracking-[0.3em] text-black/40 uppercase">HYPER-PERSONALIZED</span>
                            </div>

                            {/* Row 1 */}
                            <div className="flex items-center justify-center">
                                <span className="text-[10px] font-bold tracking-[0.3em] text-black/40 uppercase rotate-[-90deg] whitespace-nowrap block w-[100px] text-center -translate-x-6">GOALS</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                {[0, 1, 2].map((i) => (
                                    <motion.div
                                        key={`row1-${i}`}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        className="relative aspect-video bg-gray-50 overflow-hidden rounded-[2px]"
                                    >
                                        <Image
                                            src={brandConfig.howItWorks.images[i].src}
                                            alt="Goal Highlight"
                                            fill
                                            className="object-cover"
                                        />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Row 2 */}
                            <div className="flex items-center justify-center">
                                <span className="text-[10px] font-bold tracking-[0.3em] text-black/40 uppercase rotate-[-90deg] whitespace-nowrap block w-[100px] text-center -translate-x-6">VIRAL MOMENTS</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                {[3, 4, 5].map((i) => (
                                    <motion.div
                                        key={`row2-${i}`}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                                        className="relative aspect-video bg-gray-50 overflow-hidden rounded-[2px]"
                                    >
                                        <Image
                                            src={brandConfig.howItWorks.images[i].src}
                                            alt="Viral Moment"
                                            fill
                                            className="object-cover"
                                        />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Row 3 */}
                            <div className="flex items-center justify-center">
                                <span className="text-[10px] font-bold tracking-[0.3em] text-black/40 uppercase rotate-[-90deg] whitespace-nowrap block w-[100px] text-center -translate-x-6">DEFENSIVE PLAYS</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                {[6, 7, 8].map((i) => (
                                    <motion.div
                                        key={`row3-${i}`}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.1 + 0.6 }}
                                        className="relative aspect-video bg-gray-50 overflow-hidden rounded-[2px]"
                                    >
                                        <Image
                                            src={brandConfig.howItWorks.images[i].src}
                                            alt="Defensive Play"
                                            fill
                                            className="object-cover"
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Content (4 columns) */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-4 pl-0 lg:pl-12"
                    >
                        <h2 className="text-3xl md:text-5xl font-light text-black mb-10 leading-[1.1] tracking-tight">
                            {brandConfig.howItWorks.title}
                        </h2>
                        <p className="text-md md:text-xl text-black/60 leading-relaxed font-light mb-8">
                            We ingest live game broadcasts, find highlight-worthy moments during the game, and create full highlight packages.
                        </p>
                        <p className="text-md md:text-xl text-black/60 leading-relaxed font-light">
                            Your team has full control over the highlights; choose which moments, players, and shots to prioritize.
                        </p>
                    </motion.div>
                    <Separator className="lg:col-span-12 mt-12" />
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
