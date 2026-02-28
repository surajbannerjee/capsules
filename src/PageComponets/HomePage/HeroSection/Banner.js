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
      <div className='h-full w-full lg:rounded-[5rem] md:rounded-[3rem] rounded-[2rem] lg:px-10 md:px-7 px-2 pb-7 flex justify-center items-end relative overflow-hidden after:content-[""] after:absolute after:inset-0 after:bg-linear-to-t after:from-black/50 after:to-transparent after:z-0'>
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
            loading="eager"
            className='absolute inset-0 object-cover'
          />
        </div>
        <div className='relative z-10 flex md:flex-row flex-col justify-between items-center gap-5 w-full'>
          <div className='max-w-[35rem] w-full'>
            <h4 className='text-white font-bold'>Closer to <br className='md:block hidden' />
              Nature—Closer
              to Yourself</h4>
          </div>
          <div className='max-w-[25rem] w-full'>
            <p className='text-white font-medium'>Spend unforgettable and remarkable time
              in the Californian desert with—Capsules.</p>
          </div>

        </div>
      </div>
    </div>
  )
})

export default Banner