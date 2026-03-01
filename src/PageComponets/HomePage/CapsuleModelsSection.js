"use client"
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger);

const CapsuleModelsSection = () => {
    const sectionRef = useRef(null);
    const sliderRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const mm = gsap.matchMedia();

            mm.add({
                isDesktop: "(min-width: 769px)",
                isMobile: "(max-width: 768px)"
            }, (context) => {
                let { isDesktop, isMobile } = context.conditions;

                // Set proper initial states
                gsap.set(".stage-container-2, .stage-container-3", {
                    y: isMobile ? "100vh" : "110vh",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    padding: isMobile ? "1rem" : "2rem",
                    zIndex: 30
                });

                gsap.set(".stage-container-3", { zIndex: 40 });

                gsap.set(".background-one img, .background-two img, .background-three img", {
                    scale: 1.05,
                    objectFit: "cover"
                });

                // Initial state for background-one
                gsap.set(".background-one", {
                    width: isMobile ? "min(320px, 85vw)" : "500px",
                    height: isMobile ? "200px" : "300px",
                    left: "50%",
                    top: "50%",
                    xPercent: -50,
                    yPercent: -50,
                    borderRadius: isMobile ? "1.5rem" : "2rem",
                    position: "absolute",
                    zIndex: 20,
                    overflow: "hidden"
                });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "+=500%",
                        scrub: 1.7,
                        pin: true,
                        anticipatePin: 1,
                    }
                });

                // 1. Slider Movement
                tl.to(sliderRef.current, {
                    xPercent: -50,
                    duration: 2,
                    ease: "none"
                }, 0);

                // 2. Expand First Capsule
                tl.to(".background-one", {
                    width: isMobile ? "calc(100% - 1.5rem)" : "calc(100% - 2rem)",
                    height: isMobile ? "calc(100% - 3rem)" : "calc(100% - 2rem)",
                    duration: 1.5,
                    borderRadius: isMobile ? "2rem" : "3rem",
                    ease: "power2.inOut"
                }, 0.5)
                    .to(".background-one img", {
                        scale: 1,
                        duration: 1.5,
                        ease: "power2.out"
                    }, 0.5)
                    .to(".slider-box h3", {
                        opacity: 0,
                        y: -100,
                        scale: 0.8,
                        duration: 0.8,
                        stagger: 0.05
                    }, 0.7)
                    .from(".background-one .text-reveal", {
                        opacity: 0,
                        y: 60,
                        stagger: 0.1,
                        duration: 1,
                        ease: "power3.out"
                    }, "-=0.3");

                // 3. Stage 2 - Slide Up
                tl.to(".stage-container-2", {
                    y: 0,
                    duration: 2,
                    ease: "power3.inOut"
                })
                    .to(".background-one", {
                        scale: 0.8,
                        opacity: 0,
                        duration: 1.5
                    }, "<")
                    .to(".background-two img", {
                        scale: 1,
                        duration: 2
                    }, "<")
                    .from(".stage-container-2 .text-reveal", {
                        opacity: 0,
                        y: 60,
                        stagger: 0.1,
                        duration: 1
                    }, "-=0.8");

                // 4. Stage 3 - Slide Up
                tl.to(".stage-container-3", {
                    y: 0,
                    duration: 2,
                    ease: "power3.inOut"
                })
                    .to(".stage-container-2", {
                        scale: 0.8,
                        opacity: 0,
                        duration: 1.5
                    }, "<")
                    .to(".background-three img", {
                        scale: 1,
                        duration: 2
                    }, "<")
                    .from(".stage-container-3 .text-reveal", {
                        opacity: 0,
                        y: 60,
                        stagger: 0.1,
                        duration: 1
                    }, "-=0.8");
            });


        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const sliderWords = ["Capsules®", "Classic®", "Terrace®", "Desert®", "Capsules®", "Luxury®", "Modular®"];

    return (
        <section ref={sectionRef} className='capsuleModelsSection relative h-screen w-full bg-[#181717] overflow-hidden flex items-center justify-center p-0 mb-[10vh] md:mb-0'>

            {/* Interactive Slider */}
            <div className="slider absolute top-1/2 left-0 -translate-y-1/2 w-max z-10 pointer-events-none">
                <div ref={sliderRef} className="slider-box flex whitespace-nowrap gap-20 px-[25vw]">
                    {sliderWords.map((word, i) => (
                        <h3
                            key={i}
                            className="text-[#f1ece4] text-[clamp(4rem,15vw,18rem)] font-bold tracking-tighter uppercase leading-none"
                        >
                            {word}
                        </h3>
                    ))}
                </div>
            </div>

            {/* Stage Container */}
            <div className="relative w-full h-full flex items-center justify-center">

                {/* Stage 1 */}
                <div className="background-one shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                    <Image
                        src="https://delicate-shortbread-43bb46.netlify.app/Images/background2.webp"
                        alt="Classic Capsule"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute top-10 left-10 md:top-20 md:left-20 right-20 flex justify-between items-start text-white">
                        <h4 className="text-reveal text-[clamp(1.5rem,3vw,3.5rem)] font-medium">ClassicCapsule®</h4>
                        <span className="text-reveal opacity-50 text-sm tracking-widest">(01)</span>
                    </div>
                    <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 max-w-[500px] text-white">
                        <p className="text-reveal text-[clamp(1.1rem,1.8vw,1.6rem)] font-light leading-relaxed">
                            A refined retreat tailored for the minimalist seeking harmony with nature.
                        </p>
                    </div>
                </div>

                {/* Stage 2 */}
                <div className="stage-container-2">
                    <div className="background-two relative w-full h-full overflow-hidden rounded-[4rem]">
                        <Image
                            src="https://delicate-shortbread-43bb46.netlify.app/Images/background3.webp"
                            alt="Terrace Capsule"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="absolute top-10 left-10 md:top-20 md:left-20 right-20 flex justify-between items-start text-white">
                            <h4 className="text-reveal text-[clamp(1.5rem,3vw,3.5rem)] font-medium">TerraceCapsule®</h4>
                            <span className="text-reveal opacity-50 text-sm tracking-widest">(02)</span>
                        </div>
                        <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 max-w-[500px] text-white">
                            <p className="text-reveal text-[clamp(1.1rem,1.8vw,1.6rem)] font-light leading-relaxed">
                                Expanded views with a private terrace designed for the golden hour.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stage 3 */}
                <div className="stage-container-3">
                    <div className="background-three relative w-full h-full overflow-hidden rounded-[4rem]">
                        <Image
                            src="https://delicate-shortbread-43bb46.netlify.app/Images/background4.webp"
                            alt="Desert Capsule"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="absolute top-10 left-10 md:top-20 md:left-20 right-20 flex justify-between items-start text-white">
                            <h4 className="text-reveal text-[clamp(1.5rem,3vw,3.5rem)] font-medium">DesertCapsule®</h4>
                            <span className="text-reveal opacity-50 text-sm tracking-widest">(03)</span>
                        </div>
                        <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 max-w-[500px] text-white">
                            <p className="text-reveal text-[clamp(1.1rem,1.8vw,1.6rem)] font-light leading-relaxed">
                                The ultimate off-grid experience, blending silence with modern survival.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

        </section>
    )
}

export default CapsuleModelsSection
