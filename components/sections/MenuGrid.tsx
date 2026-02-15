"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useRef, useState } from "react";
import { Star } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Mock Data
const categories = ["All", "Breakfast", "Lunch", "Dinner"];
const menuItems = [
    { id: 1, name: "Chicha Morada", price: "$33.00", category: "Lunch", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop" },
    { id: 2, name: "Tommy's Margarita", price: "$30.00", category: "Dinner", image: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=2070&auto=format&fit=crop" },
    { id: 3, name: "Prickly Pear Tonic", price: "$15.00", category: "Breakfast", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
    { id: 4, name: "Crispy Skin Chicken", price: "$25.00", category: "Lunch", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1980&auto=format&fit=crop" },
    { id: 5, name: "Wild Mushroom Arancini", price: "$18.00", category: "Dinner", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop" },
    { id: 6, name: "Fresh Oysters Dozen", price: "$44.00", category: "Dinner", image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=2070&auto=format&fit=crop" },
];

export default function MenuGrid() {
    const [activeCategory, setActiveCategory] = useState("All");
    const containerRef = useRef<HTMLDivElement>(null);

    const filteredItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    useGSAP(() => {
        gsap.from(".menu-item", {
            y: 50,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            }
        });
    }, { scope: containerRef, dependencies: [activeCategory] });

    return (
        <section ref={containerRef} className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-950/50">
            <div className="container">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="block text-primary font-bold tracking-widest uppercase mb-4 text-sm">Delicious & Amazing</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Food Menu</h2>
                    <p className="text-muted-foreground">It’s the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean in the big air.</p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300",
                                activeCategory === cat
                                    ? "bg-primary text-white"
                                    : "bg-white dark:bg-zinc-900 border border-border hover:border-primary text-muted-foreground hover:text-primary"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredItems.map((item) => (
                        <div key={item.id} className="menu-item group">
                            <div className="relative overflow-hidden rounded-md mb-6 aspect-[4/5]">
                                {/* Image */}
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                {/* Overlay Button */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <Link href="/menu" className="px-6 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-colors">
                                        View Details
                                    </Link>
                                </div>
                            </div>

                            <div className="text-center">
                                <div className="flex justify-center gap-1 text-primary text-xs mb-2">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                                </div>
                                <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors cursor-pointer">
                                    <Link href="/menu">{item.name}</Link>
                                </h3>
                                <p className="text-primary font-bold text-lg">{item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Link */}
                <div className="text-center mt-12">
                    <Link href="/menu" className="inline-block border-b-2 border-primary pb-1 text-primary font-bold tracking-widest uppercase hover:text-foreground transition-colors">
                        View Full Menu
                    </Link>
                </div>

            </div>
        </section>
    );
}
