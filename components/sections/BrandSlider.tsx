"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useRef } from "react";

// Using simple colored blocks or placeholders for brands since no logo assets
const brands = [
    "Brand One", "Brand Two", "Brand Three", "Brand Four", "Brand Five"
];

export default function BrandSlider() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const track = trackRef.current;
        if (!track) return;

        gsap.to(track, {
            x: "-50%",
            duration: 30,
            ease: "none",
            repeat: -1
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-16 bg-white dark:bg-zinc-950 border-t border-dashed border-border overflow-hidden">
            <div className="flex whitespace-nowrap" ref={trackRef}>
                {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
                    <div key={i} className="mx-12 md:mx-20 opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
                        <h4 className="text-2xl font-serif font-bold text-foreground">{brand}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
}
