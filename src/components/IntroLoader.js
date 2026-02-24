"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function IntroLoader({ onFinish, onFillComplete }) {
  const loaderRef = useRef(null);
  const capsuleRef = useRef(null);
  const fillRef = useRef(null);
  const textRef = useRef(null);
  const lettersRef = useRef([]);

  useEffect(() => {
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" }, // global smooth ease
    onComplete: () => {
      if (onFinish) onFinish();
    },
  });

  // 1️⃣ Letters slide in
  tl.fromTo(
    lettersRef.current,
    { x: 120, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.06,
      ease: "power4.out",
    }
  );

  // 2️⃣ Fill animation (Left → Right)
  tl.fromTo(
    fillRef.current,
    { width: "0%" },
    {
      width: "100%",
      duration: 1.1,
      ease: "power2.inOut",
    },
    "+=0.6"
  );

  // 3️⃣ Scale explosion smoother
  tl.to(fillRef.current, {
    scale: 8,
    duration: 0.6,
    ease: "expo.inOut",
    onStart: () => {
      if (onFillComplete) onFillComplete();
    },
  });

  // 4️⃣ Fade loader smoothly
  tl.to(loaderRef.current, {
    opacity: 0,
    duration: 0.4,
    ease: "power2.out",
  }, "-=0.2");

}, [onFinish]);

  const text = "Capsules";

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-[var(--background)] flex items-center justify-center z-[9999]"
    >
      <div
        ref={capsuleRef}
        className="relative w-[30rem] md:w-[40rem] h-[10rem] md:h-[15rem] rounded-full bg-[var(--card-bg)] overflow-hidden flex items-center justify-center p-8"
      >
        {/* White fill */}
        <div
          ref={fillRef}
          className="absolute left-0 top-0 h-full w-0 bg-[var(--foreground)]"
        />

        {/* Text */}
        <span
          ref={textRef}
          className="relative text-[4rem] md:text-[6rem] font-medium text-[white] blend-text flex overflow-hidden"
        >
          {text.split("").map((char, index) => (
            <span
              key={index}
              ref={(el) => (lettersRef.current[index] = el)}
              className="inline-block"
            >
              {char}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
