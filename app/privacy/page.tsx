import React from "react";
import Link from "next/link";
import { brandConfig } from "@/app/config/brand";
import { MoveLeft } from "lucide-react";

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-white py-20 px-6">
            <div className="max-w-3xl mx-auto">
                <Link
                    href="/"
                    className="flex items-center gap-2 text-black/50 hover:text-black transition-colors mb-12 group"
                >
                    <MoveLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Home</span>
                </Link>

                <h1 className="text-4xl font-bold mb-8">{brandConfig.name} Privacy Policy</h1>
                <p className="text-gray-600 mb-8 italic">Last Updated: February 12, 2026</p>

                <section className="space-y-8 prose prose-slate max-w-none">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                        <p className="text-gray-700 leading-relaxed">
                            At {brandConfig.name}, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website at <a href={brandConfig.domain} className="text-blue-600 hover:underline">{brandConfig.domain}</a>.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">2. Information Collection</h2>
                        <p className="text-gray-700 leading-relaxed">
                            We collect information that you voluntarily provide to us, such as when you request access through our waitlist. This may include:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 text-gray-700">
                            <li>Email address</li>
                            <li>IP address and browsing behavior</li>
                            <li>Usage data related to our AI sports highlighting services</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">3. Use of Information</h2>
                        <p className="text-gray-700 leading-relaxed">
                            We use the collected information to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 text-gray-700">
                            <li>Manage your waitlist registration</li>
                            <li>Provide and improve our AI computer vision models</li>
                            <li>Communicate with you regarding service updates</li>
                            <li>Monitor and analyze usage and trends</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
                        <p className="text-gray-700 leading-relaxed">
                            We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
                        <p className="text-gray-700 leading-relaxed">
                            We may utilize third-party analytics services to understand how users interact with our site. These services may collect information sent by your browser.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">6. Contact Us</h2>
                        <p className="text-gray-700 leading-relaxed">
                            If you have any questions about this Privacy Policy, please contact us at <span className="font-semibold">support@fanclips.online</span>.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
