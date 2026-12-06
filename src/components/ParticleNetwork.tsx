"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { findParticleConnections } from "@/lib/particleGrid"

interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    size: number
}

export const ParticleNetwork = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const prefersReducedMotion = useReducedMotion()
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        setIsMobile(window.innerWidth < 768)
    }, [])

    useEffect(() => {
        if (prefersReducedMotion || isMobile) return

        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        let animationFrameId: number
        let width = window.innerWidth
        let height = window.innerHeight

        canvas.width = width
        canvas.height = height

        const particleCount = Math.min(Math.floor(width * 0.05), 100)
        const connectionDistance = 150
        const invConnectionDistance = 1 / connectionDistance

        const particles: Particle[] = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2,
        }))

        const drawConnection = (i: number, j: number, distance: number) => {
            const p1 = particles[i]
            const p2 = particles[j]
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0, 0, 0, ${0.05 * (1 - distance * invConnectionDistance)})`
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height)
            ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
            ctx.lineWidth = 1

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i]
                p.x += p.vx
                p.y += p.vy
                if (p.x < 0 || p.x > width) p.vx *= -1
                if (p.y < 0 || p.y > height) p.vy *= -1

                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fill()
            }

            findParticleConnections(particles, connectionDistance, drawConnection)
            animationFrameId = requestAnimationFrame(animate)
        }

        animate()

        const handleResize = () => {
            width = window.innerWidth
            height = window.innerHeight
            canvas.width = width
            canvas.height = height
        }

        window.addEventListener("resize", handleResize)

        return () => {
            window.removeEventListener("resize", handleResize)
            cancelAnimationFrame(animationFrameId)
        }
    }, [prefersReducedMotion, isMobile])

    if (prefersReducedMotion || isMobile) return null

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 pointer-events-none opacity-50"
        />
    )
}
