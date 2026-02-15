"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useRef } from "react";
import Link from "next/link";

const highlightItems = [
    { name: "Chicha Morada", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$33.00", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop" },
    { name: "Tommy’s Margarita", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$30.00", image: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=2070&auto=format&fit=crop" },
    { name: "Prickly Pear Tonic", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$15.00", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
    { name: "Crispy Skin Chicken", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$16.00", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1980&auto=format&fit=crop" },
    { name: "Wild Mushroom Arancini", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$12.00", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop" },
    { name: "Fresh Oysters Dozen", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$10.00", image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=2070&auto=format&fit=crop" },
    { name: "Bruno’s Scribble", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$33.00", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop" },
    { name: "Purple Corn Tostada", desc: "beetroot and datterini, goat cheese, Ricotta", price: "$20.00", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop" }
];

export default function MenuHighlight() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from(".highlight-item", {
            y: 50,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-20 md:py-32">
            <div className="container">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Starters & Main Dishes</h2>
                    <div className="w-20 h-1 bg-primary mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                    {highlightItems.map((item, i) => (
                        <div key={i} className="highlight-item flex items-center gap-6 group">
                            {/* Image */}
                            <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-full overflow-hidden relative">
                                <div
                                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                            </div>

                            {/* Content */}
                            <div className="flex-1 border-b border-dashed border-zinc-300 dark:border-zinc-700 pb-4 relative">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h4 className="text-xl font-serif font-bold group-hover:text-primary transition-colors">
                                        <Link href="/menu">{item.name}</Link>
                                    </h4>
                                    <span className="text-primary font-bold text-lg">{item.price}</span>
                                </div>
                                <p className="text-muted-foreground text-sm pr-12">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
