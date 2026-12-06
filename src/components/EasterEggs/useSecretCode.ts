"use client"

import { useEffect, useRef } from "react";
import { advanceKeySequence } from "@/lib/easterEgg";

export function useSecretCode(
    secretCode: readonly string[],
    enabled: boolean,
    onMatch: () => void,
    ignoreInputs: boolean = false
) {
    const bufferRef = useRef<string[]>([]);
    const onMatchRef = useRef(onMatch);
    onMatchRef.current = onMatch;

    useEffect(() => {
        if (!enabled) {
            bufferRef.current = [];
            return;
        }

        const handleKeyDown = (e: KeyboardEvent) => {
            if (ignoreInputs) {
                const tag = (e.target as HTMLElement | null)?.tagName;
                if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
            }
            const { next, matched } = advanceKeySequence(bufferRef.current, e.key, secretCode);
            bufferRef.current = next;
            if (matched) {
                bufferRef.current = [];
                onMatchRef.current();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [enabled, ignoreInputs, secretCode]);
}
