"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { Icon } from "@iconify/react";
import { BACKGROUND2 } from '@/constants/images';
import Image from 'next/image';

const MenuBar = () => {
    const [open, setOpen] = useState(false);
    const btnRef = useRef(null);
    const textContainerRef = useRef(null);
    const textRef = useRef(null);
    const overlayRef = useRef(null);
    const linksRef = useRef([]);
    const imageBoxRef = useRef(null);

    const toggleMenu = () => {
        setOpen(!open);
    };

    useEffect(() => {
        const btn = btnRef.current;
        const textContainer = textContainerRef.current;
        const letters = textRef.current.querySelectorAll(".letter");
        const overlay = overlayRef.current;
        const imageBox = imageBoxRef.current;
        const links = linksRef.current;

        // Initial hidden state for the button
        gsap.set(btn, { y: 150, opacity: 0 });
        gsap.set(textContainer, { width: 0, opacity: 0 });

        // Initial hidden state for the custom overlay (grow from button)
        gsap.set(overlay, {
            bottom: "20px",
            left: "50%",
            xPercent: -50,
            width: "150px",
            height: "66px",
            borderRadius: "100px",
            opacity: 0,
            pointerEvents: "none",
            visibility: "hidden"
        });

        gsap.set(links, { y: 50, opacity: 0 });
        gsap.set(imageBox, { width: "0%", opacity: 0 });

        const handleIntroDone = () => {
            const tl = gsap.timeline({ delay: 0.8 });

            // 1. Slide button up
            tl.to(btn, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power4.out"
            });

            // 2. Expand text box smoothly
            tl.to(textContainer, {
                width: "55px",
                marginLeft: "5px",
                marginRight: "10px",
                opacity: 1,
                duration: 0.8,
                ease: "expo.out"
            }, "-=0.5");
        };

        const handleMouseEnter = () => {
            gsap.to(letters, {
                yPercent: -100,
                stagger: 0.03,
                ease: "power2.inOut",
                duration: 0.4,
                overwrite: true
            });
        };

        const handleMouseLeave = () => {
            gsap.to(letters, {
                yPercent: 0,
                stagger: 0.03,
                ease: "power2.inOut",
                duration: 0.4,
                overwrite: true
            });
        };

        window.addEventListener("intro-complete", handleIntroDone);
        btn.addEventListener("mouseenter", handleMouseEnter);
        btn.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("intro-complete", handleIntroDone);
            btn.removeEventListener("mouseenter", handleMouseEnter);
            btn.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    // Menu Toggle Animation
    useEffect(() => {
        const overlay = overlayRef.current;
        const links = linksRef.current;
        const imageBox = imageBoxRef.current;

        if (open) {
            const tl = gsap.timeline();

            gsap.set(overlay, {
                visibility: "visible",
                pointerEvents: "all",
                opacity: 1
            });

            tl.to(overlay, {
                width: "calc(100% - 20px)",
                height: "calc(100% - 20px)",
                bottom: "10px",
                borderRadius: "50px",
                duration: 1.2,
                ease: "expo.inOut"
            });

            tl.to(links, {
                y: 0,
                opacity: 1,
                stagger: 0.1,
                duration: 0.8,
                ease: "power4.out"
            }, "-=0.6");

            tl.to(imageBox, {
                width: "40%",
                opacity: 1,
                duration: 1,
                ease: "expo.out"
            }, "-=0.8");

        } else {
            const tl = gsap.timeline();

            // 1. First, animate the content out
            tl.to(links, {
                y: 30,
                opacity: 0,
                stagger: 0.05,
                duration: 0.5,
                ease: "power2.in"
            });

            tl.to(imageBox, {
                width: "0%",
                opacity: 0,
                duration: 0.7,
                ease: "expo.in"
            }, "<");

            // 2. Shrink overlay back to button
            tl.to(overlay, {
                width: "150px",
                height: "66px",
                bottom: "20px",
                borderRadius: "100px",
                duration: 0.9,
                ease: "expo.inOut",
                onComplete: () => {
                    gsap.set(overlay, {
                        visibility: "hidden",
                        pointerEvents: "none",
                        opacity: 0
                    });
                }
            }, "-=0.2");
        }
    }, [open]);

    const navItems = [
        { label: "Welcome", href: "#" },
        { label: "Introduction", href: "#" },
        { label: "Houses", href: "#" },
        { label: "Why Capsules®", href: "#" },
        { label: "Activities", href: "#" },
        { label: "Feedback", href: "#" },
    ];

    return (
        <div className="p-5">
            <div
                ref={btnRef}
                onClick={toggleMenu}
                className="menuBtn cursor-pointer fixed z-[1001] bottom-5 left-1/2 -translate-x-1/2 flex justify-between items-center gap-0 bg-[var(--white-color)] rounded-full p-2 w-fit"
            >
                <span
                    ref={textContainerRef}
                    className="relative overflow-hidden text-[var(--black-color)] font-medium text-[1.3rem] leading-[1.3rem]"
                    style={{
                        transformOrigin: "center center",
                    }}
                >
                    <span ref={textRef} className="flex flex-col justify-end">
                        <span className="flex justify-end">
                            {"Menu".split("").map((char, i) => (
                                <span key={i} className="letter inline-block">{char}</span>
                            ))}
                        </span>
                        <span className="flex justify-end absolute right-0 top-0 translate-y-full">
                            {"Menu".split("").map((char, i) => (
                                <span key={i} className="letter inline-block">{char}</span>
                            ))}
                        </span>
                    </span>
                </span>

                <div className="menuBtnIconContainer bg-[var(--background)] rounded-full p-2 flex items-center justify-center h-[50px] w-[50px]">
                    <div className={`menuBtnIcon ${open ? "open" : ""}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>

            {/* GSAP Managed Capsule Menu Overlay */}
            <div
                ref={overlayRef}
                className="fixed bg-[var(--card-bg)] z-[1000] overflow-hidden p-8"
                style={{
                    // Prevent standard inset-0 so we can animate dimensions
                    top: "auto",
                    right: "auto"
                }}
            >
                <div className="flex h-full w-full">
                    {/* Left Section: Nav Links */}
                    <div className="flex-1 flex flex-col justify-center px-10">
                        <nav className="space-y-4">
                            {navItems.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.href}
                                    ref={el => linksRef.current[idx] = el}
                                    className="block text-[clamp(2rem,3vw,4rem)] font-bold text-[var(--foreground)] hover:text-[var(--color-primary)] transition-colors leading-[1.1] "
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        {/* Social / Footer in Menu */}
                        <div className="mt-20 flex gap-8 items-center border-t border-white/10 pt-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                    <Icon icon="line-md:linkedin" />
                                </div>
                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                    <Icon icon="line-md:instagram" />
                                </div>
                            </div>
                            <p className="text-white/40 text-sm max-w-[250px]">
                                This website is just the concept work done by—Moyra to showcase our capabilities.
                            </p>
                        </div>
                    </div>

                    {/* Right Section: Expanding Image */}
                    <div
                        ref={imageBoxRef}
                        className="h-full relative overflow-hidden"
                    >
                        <Image
                            src={BACKGROUND2}
                            alt="menu visual"
                            fill
                            className="object-cover p-5 rounded-[5rem]"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MenuBar;