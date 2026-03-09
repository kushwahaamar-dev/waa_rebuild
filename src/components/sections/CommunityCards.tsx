"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, ExternalLink } from "lucide-react"

const communities = [
    {
        title: "Join our Discord",
        description: "Connect with fellow members, get help with projects, and stay updated on everything WAA.",
        cta: "Join Discord",
        href: "https://discord.gg/EhPe7nPTwc",
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
        ),
    },
    {
        title: "Attend a Meeting",
        description: "We meet every Monday at 5:30 PM in the SUB. First-timers are always welcome — no experience needed.",
        cta: "See Schedule",
        href: "/events",
        icon: <Calendar className="w-6 h-6" />,
        external: false,
    },
    {
        title: "Follow on X",
        description: "Get the latest Web3 news, event announcements, and behind-the-scenes from the WAA community.",
        cta: "Follow Us",
        href: "https://x.com/ttu_waa",
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        ),
    },
]

export function CommunityCards() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section className="py-24 md:py-32" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16">
                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-dark-1/30 mb-4">
                        Get Involved
                    </p>
                    <h2 className="text-4xl md:text-6xl font-serif text-dark-1 leading-tight">
                        Join the <span className="italic">Community</span>
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {communities.map((item, i) => {
                        const isExternal = item.href.startsWith("http")
                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="group relative bg-white border border-dark-1/10 rounded-2xl p-8 hover:border-dark-1/20 transition-all duration-300 overflow-hidden"
                            >
                                {/* Top accent line on hover */}
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-dark-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                                <div className="w-12 h-12 rounded-xl bg-dark-1/5 border border-dark-1/10 flex items-center justify-center mb-6 text-dark-1/60 group-hover:text-dark-1 transition-colors">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-serif text-dark-1 mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-dark-1/60 font-sans leading-relaxed mb-8">
                                    {item.description}
                                </p>

                                <Link href={item.href} target={isExternal ? "_blank" : undefined}>
                                    <Button
                                        variant="outline"
                                        className="rounded-full border-dark-1/20 text-dark-1 hover:bg-dark-1 hover:text-light-1 hover:border-dark-1 transition-all"
                                    >
                                        {item.cta}
                                        {isExternal && <ExternalLink className="ml-2 w-3 h-3" />}
                                    </Button>
                                </Link>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
