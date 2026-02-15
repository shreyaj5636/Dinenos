"use client";

import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useRef } from "react";
import { Users, Calendar, Clock } from "lucide-react";

export default function ReservationForm() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from(containerRef.current, {
            y: 50,
            opacity: 0,
            duration: 1,
            delay: 0.5,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom-=100",
            },
        });
    }, { scope: containerRef });

    return (
        <div className="relative z-30 -mt-12 md:-mt-20 container px-4 mb-20" ref={containerRef}>
            <div className="bg-white dark:bg-zinc-900 shadow-xl rounded-sm p-8 md:p-10 flex flex-col md:flex-row items-end md:items-center gap-6 md:gap-8 border-t-4 border-primary">

                {/* Guests */}
                <div className="w-full md:flex-1 space-y-2">
                    <label htmlFor="guests" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-500">
                        <Users className="h-4 w-4 text-primary" /> Number of Guests
                    </label>
                    <select
                        id="guests"
                        className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-700 py-2 font-serif text-xl focus:border-primary outline-none transition-colors"
                    >
                        {[1, 2, 3, 4, 5, 6, "7+"].map(num => (
                            <option key={num} value={num}>{num} Person{num === 1 ? '' : 's'}</option>
                        ))}
                    </select>
                </div>

                {/* Date */}
                <div className="w-full md:flex-1 space-y-2">
                    <label htmlFor="date" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-500">
                        <Calendar className="h-4 w-4 text-primary" /> Date
                    </label>
                    <input
                        type="date"
                        id="date"
                        className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-700 py-2 font-serif text-xl focus:border-primary outline-none transition-colors"
                    />
                </div>

                {/* Time */}
                <div className="w-full md:flex-1 space-y-2">
                    <label htmlFor="time" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-500">
                        <Clock className="h-4 w-4 text-primary" /> Time
                    </label>
                    <select
                        id="time"
                        className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-700 py-2 font-serif text-xl focus:border-primary outline-none transition-colors"
                    >
                        <option>06:00 PM</option>
                        <option>07:00 PM</option>
                        <option>08:00 PM</option>
                        <option>09:00 PM</option>
                    </select>
                </div>

                {/* Button */}
                <div className="w-full md:w-auto">
                    <button className="w-full md:w-auto bg-primary text-primary-foreground px-8 py-4 font-bold tracking-widest uppercase hover:bg-zinc-900 transition-colors duration-300">
                        Book Table
                    </button>
                </div>

            </div>
        </div>
    );
}
