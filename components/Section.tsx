"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    align?: "left" | "center" | "right";
}

export default function Section({ children, className, align = "center" }: SectionProps) {
    return (
        <div className={clsx("min-h-screen flex items-center p-8 relative z-10", className, {
            "justify-center text-center": align === "center",
            "justify-start text-left": align === "left",
            "justify-end text-right": align === "right",
        })}>
            <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: false, margin: "-20%" }}
                className="max-w-4xl"
            >
                {children}
            </motion.div>
        </div>
    );
}
