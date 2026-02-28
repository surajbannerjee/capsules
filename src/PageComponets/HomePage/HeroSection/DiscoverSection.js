"use client"
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const DiscoverSection = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const badgeRef = useRef(null);
    const descRef = useRef(null);
    const tagsHeaderRef = useRef(null);
    const tagsRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 40%",
                end: "bottom 50%",
                toggleActions: "play none none reverse",
                markers: true,
            }
        });

        // Badge reveal
        tl.fromTo(badgeRef.current,
            {
                opacity: 0,
                x: -20

            },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: badgeRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse",

                }

            }
        );

        // Title reveal (masking effect)
        const titleLines = titleRef.current.querySelectorAll('span');
        tl.to(titleLines,
            {
                y: "0%",
                duration: 1.2,
                stagger: 0.1,
                ease: "power4.out",
                markers: true,
            },
            "-=0.6"
        );

        // Content area (Description and Tags)
        const revealContent = gsap.timeline({
            scrollTrigger: {
                trigger: descRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
                // markers: true,
            }
        });

        revealContent.fromTo(descRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        )
            .fromTo(tagsHeaderRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                "-=0.7"
            )
            .fromTo(tagsRef.current.children,
                {
                    opacity: 0,
                    y: -150,
                    rotation: () => Math.random() * 20 - 10 // Slight random tilt
                },
                {
                    opacity: 1,
                    y: 0,
                    rotation: 0,
                    duration: 1.2,
                    stagger: 0.1,
                    ease: "bounce.out"
                },
                "-=0.5"
            );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    const tags = ["Sustainable", "Nature—Care", "Smart", "Privacy", "Spacious", "Glassed-in"];

    return (
        <section ref={sectionRef} className='discoverSection sectionPadding bg-[#181717] min-h-screen flex flex-col justify-center overflow-hidden'>
            <div className='custom-container'>

                {/* Badge */}
                <div ref={badgeRef} className="md:mb-10 mb-5">
                    <span className="text-white/40 text-[clamp(0.7rem,1vw,1.2rem)] font-medium tracking-widest uppercase border border-white/10 px-4 py-2 rounded-full">
                        <span className="text-white/80">Discover</span> available Capsules®
                    </span>
                </div>

                {/* Main Heading */}
                <div className='md:mb-20 mb-10'>
                    <div ref={titleRef} className='text-white font-medium tracking-normal leading-[0.9] text-[clamp(3.5rem,11vw,14rem)]'>
                        <div className="overflow-hidden inline-block w-full">
                            <span className="inline-block translate-y-full">Choose the one</span>
                        </div>
                        <br />
                        <div className="overflow-hidden inline-block w-full">
                            <span className="inline-block translate-y-full">you like best</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Content Area */}
                <div className='grid grid-cols-1 lg:grid-cols-2 md:gap-16 gap-10 items-start'>

                    {/* Left: Description */}
                    <div ref={descRef} className='md:max-w-[550px] max-w-full'>
                        <p className='text-white/60 text-[clamp(1.4rem,2vw,2rem)] leading-relaxed font-light'>
                            You can choose one of three premium capsule houses in our offer. Each of our capsules provides the highest quality and meets the standards adjusted to your needs. Choose the one you like.
                        </p>
                    </div>

                    {/* Right: Tags */}
                    <div>
                        <div ref={tagsHeaderRef} className='mb-8'>
                            <p className='text-white/40 text-sm uppercase tracking-wider leading-snug md:max-w-[200px] max-w-full'>
                                All Capsules® houses—has built based on the same rules:
                            </p>
                        </div>
                        <div ref={tagsRef} className='flex flex-wrap gap-4'>
                            {tags.map((tag, idx) => (
                                <div
                                    key={idx}
                                    className='px-8 py-4 border border-white/20 rounded-full text-white/90 text-xl font-light hover:bg-white hover:text-black transition-colors duration-500 cursor-default'
                                >
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default DiscoverSection