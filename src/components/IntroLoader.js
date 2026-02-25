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
        stagger: 0.1,
        ease: "power4.out",
      }
    );

    // 2️⃣ Fill animation (Left → Right)
    tl.fromTo(
      fillRef.current,
      { width: "0%", scale: 1 },
      {
        width: "100%",
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
      },
      "+=0.2"
    );

    // 3️⃣ Letters slide out when filled
    tl.to(
      lettersRef.current,
      {
        x: 70,
        opacity: 0,
        duration: 0.2,
        stagger: {
          each: 0.05,
          from: "end",
        },
        ease: "power2.out",
        onComplete: () => {
          if (onFillComplete) onFillComplete();
        }

      },

    );
    tl.to(
      fillRef.current,
      {
        duration: 0.3,
        ease: "power2.out",
        background: "transparent",
      },
    );
    tl.to(
      capsuleRef.current,
      {
        duration: 0,
        scale: 1,
        stagger: 1,
      },
      {
        scale: 5,
        background: "transparent",
        duration: 0.2,
        ease: "power2.out",
      },
    );

    // 4️⃣ Fade loader


    // tl.to(loaderRef.current, {
    //   duration: 0.2,
    //   ease: "power2.out",
    // onComplete: () => {
    //       if (onFillComplete) onFillComplete();
    //     }
    // }, "+=1");

  }, [onFinish]);

  const text = "Capsules";

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-[var(--background)] flex items-center justify-center z-[9999]"
    >
      <div
        ref={capsuleRef}
        className="relative w-[20rem] md:w-[30rem] h-[5rem] md:h-[10rem] rounded-full bg-[var(--card-bg)] overflow-hidden flex items-center justify-center p-8"
      >
        {/* White fill */}
        <div
          ref={fillRef}
          className="absolute left-0 top-0 h-full w-0 bg-[var(--foreground)]"
        />

        {/* Text */}
        <span
          ref={textRef}
          className="relative text-[2rem] md:text-[4rem] font-medium text-[white] blend-text flex overflow-hidden"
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
