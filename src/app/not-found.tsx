import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-light-1 text-dark-1">
        <div className="max-w-xl text-center">
          <h1 className="font-serif text-[8rem] sm:text-[10rem] leading-none font-light tracking-tight select-none">
            404
          </h1>

          <p className="mt-2 text-xl sm:text-2xl font-serif font-light tracking-tight">
            Page not found
          </p>

          <p className="mt-6 text-base text-dark-1/60 leading-relaxed max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>

          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 px-8 py-3 border border-dark-1 text-dark-1 font-mono text-sm uppercase tracking-widest hover:bg-dark-1 hover:text-light-1 transition-colors duration-300"
          >
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
