import React from "react";
import Link from "next/link";
import { brandConfig } from "@/app/config/brand";
import { MoveLeft } from "lucide-react";

export default function TermsOfService() {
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

                <h1 className="text-4xl font-bold mb-8">{brandConfig.name} Terms of Service</h1>
                <p className="text-gray-600 mb-8 italic">Last Updated: February 12, 2026</p>

                <section className="space-y-8 prose prose-slate max-w-none">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                        <p className="text-gray-700 leading-relaxed">
                            By accessing {brandConfig.name}, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
                        <p className="text-gray-700 leading-relaxed">
                            Permission is granted to temporarily view the materials on {brandConfig.name}'s website for personal, non-commercial transitory viewing only.
                        </p>
                        <p className="text-gray-700 leading-relaxed mt-4">
                            This license shall automatically terminate if you violate any of these restrictions and may be terminated by {brandConfig.name} at any time.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">3. AI Service Disclaimer</h2>
                        <p className="text-gray-700 leading-relaxed">
                            Our service uses advanced AI computer vision to generate sports highlights. While we strive for accuracy, {brandConfig.name} does not warrant or make any representations concerning the accuracy, likely results, or reliability of the highlights generated.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">4. Limitations</h2>
                        <p className="text-gray-700 leading-relaxed">
                            In no event shall {brandConfig.name} or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">5. Accuracy of Materials</h2>
                        <p className="text-gray-700 leading-relaxed">
                            The materials appearing on {brandConfig.name}'s website could include technical, typographical, or photographic errors. {brandConfig.name} does not warrant that any of the materials on its website are accurate, complete, or current.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">6. Governing Law</h2>
                        <p className="text-gray-700 leading-relaxed">
                            These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which the company is registered, and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
