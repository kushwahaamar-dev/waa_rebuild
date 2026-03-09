"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { BookOpen, Trophy, Mic2, PartyPopper } from "lucide-react"
import Image from "next/image"

const activities = [
    {
        id: "workshops",
        label: "Workshops",
        icon: BookOpen,
        title: "Weekly Workshops",
        description: "Every week, we host hands-on workshops covering topics from blockchain basics to advanced DeFi protocols. Whether you're just starting or looking to deepen your expertise, there's always something new to learn.",
        stats: [
            { value: 50, suffix: "+", label: "Total Workshops" },
            { value: 15, suffix: "+", label: "Topics Covered" },
            { value: 59, suffix: "", label: "POAP Events" },
        ],
    },
    {
        id: "hackathons",
        label: "Hackathons",
        icon: Trophy,
        title: "Hackathons & Competitions",
        description: "Compete in major blockchain hackathons worldwide. Our teams have placed at ETHGlobal, Solana Breakpoint, and more. We provide mentorship, bounty hunting guidance, and team formation support.",
        stats: [
            { value: 20, suffix: "+", label: "Hackathons Entered" },
            { value: 10, suffix: "+", label: "Teams Formed" },
            { value: 2, suffix: "", label: "Awards Won" },
        ],
    },
    {
        id: "talks",
        label: "Guest Talks",
        icon: Mic2,
        title: "Industry Guest Talks",
        description: "Learn directly from founders, developers, and investors building the future of Web3. Past speakers include team members from Ethereum, Solana, and leading DeFi protocols.",
        stats: [
            { value: 15, suffix: "+", label: "Guest Speakers" },
            { value: 5, suffix: "+", label: "Industry Partners" },
            { value: 3, suffix: "", label: "Conferences Attended" },
        ],
    },
    {
        id: "socials",
        label: "Social Events",
        icon: PartyPopper,
        title: "Social & Networking",
        description: "Build lasting friendships with fellow blockchain enthusiasts. From casual game nights to conference after-parties, we create spaces for meaningful connections beyond the code.",
        stats: [
            { value: 12, suffix: "+", label: "Social Events" },
            { value: 3, suffix: "", label: "Conferences" },
            { value: 100, suffix: "%", label: "Good Vibes" },
        ],
    },
]

function AnimatedStat({ value, prefix = "", suffix = "", label }: { value: number; prefix?: string; suffix?: string; label: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isInView) return
        let startTime: number

        const duration = 1500

        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * value))
            if (progress < 1) requestAnimationFrame(step)
        }

        requestAnimationFrame(step)
    }, [isInView, value])

    return (
        <div ref={ref}>
            <div className="text-3xl md:text-4xl font-serif text-dark-1">
                {prefix}{count}{suffix}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-dark-1/40 mt-1">
                {label}
            </div>
        </div>
    )
}

export function ActivitiesTabs() {
    const [activeTab, setActiveTab] = useState("workshops")
    const activeActivity = activities.find(a => a.id === activeTab)!

    return (
        <section className="py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-16">
                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-dark-1/30 mb-4">
                        What Happens Here
                    </p>
                    <h2 className="text-4xl md:text-6xl font-serif text-dark-1 leading-tight">
                        Something for <span className="italic">Everyone</span>
                    </h2>
                </div>

                {/* Tab Navigation */}
                <div className="flex flex-wrap gap-2 mb-12">
                    {activities.map((activity) => (
                        <button
                            key={activity.id}
                            onClick={() => setActiveTab(activity.id)}
                            className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-sm transition-colors duration-300 ${
                                activeTab === activity.id
                                    ? "text-light-1"
                                    : "text-dark-1/50 hover:text-dark-1"
                            }`}
                        >
                            {activeTab === activity.id && (
                                <motion.div
                                    layoutId="activitiesTab"
                                    className="absolute inset-0 bg-dark-1 rounded-full"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                <activity.icon className="w-4 h-4" />
                                {activity.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    >
                        {/* Left: Mascot visual */}
                        <div className="aspect-[4/3] bg-dark-1/5 rounded-2xl border border-dark-1/10 flex items-center justify-center overflow-hidden">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.1, duration: 0.4 }}
                                className="relative w-full h-full"
                            >
                                <Image
                                    src="/images/mascot.jpeg"
                                    alt="WAA Mascot — Red Raiders Web3"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        </div>

                        {/* Right: Text + Stats */}
                        <div>
                            <h3 className="text-3xl font-serif text-dark-1 mb-4">
                                {activeActivity.title}
                            </h3>
                            <p className="text-lg text-dark-1/60 font-sans leading-relaxed mb-10">
                                {activeActivity.description}
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-6">
                                {activeActivity.stats.map((stat, i) => (
                                    <AnimatedStat
                                        key={`${activeTab}-${i}`}
                                        value={stat.value}
                                        suffix={stat.suffix}
                                        label={stat.label}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    )
}
