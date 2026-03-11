"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";

const Footer = () => {
    const containerRef = useRef(null);
    const footerRef = useRef(null);
    const ctaRef = useRef(null);
    const brandTextRef = useRef(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            // 1. Cinematic Parallax Reveal
            gsap.fromTo(
                footerRef.current,
                { y: -300 }, // Deep parallax start
                {
                    y: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "bottom bottom",
                        scrub: true,
                    },
                }
            );

            // 2. Sophisticated Elastic "Bounce" for CTA
            gsap.from(".footer-cta-text", {
                y: 100,
                opacity: 0,
                duration: 2,
                ease: "elastic.out(1, 0.8)",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 60%",
                },
            });

            // 3. Staggered Link Apparition
            gsap.from(".footer-column-item", {
                y: 40,
                opacity: 0,
                stagger: 0.1,
                duration: 1.2,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 40%",
                },
            });

            // 4. Brand Text Expansion Animation
            gsap.from(brandTextRef.current, {
                letterSpacing: "0.5em",
                opacity: 0,
                duration: 2.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 30%",
                },
            });

            // Magnetic Social Icons Logic (Simple Implementation)
            const magnets = document.querySelectorAll(".magnetic-btn");
            magnets.forEach((btn) => {
                btn.addEventListener("mousemove", (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    gsap.to(btn, { x: x * 0.4, y: y * 0.4, duration: 0.3, ease: "power2.out" });
                });
                btn.addEventListener("mouseleave", () => {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
                });
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative w-full overflow-hidden bg-[#0a0a0a] pt-[20vh]"
            style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        >
            <footer
                ref={footerRef}
                className="footer-content relative z-10 flex flex-col px-6 md:px-20 text-[#f1ece4]"
            >
                {/* Contact CTA Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 group">
                    <div ref={ctaRef} className="max-w-3xl">
                        <span className="text-[#c9b8a6] text-xs uppercase tracking-[0.6em] mb-10 block font-semibold">
                            Ready to redefine your space?
                        </span>
                        <h2 className="footer-cta-text text-[clamp(2.5rem,8vw,9rem)] font-bold leading-[0.9] uppercase tracking-tighter mb-10">
                            Let's build <br />
                            <span className="text-[#c9b8a6] italic">together.</span>
                        </h2>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-10">
                        <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center magnetic-btn cursor-pointer hover:bg-white hover:text-black transition-colors duration-500 overflow-hidden group/arrow">
                            <Icon
                                icon="ri:arrow-right-up-line"
                                width="40"
                                className="group-hover/arrow:translate-x-1 group-hover/arrow:-translate-y-1 transition-transform"
                            />
                        </div>
                        <p className="text-[#c9b8a6] text-sm uppercase tracking-widest text-left md:text-right font-light">
                            General Inquiries <br />
                            <span className="text-white hover:text-[#c9b8a6] cursor-pointer transition-colors">hello@capsules.design</span>
                        </p>
                    </div>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5 pt-20 pb-10">
                    <div className="footer-column-item space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#c9b8a6] opacity-50 font-bold">Navigation</h4>
                        <ul className="space-y-4">
                            {["Studio", "Portfolio", "Capsules", "Journal"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-sm uppercase tracking-[0.2em] font-medium hover:text-[#c9b8a6] transition-all relative group inline-block">
                                        {item}
                                        <span className="absolute left-0 bottom-0 w-0 h-px bg-[#c9b8a6] group-hover:w-full transition-all duration-500" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-column-item space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#c9b8a6] opacity-50 font-bold">Solutions</h4>
                        <ul className="space-y-4">
                            {["Modular Units", "Self-Sustaining", "Custom Tech", "Interiors"].map((item) => (
                                <li key={item}><a href="#" className="text-sm uppercase tracking-[0.2em] font-medium hover:text-[#c9b8a6] transition-all">{item}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-column-item space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#c9b8a6] opacity-50 font-bold">Social</h4>
                        <div className="flex flex-wrap gap-4">
                            {["instagram", "twitter-x", "linkedin", "vimeo"].map((social) => (
                                <div key={social} className="magnetic-btn w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                                    <Icon icon={`ri:${social}-line`} width="18" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="footer-column-item space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#c9b8a6] opacity-50 font-bold">Global</h4>
                        <div className="text-sm tracking-widest font-light leading-relaxed">
                            Zürich — Tokyo <br />
                            Dubai — New York
                        </div>
                        <div className="text-[10px] tracking-[0.5em] text-[#c9b8a6] uppercase mt-4">
                            Available 24 / 7
                        </div>
                    </div>
                </div>

                {/* Giant Reveal Text Section */}
                <div className="mt-32 mb-10 overflow-hidden text-center relative pointer-events-none">
                    <h1
                        ref={brandTextRef}
                        className="text-[12vw] font-black uppercase tracking-tighter leading-none opacity-5 transition-opacity duration-1000 group-hover:opacity-10"
                    >
                        Capsules<span className="text-[#c9b8a6]">®</span>
                    </h1>

                    <div className="absolute inset-0 flex items-center justify-center opacity-40">
                        <div className="w-[1px] h-32 bg-gradient-to-b from-[#c9b8a6] to-transparent translate-y-12" />
                    </div>
                </div>

                {/* Global Footer Sub */}
                <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 py-10 gap-6">
                    <div className="flex gap-10 text-[9px] uppercase tracking-[0.5em] text-white/30">
                        <span>© 2026 Capsules® Lab</span>
                        <span className="hidden md:inline">— Sustainable Living Systems</span>
                    </div>
                    <div className="flex gap-10 text-[9px] uppercase tracking-[0.5em] text-white/30">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Legal</a>
                        <a href="#" className="hover:text-white transition-colors">Credits</a>
                    </div>
                </div>
            </footer>

            {/* Background Decorative Glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#c9b8a6]/5 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9b8a6]/2 blur-[100px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/2" />
        </div>
    );
};

export default Footer;