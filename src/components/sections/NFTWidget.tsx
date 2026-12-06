"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ExternalLink, Users, ArrowRightLeft, Wallet, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import { WAA_MEMBERSHIP_CONTRACT } from "@/lib/membership"

const BLOCKSCOUT_API = "https://base.blockscout.com/api/v2"
const BASESCAN_URL = `https://basescan.org/token/${WAA_MEMBERSHIP_CONTRACT}`

interface TokenInstance {
    id: string
    metadata: {
        name?: string
        description?: string
        image?: string
    } | null
    holder_address_hash?: string
}

interface Transfer {
    timestamp: string
    from: { hash: string; ens_domain_name?: string | null }
    to: { hash: string; ens_domain_name?: string | null }
    total: { value: string }
    token: { name: string }
    transaction_hash: string
}

interface WidgetData {
    holders: number
    transfers: number
    tokens: TokenInstance[]
    recentTransfers: Transfer[]
}

function truncateAddress(addr: string) {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

function timeAgo(timestamp: string) {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000)
    if (seconds < 60) return "just now"
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`
    return `${Math.floor(seconds / 2592000)}mo ago`
}

function PulsingDot() {
    return (
        <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
        </span>
    )
}

export function NFTWidget() {
    const [data, setData] = useState<WidgetData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const [showTransfers, setShowTransfers] = useState(false)
    const ref = useRef<HTMLElement>(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    useEffect(() => {
        if (!isInView) return

        async function fetchData() {
            try {
                const [countersRes, instancesRes, transfersRes] = await Promise.all([
                    fetch(`${BLOCKSCOUT_API}/tokens/${WAA_MEMBERSHIP_CONTRACT}/counters`),
                    fetch(`${BLOCKSCOUT_API}/tokens/${WAA_MEMBERSHIP_CONTRACT}/instances`),
                    fetch(`${BLOCKSCOUT_API}/tokens/${WAA_MEMBERSHIP_CONTRACT}/transfers?type=ERC-1155`),
                ])

                const counters = await countersRes.json()
                const instances = await instancesRes.json()
                const transfers = await transfersRes.json()

                setData({
                    holders: parseInt(counters.token_holders_count || "0"),
                    transfers: parseInt(counters.transfers_count || "0"),
                    tokens: (instances.items || []).map((item: TokenInstance) => ({
                        id: item.id,
                        metadata: item.metadata,
                    })),
                    recentTransfers: (transfers.items || []).slice(0, 5),
                })
            } catch {
                setError(true)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [isInView])

    return (
        <section ref={ref} className="py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16">
                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-dark-1/30 mb-4">
                        On-Chain
                    </p>
                    <h2 className="text-4xl md:text-6xl font-serif text-dark-1 leading-tight">
                        Membership <span className="italic">Live</span>
                    </h2>
                    <p className="text-lg text-dark-1/50 font-sans mt-4 max-w-xl">
                        Real-time stats from the WAA Membership NFT contract on Base.
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-40 rounded-2xl bg-dark-1/5 animate-pulse" />
                        ))}
                    </div>
                ) : error ? (
                    <div className="text-center py-16 text-dark-1/40 font-mono text-sm">
                        Unable to fetch on-chain data. <Link href={BASESCAN_URL} target="_blank" className="underline">View on BaseScan</Link>
                    </div>
                ) : data && (
                    <div className="space-y-8">
                        {/* Stats Row */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { icon: Users, label: "Holders", value: data.holders },
                                { icon: ArrowRightLeft, label: "Transfers", value: data.transfers },
                                { icon: Wallet, label: "Memberships", value: data.tokens.length },
                            ].map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    className="bg-white/50 border border-dark-1/5 rounded-2xl p-6 hover:border-dark-1/15 transition-colors"
                                >
                                    <stat.icon className="w-5 h-5 text-dark-1/30 mb-3" />
                                    <div className="text-3xl md:text-4xl font-serif text-dark-1">
                                        {stat.value.toLocaleString()}
                                    </div>
                                    <div className="text-xs font-mono uppercase tracking-wider text-dark-1/40 mt-1">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Chain Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="bg-dark-1 text-light-1 rounded-2xl p-6 flex flex-col justify-between"
                            >
                                <div className="flex items-center gap-2">
                                    <PulsingDot />
                                    <span className="text-xs font-mono uppercase tracking-wider text-light-1/50">Live on Base</span>
                                </div>
                                <div className="mt-auto">
                                    <Link
                                        href={BASESCAN_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-mono text-light-1/70 hover:text-light-1 transition-colors"
                                    >
                                        View Contract <ExternalLink className="w-3 h-3" />
                                    </Link>
                                </div>
                            </motion.div>
                        </div>

                        {/* NFT Cards */}
                        {data.tokens.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.tokens.map((token, i) => (
                                    <motion.div
                                        key={token.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                                        className="group bg-white/50 border border-dark-1/5 rounded-2xl overflow-hidden hover:border-dark-1/15 transition-all"
                                    >
                                        <div className="flex flex-col sm:flex-row">
                                            {/* NFT Image */}
                                            {token.metadata?.image && (
                                                <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0 bg-dark-1/5 overflow-hidden">
                                                    <Image
                                                        src={token.metadata.image.replace("ipfs://", "https://ipfs.io/ipfs/")}
                                                        alt={token.metadata.name || `Token #${token.id}`}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                        sizes="(max-width: 640px) 100vw, 192px"
                                                        unoptimized
                                                    />
                                                </div>
                                            )}
                                            {/* NFT Info */}
                                            <div className="p-6 flex flex-col justify-center">
                                                <span className="text-xs font-mono text-dark-1/30 mb-1">
                                                    Token #{token.id}
                                                </span>
                                                <h3 className="text-xl font-serif text-dark-1 mb-2">
                                                    {token.metadata?.name || `Membership #${token.id}`}
                                                </h3>
                                                {token.metadata?.description && (
                                                    <p className="text-sm text-dark-1/50 font-sans leading-relaxed">
                                                        {token.metadata.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {/* Recent Transfers (expandable) */}
                        {data.recentTransfers.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="bg-white/50 border border-dark-1/5 rounded-2xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setShowTransfers(!showTransfers)}
                                    className="w-full flex items-center justify-between p-6 hover:bg-dark-1/[0.02] transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <ArrowRightLeft className="w-4 h-4 text-dark-1/30" />
                                        <span className="font-mono text-sm text-dark-1/70">Recent Transfers</span>
                                    </div>
                                    {showTransfers ? (
                                        <ChevronUp className="w-4 h-4 text-dark-1/30" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-dark-1/30" />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {showTransfers && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="border-t border-dark-1/5">
                                                {data.recentTransfers.map((tx, i) => (
                                                    <div
                                                        key={`${tx.transaction_hash}-${i}`}
                                                        className="flex items-center justify-between px-6 py-3.5 border-b last:border-b-0 border-dark-1/5 hover:bg-dark-1/[0.02] transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3 min-w-0">
                                                            <span className="font-mono text-xs text-dark-1/40 shrink-0">
                                                                {tx.from.ens_domain_name || truncateAddress(tx.from.hash)}
                                                            </span>
                                                            <span className="text-dark-1/20">→</span>
                                                            <span className="font-mono text-xs text-dark-1/70 shrink-0">
                                                                {tx.to.ens_domain_name || truncateAddress(tx.to.hash)}
                                                            </span>
                                                        </div>
                                                        <span className="text-xs font-mono text-dark-1/30 shrink-0 ml-4">
                                                            {timeAgo(tx.timestamp)}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </div>
                )}
            </div>
        </section>
    )
}
