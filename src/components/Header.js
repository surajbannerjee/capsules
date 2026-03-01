"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Icon } from '@iconify/react';

const Header = () => {
    const headerRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Initial state: hidden above the screen
        gsap.set(headerRef.current, {
            yPercent: -120,
            opacity: 0,
        });

        const revealHeader = () => {
            gsap.to(headerRef.current, {
                yPercent: 0,
                opacity: 1,
                duration: 0.6,
                delay: 0,
                ease: "expo.out",
                // After initial reveal, we enable the scroll-based hide/show
                onComplete: () => {
                    initScrollBehavior();
                }
            });
        };

        const initScrollBehavior = () => {
            const showAnim = gsap.from(headerRef.current, {
                yPercent: -120,
                paused: true,
                duration: 0.6,
                ease: "power2.inOut"
            }).progress(1);

            ScrollTrigger.create({
                start: "top top",
                end: "max",
                onUpdate: (self) => {
                    // Scrolling up (-1) ? play (show) : reverse (hide)
                    self.direction === -1 ? showAnim.play() : showAnim.reverse();
                }
            });
        };

        // Listen for the custom event from page.js
        window.addEventListener('intro-complete', revealHeader);

        return () => {
            window.removeEventListener('intro-complete', revealHeader);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <header
            ref={headerRef}
            className="fixed top-0 left-0 w-full z-[1000] px-6 py-4 md:px-12 md:py-6 flex justify-between items-center pointer-events-none"
        >
            {/* Logo */}
            <div className="pointer-events-auto">
                <a href="#" className="md:text-[2.4rem] text-[1.4rem] font-bold text-[var(--foreground)] tracking-tight">
                    Capsules<span className="text-[var(--color-secondary)]">.</span>
                </a>
            </div>

            {/* Button */}
            <div className="pointer-events-auto">
                <button className="group flex items-center gap-3 bg-[var(--foreground)] text-[var(--background)] px-3 py-3 rounded-full font-semibold md:text-[1.4rem] text-[1rem] hover:bg-[var(--color-primary)] transition-colors duration-300">
                    <span>Reserve Now</span>
                    <div className="bg-[var(--background)] text-[white] rounded-full p-1 group-hover:rotate-45 transition-transform duration-300">
                        <Icon icon="solar:arrow-right-up-linear" width="18" height="18" />
                    </div>
                </button>
            </div>
        </header>
    );
};

export default Header;