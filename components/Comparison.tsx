"use client";

import { brandConfig } from "@/app/config/brand";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const Comparison = () => {
    return (
        <section className="relative py-24 bg-white overflow-hidden">
            {/* Dot Grid Background */}
            <div
                className="absolute inset-0 opacity-[0.15] pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
                    backgroundSize: "24px 24px"
                }}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-light text-black mb-16 tracking-tight max-w-2xl"
                >
                    {brandConfig.comparison.title}
                </motion.h2>

                <div className="space-y-4 max-w-5xl">
                    {brandConfig.comparison.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <div className={cn("w-3 h-3 flex-shrink-0", item.color === "bg-green-500" ? "bg-green-500" : "bg-black")} />
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.percentage}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                                className={cn(
                                    "h-6 flex items-center justify-between px-4 text-[10px] font-bold tracking-widest text-white uppercase overflow-hidden whitespace-nowrap",
                                    item.color
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    {item.label}
                                </span>
                                {item.value && (
                                    <span className="ml-auto opacity-80">{item.value}</span>
                                )}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Comparison;
