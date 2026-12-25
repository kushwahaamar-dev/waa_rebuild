"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { useAccount } from "wagmi";

interface MembershipContextType {
    isConnected: boolean;
    isMember: boolean;
    isChecking: boolean;
    address: string | undefined;
    hasRedeemed: boolean;
    markAsRedeemed: () => Promise<void>;
}

const MembershipContext = createContext<MembershipContextType>({
    isConnected: false,
    isMember: false,
    isChecking: false,
    address: undefined,
    hasRedeemed: false,
    markAsRedeemed: async () => { },
});

export function MembershipProvider({ children }: { children: ReactNode }) {
    const { address, isConnected } = useAccount();
    const [mounted, setMounted] = useState(false);
    const [isMember, setIsMember] = useState(false);
    const [isChecking, setIsChecking] = useState(false);
    const [hasRedeemed, setHasRedeemed] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Check NFT ownership and redemption status via API routes with cancellation
    useEffect(() => {
        if (!address || !mounted) {
            setIsMember(false);
            setHasRedeemed(false);
            setIsChecking(false);
            return;
        }

        const controller = new AbortController();
        const encoded = encodeURIComponent(address);

        async function checkMembershipAndRedemption() {
            setIsChecking(true);
            try {
                const [membershipRes, redemptionRes] = await Promise.all([
                    fetch(`/api/membership?address=${encoded}`, { signal: controller.signal }),
                    fetch(`/api/redemption?address=${encoded}`, { signal: controller.signal }),
                ]);

                if (!redemptionRes.ok) {
                    throw new Error(`Redemption check failed: ${redemptionRes.status}`);
                }

                const [membershipData, redemptionData] = await Promise.all([
                    membershipRes.json(),
                    redemptionRes.json(),
                ]);

                if (!controller.signal.aborted) {
                    setIsMember(membershipData.isMember === true);
                    setHasRedeemed(redemptionData.hasRedeemed === true);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Error checking membership:", error);
                    setIsMember(false);
                    setHasRedeemed(false);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsChecking(false);
                }
            }
        }

        checkMembershipAndRedemption();
        return () => controller.abort();
    }, [address, mounted]);

    const markAsRedeemed = useCallback(async () => {
        if (!address) return;

        try {
            const res = await fetch("/api/redemption", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ address }),
            });
            if (!res.ok) {
                throw new Error(`Redemption failed: ${res.status}`);
            }
            setHasRedeemed(true);
        } catch (error) {
            console.error("Error marking as redeemed:", error);
        }
    }, [address]);

    return (
        <MembershipContext.Provider
            value={{
                isConnected: mounted && isConnected,
                isMember,
                isChecking,
                address,
                hasRedeemed,
                markAsRedeemed,
            }}
        >
            {children}
        </MembershipContext.Provider>
    );
}

export function useMembership() {
    return useContext(MembershipContext);
}
