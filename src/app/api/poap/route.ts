import { NextRequest, NextResponse } from "next/server";
import { BoundedTtlCache } from "@/lib/membership";
import { extractPoapImageUrl, parsePoapEventId } from "@/lib/poap";

// Bounded 1-hour cache for POAP image URLs to avoid repeated gallery scrapes
const imageCache = new BoundedTtlCache<number, string>(256, 3_600_000);
const inFlightFetches = new Map<number, Promise<string | null>>();

async function fetchPoapImage(id: number): Promise<string | null> {
    const response = await fetch(`https://poap.gallery/event/${id}`, {
        headers: {
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
            Accept: "text/html,application/xhtml+xml",
        },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch POAP page: ${response.status}`);
    }

    const html = await response.text();
    return extractPoapImageUrl(html);
}

export async function GET(request: NextRequest) {
    const rawEventId = request.nextUrl.searchParams.get("eventId");

    if (!rawEventId) {
        return NextResponse.json({ error: "eventId is required" }, { status: 400 });
    }

    const id = parsePoapEventId(rawEventId);
    if (id === null) {
        return NextResponse.json({ error: "Invalid eventId" }, { status: 400 });
    }

    const cached = imageCache.get(id);
    if (cached) {
        return NextResponse.json({ imageUrl: cached });
    }

    try {
        let pending = inFlightFetches.get(id);
        if (!pending) {
            pending = fetchPoapImage(id)
                .then((imageUrl) => {
                    if (imageUrl) {
                        imageCache.set(id, imageUrl);
                    }
                    return imageUrl;
                })
                .finally(() => {
                    inFlightFetches.delete(id);
                });
            inFlightFetches.set(id, pending);
        }

        const imageUrl = await pending;
        if (!imageUrl) {
            return NextResponse.json({ error: "Image not found" }, { status: 404 });
        }

        return NextResponse.json({ imageUrl });
    } catch (error) {
        console.error("Error fetching POAP image:", error);
        return NextResponse.json({ error: "Failed to fetch image" }, { status: 500 });
    }
}
