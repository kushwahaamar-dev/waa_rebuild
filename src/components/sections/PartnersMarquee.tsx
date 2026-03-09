"use client"

import { useState } from "react"
import { partners } from "@/data/partners"
import Link from "next/link"

export function PartnersMarquee() {
    const [failedImages, setFailedImages] = useState<Set<string>>(new Set())

    const handleImageError = (partnerName: string) => {
        setFailedImages((prev) => new Set(prev).add(partnerName))
    }

    const renderPartnerContent = (partner: typeof partners[number], alt: string) => {
        if (failedImages.has(partner.name)) {
            return (
                <span className="text-xs font-mono text-dark-1/40 whitespace-nowrap">
                    {partner.name}
                </span>
            )
        }

        return (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
                src={partner.logo}
                alt={alt}
                className="h-8 w-auto object-contain max-w-[120px]"
                onError={() => handleImageError(partner.name)}
            />
        )
    }

    return (
        <section className="py-12 border-b border-dark-1/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-dark-1/30 text-center">
                    In Partnership With
                </p>
            </div>

            {/* Marquee container */}
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-light-1 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-light-1 to-transparent z-10 pointer-events-none" />

                <div className="flex overflow-hidden">
                    {/* Two identical tracks for seamless CSS loop */}
                    <div className="flex items-center gap-16 shrink-0 pr-16 animate-marquee">
                        {partners.map((partner) => (
                            <Link
                                key={partner.name}
                                href={partner.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center h-12 px-4 shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                            >
                                {renderPartnerContent(partner, partner.name)}
                            </Link>
                        ))}
                    </div>
                    <div className="flex items-center gap-16 shrink-0 pr-16 animate-marquee" aria-hidden="true">
                        {partners.map((partner) => (
                            <Link
                                key={`dup-${partner.name}`}
                                href={partner.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={-1}
                                className="flex items-center justify-center h-12 px-4 shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                            >
                                {renderPartnerContent(partner, "")}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
