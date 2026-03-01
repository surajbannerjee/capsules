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
    const textSlideRef = useRef(null);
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
        gsap.set(imageBox, { width: "0%", height: "0%", opacity: 0, scale: 0.95, y: 30 });

        const handleIntroDone = () => {
            const tl = gsap.timeline({ delay: 0 });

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
        const textSlide = imageBox?.querySelector("h1");

        const isDesktop = window.innerWidth >= 768;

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
                borderRadius: isDesktop ? "50px" : "30px",
                duration: 1.2,
                ease: "expo.inOut"
            });

            tl.to(imageBox, {
                width: isDesktop ? "40%" : "100%",
                height: isDesktop ? "90vh" : "320px",
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.4,
                ease: "expo.out"
            }, "-=0.6");

            tl.to(links, {
                y: 0,
                opacity: 1,
                stagger: 0.08,
                duration: 1,
                ease: "power4.out"
            }, "-=1");

            if (textSlide) {
                tl.fromTo(textSlide, {
                    y: 50,
                    opacity: 0
                }, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out"
                }, "-=0.4");
            }

        } else {
            const tl = gsap.timeline();

            if (textSlide) {
                tl.to(textSlide, {
                    y: -30,
                    opacity: 0,
                    duration: 0.4,
                    ease: "power2.in"
                });
            }

            tl.to(links, {
                y: 30,
                opacity: 0,
                stagger: 0.05,
                duration: 0.5,
                ease: "power2.in"
            }, textSlide ? "<" : null);

            tl.to(imageBox, {
                width: isDesktop ? "0%" : "100%",
                height: isDesktop ? "calc(90vh - 80px)" : "0px",
                opacity: 0,
                duration: 0.7,
                ease: "expo.in"
            }, "<");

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

        const slider = textSlideRef.current;
        if (!slider) return;

        const totalWidth = slider.scrollWidth / 2;

        gsap.set(slider, { x: 0 });

        gsap.to(slider, {
            x: -totalWidth,
            duration: 15,
            ease: "linear",
            repeat: -1,
            modifiers: {
                x: (x) => {
                    const value = parseFloat(x);
                    return `${value % totalWidth}px`;
                }
            }
        });

    }, [open]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (open) {
            document.documentElement.classList.add("scroll-locked");
        } else {
            document.documentElement.classList.remove("scroll-locked");
        }
        return () => {
            document.documentElement.classList.remove("scroll-locked");
        };
    }, [open]);

    const navItems = [
        { label: "Welcome", href: "#" },
        { label: "Introduction", href: "#" },
        { label: "Houses", href: "#" },
        { label: "Why Capsules®", href: "#" },
        { label: "Activities", href: "#" },
        { label: "Feedback", href: "#" },
    ];


    const sliderItems = [
        { label: "Luxury Living", href: "#" },
        { label: "Modern Capsules", href: "#" },
        { label: "Nature Experience", href: "#" },
        { label: "Premium Comfort", href: "#" },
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
                data-lenis-prevent
                className="fixed bg-[var(--card-bg)] z-[1000] p-6 md:p-10 "
                style={{
                    top: "auto",
                    right: "auto"
                }}
            >
                <div className="flex w-full md:flex-row flex-col justify-between items-start gap-10 md:gap-0">
                    {/* Left Section: Nav Links */}
                    <div className="w-full md:w-[55%] flex flex-col justify-between px-0 md:px-5 overflow-y-auto overflow-x-hidden">
                        <nav className="flex flex-col gap-4">
                            {navItems.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.href}
                                    ref={el => linksRef.current[idx] = el}
                                    className="group flex items-center justify-between w-full text-[clamp(1.6rem,3vw,3.5rem)] font-bold text-[var(--white-color)] hover:text-[var(--color-primary)] transition-all duration-500 leading-tight"
                                >
                                    {item.label}
                                    <span className="opacity-0 translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-[1.5rem] md:text-[3rem]">
                                        <Icon icon="game-icons:polar-star" />
                                    </span>
                                </a>
                            ))}
                        </nav>

                        {/* Social / Footer in Menu - DESKTOP ONLY */}
                        <div className="hidden md:flex md:mt-12 flex-col sm:flex-row gap-8 items-start sm:items-center pt-8 border-t border-white/10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                    <Icon icon="line-md:linkedin" />
                                </div>
                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                    <Icon icon="line-md:instagram" />
                                </div>
                            </div>
                            <p className="text-white/40 text-xs md:text-sm max-w-[250px]">
                                This website is just the concept work done by—Moyra to showcase our capabilities.
                            </p>
                        </div>
                    </div>

                    {/* Right Section: Expanding Image */}
                    <div
                        ref={imageBoxRef}
                        className="relative overflow-hidden w-full md:w-[40%] rounded-[2rem] md:rounded-[3rem] md:sticky md:top-0 self-center md:self-auto"
                    >
                        {/* text slide */}
                        <div className="absolute inset-0 z-10 overflow-hidden bg-black/20 flex items-center">
                            <div className="sliderWrapper whitespace-nowrap flex" ref={textSlideRef}>
                                {[...sliderItems, ...sliderItems].map((item, i) => (
                                    <a
                                        key={i}
                                        href={item.href}
                                        className="mx-8 text-[clamp(2.5rem,6vw,8rem)] font-bold text-white hover:text-[var(--color-primary)] transition-colors duration-300"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <video
                            src="https://delicate-shortbread-43bb46.netlify.app/videos/smoke_final.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className='absolute inset-0 w-full h-full object-cover z-[1] mix-blend-hard-light opacity-80'
                        />
                        <Image
                            src="https://delicate-shortbread-43bb46.netlify.app/Images/background2.webp"
                            alt="menu visual"
                            fill
                            className="object-cover h-full w-full"
                        />
                    </div>

                    {/* Social / Footer in Menu - MOBILE ONLY */}
                    <div className="flex w-full md:hidden mt-0 pb-15 flex-col gap-6 px-2 pt-5 border-t border-white/10">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                <Icon icon="line-md:linkedin" />
                            </div>
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                <Icon icon="line-md:instagram" />
                            </div>
                        </div>
                        <p className="text-white/40 text-xs max-w-[250px]">
                            This website is just the concept work done by—Moyra to showcase our capabilities.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MenuBar;