"use client"
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
    const sectionRef = useRef(null);
    const leftTextRef = useRef(null);
    const rightTextRef = useRef(null);
    const imageContainerRef = useRef(null);
    const descRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "+=200%", // Longer scroll for the transition
                scrub: 1.5,
                pin: true,
            }
        });

        tl.to(leftTextRef.current, {
            x: "-100%",
            opacity: 0,
            ease: "power2.inOut"
        }, 0);

        tl.to(rightTextRef.current, {
            x: "100%",
            opacity: 0,
            ease: "power2.inOut"
        }, 0);

        tl.fromTo(imageContainerRef.current,
            {
                clipPath: "inset(0% 45% 0% 45%)", // Start as a narrow vertical slit
                scale: 0.8
            },
            {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                ease: "power2.inOut"
            }, 0);

        tl.fromTo(descRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            0.5 // Start halfway through the expansion
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section ref={sectionRef} className='aboutSection relative h-screen w-full bg-[#181717] overflow-hidden flex items-center justify-center p-0'>
            {/* Background Content (Revealed) */}
            <div ref={imageContainerRef} className='absolute inset-0 w-full h-full z-0 overflow-hidden'>
                <Image
                    src="https://delicate-shortbread-43bb46.netlify.app/Images/background4.webp"
                    alt="Capsule Sanctuary"
                    height={1000}
                    width={1000}
                    className="object-cover h-full w-full brightness-75 " // Initial scale for a subtle zoom-out effect
                />
                <div className='absolute inset-0 bg-black/30' /> {/* Subtle overlay for text readability */}

                <div className='absolute inset-0 flex flex-col items-center justify-center text-center px-6'>
                    <div ref={descRef} className='max-w-[800px]'>
                        <h3 className='text-white  font-light leading-snug mb-8'>
                            A new perspective on living. <br />
                            <span className='italic font-medium'>Wild nature meets modern refuge.</span>
                        </h3>
                        <p className='text-white/80 text-[clamp(1.2rem,1.5vw,1.8rem)] max-w-[600px] mx-auto leading-relaxed'>
                            We designed Capsules® to be more than architecture. They are portals to silence,
                            inspiration, and a deeper connection to the Mojave desert.
                        </p>
                    </div>
                </div>
            </div>

            {/* Foreground Typography (Splits Apart) */}
            <div className='relative z-10 w-full flex justify-center items-center pointer-events-none'>
                <div className='flex gap-10 md:gap-20 text-white font-bold text-[clamp(5rem,15vw,18rem)] leading-none tracking-tighter'>
                    <div ref={leftTextRef}>WILD</div>
                    <div ref={rightTextRef}>CALM</div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection