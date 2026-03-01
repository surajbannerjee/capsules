"use client"
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '@/components/Common/SectionHeader'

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
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        });

        // 1. Badge reveal
        tl.fromTo(badgeRef.current,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
        );

        // 2. Title Lines reveal
        const titleLines = titleRef.current.querySelectorAll('span');
        tl.to(titleLines,
            { y: "0%", duration: 1.2, stagger: 0.1, ease: "power4.out" },
            "-=0.6"
        );

        // 3. Description
        tl.fromTo(descRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
            "-=1"
        );

        // 4. Tags Header
        tl.fromTo(tagsHeaderRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            "-=0.8"
        );

        // 5. Tags
        tl.fromTo(tagsRef.current.children,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power3.out" },
            "-=0.6"
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);


    const tags = ["Sustainable", "Nature—Care", "Smart", "Privacy", "Spacious", "Glassed-in"];

    return (
        <section ref={sectionRef} className='discoverSection sectionPadding bg-[#181717] min-h-screen flex flex-col justify-center overflow-hidden'>
            <div className='custom-container'>

                <SectionHeader
                    badgeRef={badgeRef}
                    titleRef={titleRef}
                    badgePrefix="Discover"
                    badgeText="available Capsules®"
                    titleLine1="Choose the one"
                    titleLine2="you like best"
                />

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