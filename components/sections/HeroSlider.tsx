"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";

export default function HeroSlider() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from(".hero-text-reveal", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power4.out",
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="relative h-[85vh] min-h-[600px] w-full bg-zinc-900 flex items-center overflow-hidden">

            {/* Background Image Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                {/* In a real scenario, use Next/Image or video loop here */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center animate-kenburns" />
            </div>

            <div className="container relative z-20 pt-20">
                <div ref={textRef} className="max-w-4xl">
                    <p className="hero-text-reveal text-primary font-bold tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
                        We Serve Food, Harmony, & Laughter Since 1998
                    </p>
                    <h1 className="hero-text-reveal text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.1] mb-8">
                        Delicious Foods With <br />
                        <span className="text-primary">Wonderful Eating</span>
                    </h1>
                    <div className="hero-text-reveal flex flex-wrap gap-4">
                        <Link
                            href="/menu"
                            className="px-8 py-4 bg-primary text-primary-foreground font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300"
                        >
                            View Menu
                        </Link>
                        <Link
                            href="/about"
                            className="px-8 py-4 border border-white/30 text-white font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
