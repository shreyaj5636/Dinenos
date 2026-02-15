"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
    { id: 1, title: "Love and food: It is all about dinenos restaurant", date: "March 2, 2026", category: "Fast Food", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" },
    { id: 2, title: "Food is the foundation of true happiness", date: "March 5, 2026", category: "Rice Curry", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1974&auto=format&fit=crop" },
    { id: 3, title: "Enjoy an exceptional journey of taste of joy.", date: "March 8, 2026", category: "Dinner", image: "https://images.unsplash.com/photo-1512485800893-cad379850858?q=80&w=2070&auto=format&fit=crop" },
];

export default function BlogSlider() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from(".blog-item", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-950/50">
            <div className="container">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Latest News & Blog</h2>
                    <p className="text-muted-foreground">It’s the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean in the big air.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <div key={post.id} className="blog-item group bg-background border border-border rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
                            <div className="aspect-[4/3] relative overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${post.image})` }}
                                />
                                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold uppercase py-1 px-3 rounded-full">
                                    {post.category}
                                </div>
                            </div>
                            <div className="p-8">
                                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-3">{post.date}</span>
                                <h3 className="text-xl font-serif font-bold leading-tight mb-4 group-hover:text-primary transition-colors">
                                    <Link href="/blog">{post.title}</Link>
                                </h3>
                                <Link href="/blog" className="inline-flex items-center text-primary font-bold uppercase text-sm tracking-widest hover:text-foreground transition-colors group/link">
                                    Read More <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
