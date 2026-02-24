"use client";
import { useState, useRef } from "react";
import gsap from "gsap";
import IntroLoader from "@/components/IntroLoader";
import Banner from "@/PageComponets/HomePage/HeroSection/Banner";

export default function Home() {
  const [done, setDone] = useState(false);
  const capsuleBgRef = useRef(null);

  const handleFillComplete = () => {
  gsap.fromTo(
    capsuleBgRef.current,
    {
      clipPath: "inset(33% round 800px)",
    },
    {
      clipPath: "inset(0% round 0px)",
      duration: 1.5,
      ease: "expo.inOut",
    }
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
  className="Capsulebg overflow-hidden " 
  style={{
    // clipPath: "inset(33% round 800px)",
    willChange: "clip-path",
  }}
>
    <Banner/>
   
</div>
 <div className="h-[100dvh] w-full bg-white"></div>

    </>
  );
}