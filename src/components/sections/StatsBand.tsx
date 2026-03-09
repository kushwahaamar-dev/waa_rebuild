"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
    { value: 74, suffix: "+", label: "NFT Holders" },
    { value: 50, suffix: "+", label: "Events Hosted" },
    { value: 10, suffix: "", label: "Projects Built" },
    { value: 4, suffix: "", label: "Years Active" },
]

function Counter({ value, prefix = "", suffix = "", label, delay }: {
    value: number; prefix?: string; suffix?: string; label: string; delay: number
}) {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isInView) return
        const duration = 2000
        let startTime: number

        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 4)
            setCount(Math.floor(eased * value))
            if (progress < 1) requestAnimationFrame(step)
        }

        const timeout = setTimeout(() => requestAnimationFrame(step), delay * 1000)
        return () => clearTimeout(timeout)
    }, [isInView, value, delay])

    return (
        <motion.div
            ref={ref}
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
        >
            <div className="text-5xl md:text-7xl lg:text-8xl font-serif text-light-1 leading-none mb-3">
                {prefix}{count}{suffix}
            </div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-light-1/40">
                {label}
            </div>
        </motion.div>
    )
}

export function StatsBand() {
    return (
        <section className="relative bg-dark-1 py-24 md:py-32 overflow-hidden">
            {/* Subtle grid overlay */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundSize: "50px 50px",
                backgroundImage: "linear-gradient(to right, #f9f9f9 1px, transparent 1px), linear-gradient(to bottom, #f9f9f9 1px, transparent 1px)",
            }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                    {stats.map((stat, i) => (
                        <Counter
                            key={stat.label}
                            value={stat.value}
                            suffix={stat.suffix}
                            label={stat.label}
                            delay={i * 0.15}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
