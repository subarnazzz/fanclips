"use client";

import React, { useState } from "react";
import { brandConfig } from "@/app/config/brand";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const WaitlistForm = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <AnimatePresence mode="wait">
                {!submitted ? (
                    <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="flex flex-col sm:flex-row gap-2"
                    >
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="rounded-none bg-white/5 border-black/10 focus:border-black transition-all py-6 h-auto"
                        />
                        <Button
                            type="submit"
                            disabled={loading}
                            className="rounded-none bg-black text-white hover:bg-black/90 font-bold uppercase py-6 px-8 h-auto"
                        >
                            {loading ? "Sending..." : "Request Access"}
                        </Button>
                    </motion.form>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-green-50 border border-green-200 p-6 text-center rounded-none"
                    >
                        <p className="text-green-800 font-medium">
                            {brandConfig.waitlist.successMessage}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default WaitlistForm;
