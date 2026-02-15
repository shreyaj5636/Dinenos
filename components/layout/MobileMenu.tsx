"use client";

import { useRef } from "react";
import Link from "next/link";
import { X, Facebook, Twitter, Instagram, Linkedin, Phone, Mail, Clock } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const sidebarRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({ paused: true });

        tl.to(overlayRef.current, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.inOut",
            display: "block",
        })
            .to(sidebarRef.current, {
                x: "0%",
                duration: 0.5,
                ease: "power3.out",
            }, "-=0.3");

        if (isOpen) {
            tl.play();
        } else {
            tl.reverse();
        }
    }, { scope: containerRef, dependencies: [isOpen] });

    return (
        <div ref={containerRef} className={cn("fixed inset-0 z-[100]", !isOpen && "pointer-events-none")}>
            {/* Overlay */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-black/50 opacity-0 hidden backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Sidebar */}
            <div
                ref={sidebarRef}
                className="absolute top-0 right-0 h-full w-[85%] max-w-md bg-white dark:bg-zinc-950 shadow-2xl transform translate-x-full flex flex-col overflow-y-auto"
            >
                <div className="p-8 flex items-center justify-between border-b border-border/50">
                    <Link href="/" onClick={onClose}>
                        <h2 className="text-2xl font-serif font-bold text-primary">DINENOS</h2>
                    </Link>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="p-8 flex-1 flex flex-col gap-8">
                    {/* Mobile Nav */}
                    <nav>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/" className="text-2xl font-serif font-medium hover:text-primary transition-colors block" onClick={onClose}>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-2xl font-serif font-medium hover:text-primary transition-colors block" onClick={onClose}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu" className="text-2xl font-serif font-medium hover:text-primary transition-colors block" onClick={onClose}>
                                    Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-2xl font-serif font-medium hover:text-primary transition-colors block" onClick={onClose}>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Contact Info */}
                    <div className="space-y-6 mt-auto">
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 text-muted-foreground">
                                <Phone className="h-5 w-5 mt-1 text-primary" />
                                <div>
                                    <p className="font-medium text-foreground">Reservations</p>
                                    <a href="tel:88899900011" className="hover:text-primary">888 999 000 11</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-muted-foreground">
                                <Mail className="h-5 w-5 mt-1 text-primary" />
                                <div>
                                    <p className="font-medium text-foreground">Email</p>
                                    <a href="mailto:info@dinenos.com" className="hover:text-primary">info@dinenos.com</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-muted-foreground">
                                <Clock className="h-5 w-5 mt-1 text-primary" />
                                <div>
                                    <p className="font-medium text-foreground">Opening Hours</p>
                                    <p>Mon - Sun: 10am - 11pm</p>
                                </div>
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="flex gap-4 pt-4 border-t border-border/50">
                            <Link href="#" className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full hover:bg-primary hover:text-white transition-colors"><Facebook className="h-5 w-5" /></Link>
                            <Link href="#" className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full hover:bg-primary hover:text-white transition-colors"><Twitter className="h-5 w-5" /></Link>
                            <Link href="#" className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full hover:bg-primary hover:text-white transition-colors"><Instagram className="h-5 w-5" /></Link>
                            <Link href="#" className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full hover:bg-primary hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
