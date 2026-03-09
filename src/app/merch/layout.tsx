import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Merch — WAA",
    description: "Shop premium WAA merchandise — apparel, accessories, and stickers crafted for Web3 pioneers. 100% of proceeds support WAA initiatives.",
};

export default function MerchLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
