"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
    { name: "기원", href: "#origin" },
    { name: "추출", href: "#extraction" },
    { name: "투명함", href: "#purity" },
    { name: "구매", href: "#shop" },
];

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 glass border-party-pink/20"
        >
            <div className="text-xl font-bold tracking-tighter text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">MONSTER</div>

            <div className="hidden md:flex gap-8">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm font-medium text-white hover:text-accent-energy transition-colors drop-shadow-md"
                    >
                        {item.name}
                    </Link>
                ))}
            </div>

            <button className="px-6 py-2 text-sm font-bold text-party-pink bg-accent-energy border-2 border-white rounded-full hover:bg-white hover:text-party-pink hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,0,0.6)] uppercase tracking-wide">
                ENERGY UP
            </button>
        </motion.nav>
    );
}
