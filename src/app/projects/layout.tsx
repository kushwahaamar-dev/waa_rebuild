import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects — WAA",
    description: "Explore projects built by WAA members — from DeFi protocols to NFT platforms, hackathon winners to open-source tools.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
