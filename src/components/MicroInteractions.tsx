"use client"

import { useRef, type ReactNode } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

export function MagneticButton({ children, className = "", strength = 0.3 }: {
    children: ReactNode
    className?: string
    strength?: number
}) {
    const ref = useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const springConfig = { damping: 15, stiffness: 150 }
    const springX = useSpring(x, springConfig)
    const springY = useSpring(y, springConfig)

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        x.set((e.clientX - centerX) * strength)
        y.set((e.clientY - centerY) * strength)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </motion.div>
    )
}

export function AnimatedLink({ href, children, className = "" }: {
    href: string
    children: ReactNode
    className?: string
}) {
    return (
        <a href={href} className={`group relative inline-block ${className}`}>
            {children}
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full" />
        </a>
    )
}
