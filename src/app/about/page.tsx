import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { AsciiNetwork, AsciiChain } from "@/components/AsciiAnimations";
import Image from "next/image";
import { Coins, FileCode, Gamepad2, GraduationCap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About — WAA",
    description: "Learn about the Web3 Acceleration Association, Texas Tech's premier student-led nonprofit exploring blockchain, DeFi, NFTs, and smart contracts.",
};

const focusAreas = [
    {
        icon: Coins,
        title: "DeFi & Trading",
        description: "Explore decentralized finance protocols, liquidity pools, and algorithmic trading strategies.",
    },
    {
        icon: FileCode,
        title: "Smart Contracts",
        description: "Learn Solidity, Move, and Rust to build secure and efficient on-chain applications.",
    },
    {
        icon: Gamepad2,
        title: "NFTs & Gaming",
        description: "Create digital collectibles, explore GameFi, and understand token economics.",
    },
    {
        icon: GraduationCap,
        title: "Research & Education",
        description: "Publish papers, host seminars, and contribute to blockchain academic discourse.",
    },
];

const milestones = [
    { year: "2022", event: "WAA founded at Texas Tech University" },
    { year: "2023", event: "First hackathon win, 100+ members reached" },
    { year: "2024", event: "Partnerships with Coinbase, EigenLayer, Ledger" },
    { year: "2024", event: "Digital membership NFT launched on Base" },
    { year: "2026", event: "200+ active members, 74 on-chain NFT holders" },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-light-1 flex flex-col">
            <Navbar />

            <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                {/* Intro */}
                <section className="mb-24 text-center max-w-4xl mx-auto">
                    <Badge variant="outline" className="mb-4 px-4 py-1 text-sm border-dark-1/20 text-dark-1/60 rounded-full font-sans">
                        About WAA
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-serif mb-8 text-dark-1 leading-tight">
                        Embrace the <span className="italic">Future.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-dark-1/70 font-sans leading-relaxed">
                        Web3 Acceleration Association is a student-led nonprofit built out of Texas Tech University, focusing on the exploration and expansion of Web3 technologies.
                    </p>

                    <div className="mt-12 flex justify-center overflow-x-auto">
                        <AsciiChain blocks={5} />
                    </div>
                </section>

                {/* Mission */}
                <section className="mb-32 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <div className="aspect-square bg-dark-1/5 rounded-2xl flex items-center justify-center overflow-hidden relative border border-dark-1/10 shadow-sm">
                            <AsciiNetwork className="scale-150" />
                        </div>
                    </div>
                    <div className="order-1 md:order-2 space-y-6">
                        <h2 className="text-4xl font-serif text-dark-1">Our Mission</h2>
                        <div className="w-20 h-1 bg-dark-1"></div>
                        <p className="text-xl text-dark-1/70 leading-relaxed font-sans">
                            Is to provide knowledge about all things Web3, from AI to blockchain while also fostering an innovative approach, and connecting members with opportunities in the Web3 sector.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <Badge className="bg-dark-1/10 hover:bg-dark-1/20 text-dark-1 px-4 py-2 text-sm">Educate</Badge>
                            <Badge className="bg-dark-1/10 hover:bg-dark-1/20 text-dark-1 px-4 py-2 text-sm">Innovate</Badge>
                            <Badge className="bg-dark-1/10 hover:bg-dark-1/20 text-dark-1 px-4 py-2 text-sm">Connect</Badge>
                        </div>
                    </div>
                </section>

                {/* Focus Areas */}
                <section className="mb-32">
                    <div className="mb-12">
                        <p className="text-xs font-mono uppercase tracking-[0.3em] text-dark-1/30 mb-4">Our Focus</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-dark-1">
                            Exploring the Frontiers of <span className="italic">Decentralization</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {focusAreas.map((area) => (
                            <div
                                key={area.title}
                                className="group bg-white border border-dark-1/10 rounded-2xl p-8 hover:border-dark-1/20 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-dark-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                                <div className="w-12 h-12 rounded-xl bg-dark-1/5 border border-dark-1/10 flex items-center justify-center mb-6 text-dark-1/60 group-hover:text-dark-1 transition-colors">
                                    <area.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-serif text-dark-1 mb-2">{area.title}</h3>
                                <p className="text-sm text-dark-1/60 font-sans leading-relaxed">{area.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Timeline */}
                <section className="mb-32">
                    <div className="mb-12">
                        <p className="text-xs font-mono uppercase tracking-[0.3em] text-dark-1/30 mb-4">Our Journey</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-dark-1">
                            Key <span className="italic">Milestones</span>
                        </h2>
                    </div>
                    <div className="relative">
                        {/* Vertical line */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-dark-1/10 -translate-x-1/2" />

                        <div className="space-y-12">
                            {milestones.map((milestone, i) => (
                                <div
                                    key={milestone.year}
                                    className={`relative flex items-center gap-8 ${
                                        i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                    }`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-dark-1 rounded-full -translate-x-1/2 z-10" />

                                    {/* Content */}
                                    <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                                        <span className="text-xs font-mono uppercase tracking-wider text-dark-1/40">{milestone.year}</span>
                                        <p className="text-lg font-sans text-dark-1 mt-1">{milestone.event}</p>
                                    </div>
                                    <div className="hidden md:block md:w-1/2" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Info Grid */}
                <section className="mb-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-white border border-dark-1/10 rounded-2xl p-12 shadow-sm">
                        <div>
                            <h3 className="font-serif text-2xl mb-2">Location</h3>
                            <p className="text-dark-1/60 font-sans">Texas Tech University<br />Lubbock, TX</p>
                        </div>
                        <div>
                            <h3 className="font-serif text-2xl mb-2">Type</h3>
                            <p className="text-dark-1/60 font-sans">Student-led Nonprofit</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <Image
                                src="/images/mascot.jpeg"
                                alt="WAA Mascot"
                                width={64}
                                height={64}
                                className="w-16 h-16 rounded-xl mb-3 border-2 border-dark-1/10 hover:scale-110 hover:rotate-3 transition-transform duration-300"
                            />
                            <h3 className="font-serif text-2xl mb-2">Mascot</h3>
                            <p className="text-dark-1/60 font-sans">Bullish</p>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
