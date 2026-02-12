"use client";

import { brandConfig } from "@/app/config/brand";
import WaitlistForm from "./WaitlistForm";
import { motion } from "framer-motion";


const CTA = () => {
    return (
        <section className="py-24 bg-gray-50 px-6" id="waitlist">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
                        {brandConfig.waitlist.title}
                    </h2>
                    <p className="text-md md:text-lg text-black/40 mb-12 max-w-lg mx-auto leading-relaxed">
                        {brandConfig.waitlist.subtitle}
                    </p>
                    <div className="mb-24">
                        <WaitlistForm />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default CTA;
