"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroLoader from "@/components/IntroLoader";
import Banner from "@/PageComponets/HomePage/HeroSection/Banner";
import AboutSection from "@/PageComponets/HomePage/AboutSection";
import DiscoverSection from "@/PageComponets/HomePage/HeroSection/DiscoverSection";
import CapsuleModelsSection from "@/PageComponets/HomePage/CapsuleModelsSection";
import ShowcaseSection from "@/PageComponets/HomePage/ShowcaseSection";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Returns the right initial clip-path based on screen size
function getResponsiveClipPath() {
  if (typeof window === "undefined") return "inset(33% round 800px)"; // Default for SSR
  const w = window.innerWidth;
  if (w < 640) {
    // Mobile — taller inset, smaller radius
    return "inset(42% round 200px)";
  } else if (w < 1024) {
    // Tablet
    return "inset(38% round 400px)";
  } else {
    // Desktop
    return "inset(33% round 800px)";
  }
}

export default function Home() {
  const [done, setDone] = useState(false);
  const capsuleBgRef = useRef(null);
  const imageRef = useRef(null);

  // Lock scroll immediately when page loads — stays locked until banner animation finishes
  useEffect(() => {
    document.documentElement.classList.add("scroll-locked");

    // Set the correct responsive clip-path on mount (client-side only)
    if (capsuleBgRef.current) {
      capsuleBgRef.current.style.clipPath = getResponsiveClipPath();
    }

    return () => {
      document.documentElement.classList.remove("scroll-locked");
    };
  }, []);

  const handleFillComplete = () => {
    const startClip = getResponsiveClipPath();

    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.classList.remove("scroll-locked");
        // Notify header that the intro is done
        window.dispatchEvent(new CustomEvent("intro-complete"));
        // Re-calculate ScrollTrigger positions after layout-shifting intro
        gsap.delayedCall(0.2, () => ScrollTrigger.refresh());
      },
    });

    // Start image at bigger scale
    gsap.set(imageRef.current, {
      scale: 1.1,
      transformOrigin: "center center",
    });

    // ClipPath expand — responsive start value
    tl.fromTo(
      capsuleBgRef.current,
      { clipPath: startClip },
      {
        clipPath: "inset(0% round 0px)",
        duration: 1.2,
        ease: "expo.inOut",
      }
    );

    // Image zoom out (starts at same time)
    tl.to(
      imageRef.current,
      {
        scale: 1,
        duration: 2.5,
        delay: 0.7,
        ease: "power3.out",
      },
      "<"
    );
  };

  return (
    <>
      {!done && (
        <IntroLoader
          onFillComplete={handleFillComplete}
          onFinish={() => setDone(true)}
        />
      )}
      <div
        ref={capsuleBgRef}
        className="Capsulebg overflow-hidden"
        style={{
          clipPath: "inset(33% round 800px)",
          willChange: "clip-path",
        }}
      >
        <Banner imageRef={imageRef} />
      </div>
      <AboutSection />
      <DiscoverSection />
      <CapsuleModelsSection />
      <ShowcaseSection />
    </>
  );
}