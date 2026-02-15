"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import Nav from "./Nav";
import MobileMenu from "./MobileMenu";
import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                    isScrolled ? "bg-background/90 backdrop-blur-md py-4 shadow-sm border-border" : "bg-transparent py-6"
                )}
            >
                <div className="container flex items-center justify-between">
                    {/* Logo Area */}
                    <div className="w-32 md:w-40">
                        <Link href="/" className="block">
                            {/* Replaced Image with Text for now, or SVG placeholder */}
                            <h1 className="text-2xl font-serif font-bold text-primary tracking-tighter">DINENOS</h1>
                        </Link>
                    </div>

                    {/* Mobile Menu Trigger */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2 text-foreground hover:text-primary transition-colors"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Desktop Nav */}
                    <Nav />

                    {/* Right Area: CTA */}
                    <div className="hidden lg:flex items-center gap-6">
                        <div className="text-right hidden xl:block">
                            <span className="block text-xs font-semibold text-muted-foreground tracking-widest mb-1">BOOK A TABLE</span>
                            <a href="tel:88899900011" className="text-lg font-serif font-bold text-primary hover:text-accent transition-colors">
                                888 999 000 11
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
        </>
    );
}
