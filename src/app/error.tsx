"use client"

import Link from "next/link"
import { Navbar } from "@/components/Navbar"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-light-1 text-dark-1">
        <div className="max-w-xl text-center">
          <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight">
            Something went wrong
          </h1>

          <p className="mt-6 text-base text-dark-1/60 leading-relaxed max-w-md mx-auto">
            An unexpected error occurred. You can try again or head back to the
            homepage.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 px-8 py-3 bg-dark-1 text-light-1 font-mono text-sm uppercase tracking-widest hover:bg-dark-1/85 transition-colors duration-300"
            >
              Try Again
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-3 border border-dark-1 text-dark-1 font-mono text-sm uppercase tracking-widest hover:bg-dark-1 hover:text-light-1 transition-colors duration-300"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
