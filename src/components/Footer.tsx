"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AsciiWave } from "./AsciiAnimations";
import { AnimatedLink, MagneticButton } from "./MicroInteractions";
import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-light-1 pt-0 pb-0 relative overflow-hidden border-t border-dark-1/10">
            <div className="w-full relative z-10">
                {/* 12-column grid for precise control */}
                <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                    {/* Brand Column - 3 cols */}
                    <div className="md:col-span-3 p-8 md:p-12 border-b md:border-b-0 md:border-r border-dark-1/10 flex flex-col justify-between h-full min-h-[300px]">
                        <div>
                            <Link href="/" className="flex items-center gap-3 mb-6">
                                <span className="sr-only">WAA</span>
                                <img
                                    src="/images/waa-logo.png"
                                    alt="WAA Logo"
                                    className="h-12 w-auto object-contain"
                                />
                                <img
                                    src="/images/mascot.jpeg"
                                    alt="WAA Mascot"
                                    className="h-10 w-10 rounded-lg border border-dark-1/10 hover:rotate-6 transition-transform"
                                />
                            </Link>
                            <p className="text-xs font-mono text-dark-1/60 leading-relaxed max-w-[200px] uppercase tracking-wide">
                                Educate. Innovate. Connect.<br />
                                Accelerating Web3 adoption at Texas Tech University.
                            </p>
                        </div>
                        <div className="text-xs font-mono text-dark-1/40 uppercase tracking-widest mt-12">
                            SGA Box 43104<br />
                            Lubbock, TX 79409
                        </div>
                    </div>

                    {/* Links Column 1 - 3 cols */}
                    <div className="md:col-span-3 p-8 md:p-12 border-b md:border-b-0 md:border-r border-dark-1/10">
                        <h4 className="font-mono text-xs uppercase tracking-widest text-dark-1/40 mb-8">Organization</h4>
                        <ul className="space-y-4 text-sm font-medium text-dark-1">
                            <li><AnimatedLink href="/about">About Us</AnimatedLink></li>
                            <li><AnimatedLink href="/team">Our Team</AnimatedLink></li>
                            <li><AnimatedLink href="/join">Membership</AnimatedLink></li>
                        </ul>
                    </div>

                    {/* Links Column 2 - 3 cols */}
                    <div className="md:col-span-3 p-8 md:p-12 border-b md:border-b-0 md:border-r border-dark-1/10">
                        <h4 className="font-mono text-xs uppercase tracking-widest text-dark-1/40 mb-8">Resources</h4>
                        <ul className="space-y-4 text-sm font-medium text-dark-1">
                            <li><AnimatedLink href="/projects">Projects</AnimatedLink></li>
                            <li><AnimatedLink href="/learn">Learn Web3</AnimatedLink></li>
                            <li><AnimatedLink href="/events">Events</AnimatedLink></li>
                        </ul>
                    </div>

                    {/* Newsletter / CTA Column - 3 cols */}
                    <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-between">
                        <div>
                            <h4 className="font-mono text-xs uppercase tracking-widest text-dark-1/40 mb-8">Stay Updated</h4>
                            <div className="space-y-4">
                                <p className="text-xs font-mono text-dark-1/60">
                                    Join our mailing list for updates.
                                </p>
                                <div className="flex gap-2">
                                    <input
                                        type="email"
                                        placeholder="EMAIL_ADDRESS"
                                        className="bg-transparent border-b border-dark-1/20 py-2 text-sm w-full focus:outline-none focus:border-dark-1 font-mono transition-colors rounded-none placeholder:text-dark-1/30"
                                    />
                                </div>
                                <MagneticButton>
                                    <Button className="w-full rounded-none bg-dark-1 text-light-1 hover:bg-dark-1/90 h-10 font-mono text-xs uppercase tracking-widest">
                                        Subscribe
                                    </Button>
                                </MagneticButton>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="border-t border-dark-1/10 px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-dark-1/40">Connect With Us</h4>
                    <div className="flex items-center gap-5">
                        {/* Discord */}
                        <Link href="https://discord.gg/EhPe7nPTwc" target="_blank" aria-label="Discord" className="text-dark-1/40 hover:text-dark-1 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" /></svg>
                        </Link>
                        {/* X / Twitter */}
                        <Link href="https://twitter.com/ttu_waa" target="_blank" aria-label="Twitter" className="text-dark-1/40 hover:text-dark-1 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                        </Link>
                        {/* YouTube */}
                        <Link href="https://www.youtube.com/@ttu_waa" target="_blank" aria-label="YouTube" className="text-dark-1/40 hover:text-dark-1 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                        </Link>
                        {/* Instagram */}
                        <Link href="https://www.instagram.com/ttu_waa" target="_blank" aria-label="Instagram" className="text-dark-1/40 hover:text-dark-1 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
                        </Link>
                        {/* TikTok */}
                        <Link href="https://www.tiktok.com/@ttu_waa" target="_blank" aria-label="TikTok" className="text-dark-1/40 hover:text-dark-1 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
                        </Link>
                        {/* Facebook */}
                        <Link href="http://www.facebook.com/groups/web3aa/" target="_blank" aria-label="Facebook" className="text-dark-1/40 hover:text-dark-1 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                        </Link>
                    </div>
                </div>

                <div className="border-t border-dark-1/10 p-4 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-widest text-dark-1/40 bg-light-1">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        © Made by <Link href="https://www.linkedin.com/in/kushwaha-amar/" target="_blank" className="hover:text-dark-1 transition-colors underline decoration-1 underline-offset-2">Amar</Link> | 2026 WAA. All rights reserved.
                    </motion.p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-dark-1 transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-dark-1 transition-colors">Terms of Service</Link>
                        <span className="hidden md:inline">v2.0.0 (ARCHITECT)</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
