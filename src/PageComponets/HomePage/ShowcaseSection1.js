"use client"
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Classic Capsule",
    category: "01 / Architecture",
    image: "/assets/Images/background1.webp",
  },
  {
    id: 2,
    title: "Terrace Living",
    category: "02 / Interior",
    image: "/assets/Images/background2.webp",
  },
  {
    id: 3,
    title: "Desert Oasis",
    category: "03 / Landscape",
    image: "/assets/Images/background3.webp",
  },
  {
    id: 4,
    title: "Urban Retreat",
    category: "04 / Modern",
    image: "/assets/Images/background4.webp",
  },
  {
    id: 5,
    title: "Modular Home",
    category: "05 / Innovation",
    image: "/assets/Images/cap1.webp",
  },
];

const ShowcaseSection1 = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const headingRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const projectCount = projects.length;

      // 1. Entrance Heading Animation
      gsap.from(".reveal-text", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        }
      });

      // 2. Horizontal Scroll Logic
      const horizontalAnim = gsap.to(".project-item", {
        xPercent: -100 * (projectCount - 1),
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          // end: () => `+=${triggerRef.current.offsetWidth * (projectCount - 1)}`,
          end: "+=3000", // Fixed length for better control
          onUpdate: (self) => {
            // Update progress bar
            gsap.set(progressRef.current, { scaleX: self.progress });
          }
        }
      });

      // 3. Parallax effect for "images" moving within cards
      gsap.utils.toArray(".project-img-inner").forEach((img) => {
        gsap.fromTo(img,
          { x: "-10%" },
          {
            x: "10%",
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: horizontalAnim,
              scrub: true,
            }
          }
        );
      });

      // 4. Fade in project info when they enter view
      gsap.utils.toArray(".project-info").forEach((info) => {
        gsap.from(info, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          scrollTrigger: {
            trigger: info,
            containerAnimation: horizontalAnim,
            start: "left 80%",
            toggleActions: "play none none reverse"
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#121011] text-[#f1ece4] relative z-20">
      {/* Heading Section */}
      <div className="h-screen flex flex-col justify-center px-10 md:px-20 border-b border-[#3a3532]/30">
        <div ref={headingRef} className="max-w-6xl">
          <div className="overflow-hidden">
            <span className="reveal-text text-sm uppercase tracking-[0.4em] text-[#c9b8a6] mb-6 block">Our Creative Vision</span>
          </div>
          <div className="overflow-hidden">
            <h2 className="reveal-text text-[clamp(4rem,12vw,14rem)] font-bold leading-[0.85] tracking-tighter uppercase mb-4 italic">
              The <br /> Showcase
            </h2>
          </div>
          <div className="overflow-hidden max-w-2xl mt-8">
            <p className="reveal-text text-lg md:text-xl text-[#a7a29a] font-light leading-relaxed">
              A curated selection of our most innovative architectural capsules, blending form, function, and futuristic living.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Showcase */}
      <div ref={triggerRef} className="relative h-screen bg-[#181717] flex items-center overflow-hidden">
        <div className="flex px-[10vw] items-center">
          {projects.map((project, index) => (
            <div key={project.id} className="project-item flex-shrink-0 w-[85vw] md:w-[70vw] h-[65vh] flex items-center justify-center mr-[5vw] md:mr-[10vw]">
              <div className="relative w-full h-full group overflow-hidden rounded-[2rem] md:rounded-[4rem] shadow-2xl">

                {/* Image Container with Parallax */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="project-img-inner absolute inset-0 w-[120%] h-full left-[-10%]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                  </div>
                </div>

                {/* Overlay / Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700" />

                {/* Project Info */}
                <div className="project-info absolute bottom-10 left-10 md:bottom-20 md:left-20 z-10">
                  <span className="text-[#c9b8a6] text-xs md:text-sm uppercase tracking-[0.3em] mb-3 block font-medium">{project.category}</span>
                  <h3 className="text-white text-[clamp(1.8rem,5vw,4.5rem)] font-bold tracking-tight uppercase leading-none">
                    {project.title}
                  </h3>
                  <div className="mt-6 flex items-center gap-4 group/btn cursor-pointer">
                    <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:border-white transition-all duration-300">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white group-hover/btn:text-black transition-colors rotate-[-45deg]">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                    <span className="text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">View Project</span>
                  </div>
                </div>

                {/* Index Number */}
                <div className="absolute top-10 right-10 md:top-20 md:right-20 z-10 pointer-events-none">
                  <span className="text-white/10 text-9xl font-black italic select-none">0{index + 1}</span>
                </div>

                {/* Blur Glow Effect on Hover */}
                <div className="absolute -inset-20 bg-white/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-1 bg-white/10 rounded-full overflow-hidden z-20">
          <div ref={progressRef} className="h-full bg-[#c9b8a6] w-full origin-left scale-x-0" />
        </div>

        {/* Scroll Indicator Tags */}
        <div className="absolute bottom-10 left-10 md:left-20 z-20 flex items-center gap-10">
          <span className="text-[10px] uppercase tracking-[0.5em] opacity-30">Scroll to explore</span>
        </div>
      </div>

      {/* Outro Transition */}
      <div className="h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <h4 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold tracking-tighter uppercase italic leading-none mb-10 opacity-30">
          Your Future <br /> Is Ready
        </h4>
        <div className="w-px h-32 bg-gradient-to-b from-[#c9b8a6] to-transparent opacity-50" />
      </div>
    </section>
  )
}

export default ShowcaseSection1
