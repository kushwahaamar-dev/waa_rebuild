import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Join — WAA",
    description: "Join the Web3 Acceleration Association at Texas Tech — mint a membership NFT, fill out an interest form, or support our mission.",
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
