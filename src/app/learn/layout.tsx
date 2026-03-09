import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Learn Web3 — WAA",
    description: "Master blockchain development with WAA's curated curriculum — from beginner fundamentals to advanced DeFi and smart contract development.",
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
