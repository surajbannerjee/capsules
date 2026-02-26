"use client"
import { BACKGROUND1, CAPSULE, SMOKE } from '@/constants/images'
import Image from 'next/image'
import React, { forwardRef, useEffect } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Banner = forwardRef(({ imageRef }, ref) => {
  useEffect(() => {
    // Zoom effect on scroll tied to the full page progress
    if (imageRef.current) {
      const zoomAnim = gsap.to(imageRef.current, {
        scale: 1.08, // Targeted zoom level
        ease: "power2.out",
        overwrite: "auto",
        // duration: 5,
        scrollTrigger: {
          trigger: ".banner-section",
          start: "10% 10%", // Start at the absolute top of the page
          end: "100% 10%", // End at the absolute bottom
          scrub: 5,

          invalidateOnRefresh: true,
        }
      });

      // Refresh ScrollTrigger when intro is complete to ensure correct positions
      const handleIntroDone = () => {
        ScrollTrigger.refresh();
      };
      window.addEventListener("intro-complete", handleIntroDone);

      return () => {
        zoomAnim.kill();
        window.removeEventListener("intro-complete", handleIntroDone);
      };
    }
  }, [imageRef]);

  return (
    <div className='banner-section h-[100dvh] w-full p-3'>
      <div className='h-full w-full lg:rounded-[5rem] md:rounded-[3rem] rounded-[2rem] flex justify-center items-center relative overflow-hidden'>
        {/* Container for media that will zoom */}
        <div ref={imageRef} className="absolute inset-0 w-full h-full">
          <video
            src="https://delicate-shortbread-43bb46.netlify.app/videos/smoke_final.mp4"
            autoPlay
            loop
            muted
            playsInline
            className='absolute inset-0 w-full h-full object-cover z-[1] mix-blend-hard-light opacity-80'
          />
          <Image
            src="https://delicate-shortbread-43bb46.netlify.app/Images/background1.webp"
            alt="banner"
            fill
            priority
            className='absolute inset-0 object-cover'
          />
        </div>
        <h1 className='relative z-10 text-white'>My Banner</h1>
      </div>
    </div>
  )
})

export default Banner