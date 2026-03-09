"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "../ui/button"
import Link from "next/link"
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion"
import { useRef } from "react"
import { ParticleNetwork } from "../ParticleNetwork"
import { MagneticButton } from "@/components/MicroInteractions"

// Word-by-word reveal animation
function AnimatedHeadline({ children, className = "" }: { children: string; className?: string }) {
    const words = children.split(" ")

    return (
        <span className={className}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden">
                    <motion.span
                        className="inline-block"
                        initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                        transition={{
                            duration: 0.8,
                            delay: 0.3 + i * 0.08,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                    >
                        {word}
                    </motion.span>
                    {i < words.length - 1 && <span className="inline-block w-[0.3em]" />}
                </span>
            ))}
        </span>
    )
}

export function Hero() {
    const sectionRef = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    })

    // Scroll-driven parallax: content fades and scales as you scroll
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])
    const y = useTransform(scrollYProgress, [0, 0.5], [0, 60])
    const blurValue = useTransform(scrollYProgress, [0, 0.4], [0, 10])
    const filter = useMotionTemplate`blur(${blurValue}px)`

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 25,
                stiffness: 100,
            },
        },
    }

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Particle Network — reduced to atmospheric */}
            <div className="opacity-30">
                <ParticleNetwork />
            </div>

            {/* Content Layer with scroll parallax */}
            <motion.div
                className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16"
                style={{ opacity, scale, y, filter }}
            >
                <motion.div
                    className="text-center max-w-5xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Badge */}
                    <motion.div variants={itemVariants} className="mb-10">
                        <motion.span
                            className="inline-flex items-center gap-2 bg-dark-1/5 text-dark-1/70 px-5 py-2.5 rounded-full text-sm font-mono border border-dark-1/5"
                            whileHover={{ scale: 1.05 }}
                        >
                            <span className="w-2 h-2 bg-dark-1 rounded-full animate-pulse" />
                            Texas Tech&apos;s Premier Web3 Organization
                        </motion.span>
                    </motion.div>

                    {/* Main Headline — editorial scale */}
                    <motion.h1
                        variants={itemVariants}
                        className="font-serif text-dark-1 leading-[0.9] tracking-tight mb-10"
                        style={{ fontSize: "clamp(3.5rem, 10vw, 10rem)" }}
                    >
                        <AnimatedHeadline>Embrace</AnimatedHeadline>
                        <br />
                        <span className="inline-block overflow-hidden">
                            <motion.span
                                className="inline-block"
                                initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                                transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                            >
                                the{" "}
                            </motion.span>
                        </span>
                        <span className="inline-block overflow-hidden">
                            <motion.span
                                className="inline-block italic"
                                initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                            >
                                Future
                            </motion.span>
                        </span>
                        <motion.span
                            className="text-dark-1"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            .
                        </motion.span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-dark-1/60 font-sans max-w-2xl mx-auto leading-relaxed mb-14"
                    >
                        Learn blockchain. Build projects. Connect with innovators.
                        <br />
                        <span className="text-dark-1/80 font-medium">Join the Web3 revolution at Texas Tech.</span>
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        <MagneticButton>
                            <Link href="/join">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        size="lg"
                                        className="rounded-full px-10 h-16 text-lg bg-dark-1 text-light-1 hover:bg-dark-1/90 shadow-xl group relative overflow-hidden transition-all duration-300"
                                    >
                                        <span className="relative z-10 flex items-center">
                                            Join the Movement
                                            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                                        </span>
                                    </Button>
                                </motion.div>
                            </Link>
                        </MagneticButton>

                        <MagneticButton>
                            <Link href="/learn">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="rounded-full px-10 h-16 text-lg border-2 border-dark-1/20 text-dark-1 hover:bg-dark-1 hover:text-light-1 hover:border-dark-1"
                                    >
                                        Explore Courses
                                    </Button>
                                </motion.div>
                            </Link>
                        </MagneticButton>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <motion.div
                        className="w-6 h-10 border-2 border-dark-1/20 rounded-full flex items-start justify-center p-1"
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <motion.div
                            className="w-1.5 h-3 bg-dark-1/40 rounded-full"
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    )
}
