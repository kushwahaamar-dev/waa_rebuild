"use client"

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AsciiCube } from "@/components/AsciiAnimations";
import { motion } from "framer-motion";

const projects = [
    {
        title: "N3XUS",
        description: "An 11-week inter-college buildathon onboarding students into Web3 and highlighting the need for blockchain education in universities.",
        link: "https://app.buidlbox.io/ttu-waa/n3xus/overview?path=ttu-waa%2Fn3xus%2Foverview",
        tags: ["Buildathon", "Web3 Education", "Inter-College"],
        image: "/images/projects/project-n3xus.jpg",
        featured: true,
    },
    {
        title: "AMA",
        description: "A Farcaster AMA mini-app where fans send anonymous questions to creators, who can reply in public threads.",
        creator: "Laksh",
        link: "https://farcaster.xyz/miniapps/mfGsIEm7lz4F/ama",
        image: "/images/projects/project-2.jpg",
        tags: ["Farcaster", "Mini-App", "Social"],
    },
    {
        title: "QuantumFusion",
        description: "An NFT collection designed by every board member who has ever been a part of WAA.",
        link: "https://magiceden.io/collections/base/0x3e495e2341773af7aebe481a5cdff2705e07226c",
        image: "/images/projects/project-3.jpg",
        tags: ["NFT", "Art", "Base"],
    },
    {
        title: "Stackey",
        description: "A 2024 Consensus hackathon project: A Web3 version of Apple's Keychain, earning an honorable mention prize.",
        link: "https://www.waatech.xyz/copy-of-trucritic",
        image: "/images/projects/project-4.png",
        tags: ["Hackathon", "Security", "Consensus 2024"],
    },
    {
        title: "Proof of Learn",
        description: "A platform that transforms self-taught learning into verifiable proof — built for the future of decentralized education.",
        link: "https://arena.colosseum.org/hackathon/project",
        image: "/images/projects/project-5.png",
        tags: ["EdTech", "Solana"],
    },
    {
        title: "WAP — Women in Web3",
        description: "A WAA sub-chapter focused on empowering women in their Web3 journey.",
        link: "https://x.com/wap_waa",
        image: "/images/projects/project-6.png",
        tags: ["Community", "Women in Web3"],
    },
    {
        title: "Eth GPT AI Bot",
        description: "An Ethereum A.I. designed to answer questions about Eth on Telegram.",
        creator: "J.T. Duchamp",
        link: "http://t.me/Eth_GPT_AI_BOT",
        image: "/images/projects/project-7.png",
        tags: ["AI", "Ethereum", "Telegram"],
    },
    {
        title: "Project Art",
        description: "A student-led project transforming campus art into an immersive Web3 experience!",
        link: "https://www.waatech.xyz/project-art",
        image: "/images/projects/project-8.jpg",
        tags: ["Campus Art", "NFT", "Immersive"],
    },
    {
        title: "TruCritic",
        description: "A Solana Colosseum Hackathon project! Built by UTA student Jerry Chen & Texas Tech student Ezven Galarraga.",
        creator: "Jerry Chen & Ezven Galarraga",
        link: "https://www.waatech.xyz/trucritic",
        image: "/images/projects/project-9.png",
        tags: ["Solana", "Hackathon"],
    },
    {
        title: "CastAloud",
        description: "A Farcaster mini app that helps you read casts aloud and create voice replies with AI assistance.",
        creator: "Ezven",
        link: "https://castaloud.replit.app/",
        image: "/images/projects/project-10.png",
        tags: ["AI", "Farcaster", "Voice"],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.07,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1] as const,
        },
    },
};

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-light-1 flex flex-col">
            <Navbar />

            {/* Header */}
            <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 text-center lg:text-left">
                        <h1 className="text-5xl md:text-7xl font-serif mb-6 text-dark-1">What&apos;s WAA Cooking?</h1>
                        <p className="text-xl text-dark-1/60 font-sans max-w-2xl mx-auto lg:mx-0">
                            From hackathon wins to community tools, explore what our students are building.
                        </p>
                    </div>
                    <div className="hidden lg:flex justify-center">
                        <AsciiCube size={200} />
                    </div>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-24">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.title}
                            variants={cardVariants}
                            className={`bg-white/50 border border-dark-1/5 hover:border-dark-1/20 transition-all duration-300 group flex flex-col overflow-hidden rounded-xl ${
                                project.featured ? "md:col-span-2 md:flex-row" : ""
                            }`}
                        >
                            {/* Project Image */}
                            <div
                                className={`${
                                    project.featured
                                        ? "w-full md:w-1/2 h-64 md:h-auto"
                                        : "w-full h-48"
                                } bg-dark-1/5 relative overflow-hidden border-b md:border-b-0 ${
                                    project.featured ? "md:border-r" : ""
                                } border-dark-1/5`}
                            >
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes={
                                        project.featured
                                            ? "(max-width: 768px) 100vw, 50vw"
                                            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    }
                                />
                            </div>

                            {/* Content */}
                            <div className={`p-6 flex flex-col flex-grow ${project.featured ? "md:w-1/2" : ""}`}>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <Badge
                                            key={tag}
                                            variant="outline"
                                            className="text-xs font-normal text-dark-1/60 border-dark-1/10"
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>

                                <h3 className="font-serif text-2xl mb-2 text-dark-1">{project.title}</h3>
                                <p className="text-base text-dark-1/70 mb-4 font-sans leading-relaxed flex-grow">
                                    {project.description}
                                </p>

                                {project.creator && (
                                    <p className="text-xs text-dark-1/40 mb-6 font-sans">
                                        Creator: <span className="text-dark-1/60">{project.creator}</span>
                                    </p>
                                )}

                                <div className="mt-auto">
                                    <Link href={project.link} target="_blank" rel="noopener noreferrer">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="rounded-full border-dark-1/20 text-dark-1 hover:bg-dark-1 hover:text-light-1 w-full sm:w-auto"
                                        >
                                            View Project <ExternalLink className="ml-2 w-3 h-3" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
