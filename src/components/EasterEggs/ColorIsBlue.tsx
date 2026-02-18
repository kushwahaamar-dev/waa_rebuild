"use client"

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHEEL_COLORS = [
    "#FF0000", // Red
    "#FF7F00", // Orange-red
    "#FE8802", // Orange (THE ONE)
    "#FFD700", // Gold
    "#FFFF00", // Yellow
    "#7FFF00", // Chartreuse
    "#00FF00", // Green
    "#00FF7F", // Spring Green
    "#00FFFF", // Cyan
    "#007FFF", // Azure
    "#0000FF", // Blue
    "#7F00FF", // Violet
    "#FF00FF", // Magenta
    "#FF007F", // Rose
];

type Phase = "idle" | "spinning" | "landed" | "sike" | "video";

export function ColorIsBlue() {
    const [phase, setPhase] = useState<Phase>("idle");
    const [sequence, setSequence] = useState<string[]>([]);
    const [rotation, setRotation] = useState(0);
    const [showText, setShowText] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const secretCode = ["c", "o", "l", "o", "r", "i", "s", "b", "l", "u", "e"];

    // Draw color wheel on canvas
    const drawWheel = useCallback((ctx: CanvasRenderingContext2D, size: number, rot: number) => {
        const cx = size / 2;
        const cy = size / 2;
        const radius = size / 2 - 10;
        const sliceAngle = (2 * Math.PI) / WHEEL_COLORS.length;

        ctx.clearRect(0, 0, size, size);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.translate(-cx, -cy);

        WHEEL_COLORS.forEach((color, i) => {
            const start = i * sliceAngle;
            const end = start + sliceAngle;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, radius, start, end);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = "rgba(0,0,0,0.15)";
            ctx.lineWidth = 2;
            ctx.stroke();
        });

        ctx.restore();

        // Center circle
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, 2 * Math.PI);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 3;
        ctx.stroke();
    }, []);

    // Listen for secret code
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (phase !== "idle") return;
            if (!e.key) return;
            setSequence(prev => {
                const updated = [...prev, e.key.toLowerCase()].slice(-secretCode.length);
                if (JSON.stringify(updated) === JSON.stringify(secretCode)) {
                    setPhase("spinning");
                }
                return updated;
            });
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [phase]);

    // Escape to dismiss
    useEffect(() => {
        if (phase === "idle") return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setPhase("idle");
                setSequence([]);
                setShowText(false);
                setRotation(0);
            }
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [phase]);

    // Spinning animation — land on orange (#FE8802 is at index 2)
    useEffect(() => {
        if (phase !== "spinning") return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const sliceAngle = (2 * Math.PI) / WHEEL_COLORS.length;
        // We want the pointer (top, -π/2) to point at orange (index 2)
        // The center of slice 2 is at angle: 2*sliceAngle + sliceAngle/2
        // To align it to top (-π/2): targetRot = -π/2 - (2*sliceAngle + sliceAngle/2) + fullSpins
        const targetSliceCenter = 2 * sliceAngle + sliceAngle / 2;
        const fullSpins = 6 * 2 * Math.PI; // 6 full spins
        const targetRotation = fullSpins - targetSliceCenter + Math.PI / 2;
        // Spin goes from 0 to ~40 radians

        const duration = 4000; // 4 seconds
        const startTime = performance.now();

        let animId: number;

        const animate = (now: number) => {
            const elapsed = now - startTime;
            const t = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            const currentRot = eased * targetRotation;

            setRotation(currentRot);
            drawWheel(ctx, canvas.width, currentRot);

            if (t < 1) {
                animId = requestAnimationFrame(animate);
            } else {
                // Landed on orange
                setTimeout(() => setPhase("landed"), 300);
            }
        };

        // Initial draw
        drawWheel(ctx, canvas.width, 0);
        animId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animId);
    }, [phase, drawWheel]);

    // "Landed" phase — show orange result briefly
    useEffect(() => {
        if (phase !== "landed") return;
        setShowText(true);
        const timer = setTimeout(() => {
            setPhase("sike");
            setShowText(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, [phase]);

    // "Sike" phase — flash blue, show text, then video
    useEffect(() => {
        if (phase !== "sike") return;
        setShowText(true);
        const timer = setTimeout(() => {
            setPhase("video");
            setShowText(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, [phase]);

    // Video phase — auto play
    useEffect(() => {
        if (phase !== "video") return;
        const v = videoRef.current;
        if (v) {
            v.play().catch(() => { });
            v.onended = () => {
                setPhase("idle");
                setSequence([]);
                setRotation(0);
            };
        }
    }, [phase]);

    if (phase === "idle") return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-[99999] overflow-hidden"
                style={{
                    backgroundColor:
                        phase === "sike" || phase === "video" ? "#0047FF" : "#111",
                }}
            >
                {/* Spinning Wheel Phase */}
                {(phase === "spinning" || phase === "landed") && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        {/* Title */}
                        <motion.h2
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-white text-3xl md:text-5xl font-serif mb-10 tracking-tight"
                        >
                            What&apos;s your color?
                        </motion.h2>

                        {/* Wheel Container */}
                        <div className="relative">
                            {/* Pointer (top center) */}
                            <div
                                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20"
                                style={{
                                    width: 0,
                                    height: 0,
                                    borderLeft: "16px solid transparent",
                                    borderRight: "16px solid transparent",
                                    borderTop: "30px solid white",
                                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                                }}
                            />

                            <canvas
                                ref={canvasRef}
                                width={400}
                                height={400}
                                className="w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
                            />
                        </div>

                        {/* Landed result */}
                        {phase === "landed" && showText && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-10 text-center"
                            >
                                <div
                                    className="inline-block w-16 h-16 rounded-full mb-4 border-4 border-white shadow-lg"
                                    style={{ backgroundColor: "#FE8802" }}
                                />
                                <p className="text-4xl md:text-6xl font-serif font-bold text-white">
                                    Orange!
                                </p>
                                <p className="text-white/60 font-mono text-sm mt-2">
                                    #FE8802
                                </p>
                            </motion.div>
                        )}
                    </div>
                )}

                {/* SIKE Phase */}
                {phase === "sike" && showText && (
                    <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#0047FF]"
                    >
                        {/* Flashing background effect */}
                        <motion.div
                            className="absolute inset-0"
                            animate={{
                                backgroundColor: [
                                    "#0047FF",
                                    "#0033CC",
                                    "#0055FF",
                                    "#0047FF",
                                ],
                            }}
                            transition={{ duration: 0.4, repeat: Infinity }}
                        />

                        <motion.p
                            className="relative z-10 text-6xl md:text-[10rem] font-serif font-bold text-white leading-none"
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, -3, 3, 0],
                            }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            style={{ textShadow: "0 0 60px rgba(255,255,255,0.5)" }}
                        >
                            SIKE MF
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="relative z-10 text-2xl md:text-4xl text-white/80 font-mono mt-6"
                        >
                            IT&apos;S BLUE 💙
                        </motion.p>
                    </motion.div>
                )}

                {/* Video Phase */}
                {phase === "video" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 flex items-center justify-center bg-[#0047FF]"
                    >
                        <video
                            ref={videoRef}
                            src="/videos/sike.mp4"
                            className="w-full h-full object-contain"
                            playsInline
                            controls={false}
                        />

                        {/* ESC hint */}
                        <p className="absolute bottom-6 right-6 text-white/40 text-xs font-mono">
                            Press ESC to exit
                        </p>
                    </motion.div>
                )}

                {/* ESC hint for all phases */}
                {phase !== "video" && (
                    <p className="absolute bottom-6 right-6 text-white/30 text-xs font-mono z-50">
                        Press ESC to exit
                    </p>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
