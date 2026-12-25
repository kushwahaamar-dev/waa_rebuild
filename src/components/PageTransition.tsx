"use client"

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";

// The first render of a page (server HTML and hydration) must be visible, so it
// skips the entrance animation. Client-side navigations remount this template
// and do animate in.
let hasHydrated = false;

export default function PageTransition({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const animateIn = hasHydrated;

    useEffect(() => {
        hasHydrated = true;
    }, []);

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={pathname}
                initial={animateIn ? { opacity: 0, y: 20 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                    duration: 0.5,
                    ease: [0.25, 0.1, 0.25, 1], // Cubic bezier for premium feel
                }}
                className="w-full"
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
}
