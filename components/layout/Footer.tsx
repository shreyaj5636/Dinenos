import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-zinc-950 text-white pt-20 pb-10">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: Logo & About */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <h2 className="text-3xl font-serif font-bold text-primary tracking-tighter">DINENOS</h2>
                        </Link>
                        <p className="text-zinc-400 leading-relaxed">
                            Be the first to know about new collections, special events, and what’s going on at Our Place. We are creative.
                        </p>
                        <div>
                            <span className="block text-xs font-semibold text-primary uppercase tracking-widest mb-1">Book a table</span>
                            <a href="tel:88899900011" className="text-xl font-serif font-bold hover:text-primary transition-colors">
                                888 999 000 11
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Get in Touch */}
                    <div>
                        <h3 className="text-xl font-serif font-bold mb-6">Get In Touch</h3>
                        <ul className="space-y-4 text-zinc-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-primary shrink-0" />
                                <span>Silk St, Barbican, London E2Y, UK</span>
                            </li>
                            <li>
                                <a href="tel:+39055123456" className="flex items-center gap-3 hover:text-white transition-colors">
                                    <Phone className="h-5 w-5 text-primary shrink-0" />
                                    <span>+39-055-123456</span>
                                </a>
                            </li>
                            <li>
                                <a href="mailto:booking@webexample.com" className="flex items-center gap-3 hover:text-white transition-colors">
                                    <Mail className="h-5 w-5 text-primary shrink-0" />
                                    <span>booking@webexample.com</span>
                                </a>
                            </li>
                        </ul>
                        <div className="flex gap-4 mt-6">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <Link key={i} href="#" className="p-2 bg-zinc-900 rounded-full hover:bg-primary transition-colors text-zinc-400 hover:text-white">
                                    <Icon className="h-4 w-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Pages */}
                    <div>
                        <h3 className="text-xl font-serif font-bold mb-6">Pages</h3>
                        <ul className="space-y-3 text-zinc-400">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/menu" className="hover:text-primary transition-colors">Our Menu</Link></li>
                            <li><Link href="/chef" className="hover:text-primary transition-colors">Our Chef</Link></li>
                            <li><Link href="/reservation" className="hover:text-primary transition-colors">Reservation</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Gallery */}
                    <div>
                        <h3 className="text-xl font-serif font-bold mb-6">Gallery</h3>
                        <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div key={item} className="aspect-square bg-zinc-900 overflow-hidden rounded-md group">
                                    {/* Placeholder for images - would use Next/Image in real scenario */}
                                    <div className="w-full h-full bg-zinc-800 group-hover:bg-primary/20 transition-colors"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-zinc-800 pt-8 text-center text-zinc-500 text-sm">
                    <p>Copyright @2026 Dinenos by <Link href="#" className="text-white hover:text-primary">Hyperion</Link></p>
                </div>
            </div>
        </footer>
    );
}
