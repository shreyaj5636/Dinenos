"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const navItems = [
    { label: "Home", href: "/" },
    { label: "Pages", href: "/about", hasDropdown: true }, // Simplified for now
    { label: "Menus", href: "/menu", hasDropdown: true },
    { label: "Shop", href: "/shop", hasDropdown: true },
    { label: "Blog", href: "/blog", hasDropdown: true },
];

export default function Nav() {
    const pathname = usePathname();

    return (
        <nav className="hidden lg:block">
            <ul className="flex items-center gap-8">
                {navItems.map((item) => (
                    <li key={item.label} className="group relative">
                        <Link
                            href={item.href}
                            className={cn(
                                "flex items-center gap-1 py-4 text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-accent",
                                // Active state logic could go here
                            )}
                        >
                            {item.label}
                            {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                        </Link>

                        {/* Dropdown Placeholder - specific structure can be added later */}
                        {item.hasDropdown && (
                            <div className="invisible absolute top-full left-0 min-w-[200px] translate-y-2 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 bg-background border border-border p-4 shadow-xl">
                                <ul className="flex flex-col gap-2">
                                    <li><Link href="#" className="block hover:text-primary whitespace-nowrap">Submenu Item 1</Link></li>
                                    <li><Link href="#" className="block hover:text-primary whitespace-nowrap">Submenu Item 2</Link></li>
                                </ul>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
}
