"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
            },
        });

        tl.from(".about-reveal", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
        });

        // Image Reveal Animation (simulated mask reveal)
        gsap.from(imageRef.current, {
            scale: 1.2,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: imageRef.current,
                start: "top 80%",
            }
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-20 md:py-32 overflow-hidden">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Images Area */}
                    <div className="lg:col-span-7 relative">
                        <div className="relative z-10 w-4/5">
                            <div className="overflow-hidden rounded-sm">
                                {/* Placeholder for About Image 1 */}
                                <div className="aspect-[4/5] bg-zinc-200 dark:bg-zinc-800 w-full relative">
                                    {/* Use Next/Image here */}
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center" />
                                </div>
                            </div>
                        </div>

                        {/* Simple Overlapping Image/Element */}
                        <div className="absolute -bottom-10 right-0 md:right-10 w-3/5 z-20 shadow-2xl overflow-hidden rounded-sm" ref={imageRef}>
                            <div className="aspect-square bg-zinc-300 dark:bg-zinc-700 relative">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
                            </div>
                        </div>
                        {/* Decorative Line? */}
                        <div className="absolute top-1/2 left-0 w-full h-px bg-primary/20 -z-10 transform -rotate-45 hidden md:block" />
                    </div>

                    {/* Text Area */}
                    <div className="lg:col-span-5 relative mt-16 lg:mt-0">
                        <div className="about-reveal">
                            {/* Decoration/Icon */}
                            <div className="w-16 h-16 mb-6">
                                {/* Placeholder for decoration image */}
                                <div className="w-full h-full text-primary opacity-20">
                                    <svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="40" /></svg>
                                </div>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-6">
                                Welcome To Our <br /><span className="text-primary">Luxury Restaurant</span>
                            </h2>
                            <div className="w-20 h-1 bg-primary mb-8" />
                            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                It’s the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean. Our proximity to the abundant riches of the sea and Portugal’s excellent produce.
                            </p>
                            <Link href="/menu" className="inline-block px-8 py-4 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black font-bold tracking-widest uppercase hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors duration-300">
                                More Foods
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
