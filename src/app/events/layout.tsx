import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Events — WAA",
    description: "Join WAA workshops, hackathons, and guest talks. View upcoming events and explore our POAP collection of past memories.",
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
