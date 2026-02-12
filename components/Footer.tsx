"use client";

import Link from "next/link";
import Image from "next/image";
import { brandConfig } from "@/app/config/brand";

const Footer = () => {
    return (
        <footer className="py-12 bg-black border-t border-gray-100 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-8 md:flex-row">
                <div className="flex items-center gap-2">
                    <div className="relative w-8 h-8 overflow-hidden rounded-md">
                        <Image
                            src={brandConfig.logo}
                            alt={brandConfig.name}
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-white text-lg font-bold tracking-tight uppercase">
                        {brandConfig.name}
                    </span>
                </div>

                <div className="flex gap-8 items-center">
                    {brandConfig.footer.links.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-white hover:text-white/40 transition-colors text-sm"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <p className="text-white/40 text-sm">
                    © {brandConfig.establishedYear} {brandConfig.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
