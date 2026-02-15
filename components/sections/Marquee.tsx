"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useRef } from "react";

export default function Marquee() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Clone the content to ensure seamless loop
        const track = trackRef.current;
        if (!track) return;

        // Simple GSAP infinite roll
        const totalWidth = track.scrollWidth / 2; // Assuming content is doubled

        gsap.to(track, {
            x: "-50%",
            duration: 20,
            ease: "none",
            repeat: -1
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="py-16 md:py-24 overflow-hidden bg-background border-y border-border/40">
            <div ref={trackRef} className="flex whitespace-nowrap w-fit">
                {/* We repeat the content multiple times to allow smooth looping */}
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center mx-4 md:mx-8 opacity-20">
                        <h3 className="text-6xl md:text-8xl font-serif font-bold uppercase text-transparent stroke-text" style={{ WebkitTextStroke: "1px currentColor" }}>
                            Welcome To Our Luxury Restaurant
                        </h3>
                        <span className="w-4 h-4 rounded-full bg-primary mx-8 md:mx-16 inline-block" />
                    </div>
                ))}
            </div>
        </div>
    );
}
