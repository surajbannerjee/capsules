"use client"
import React from 'react'

const OutroSection = () => {
    return (
        <section className='outroSection h-screen w-full bg-[#181717] flex items-center justify-center text-center px-10'>
            <h1 className='text-white text-[clamp(2.5rem,6vw,10rem)] font-medium tracking-tighter leading-[1.1] max-w-[1200px]'>
                Timeless design begins <br />
                <span className='italic font-light opacity-50'>with a conversation.</span>
            </h1>
        </section>
    )
}

export default OutroSection
