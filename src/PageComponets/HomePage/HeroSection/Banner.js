import { CAPSULE } from '@/constants/images'
import Image from 'next/image'
import React from 'react'


const Banner = () => {
  return (
    <div className='h-[100dvh] w-full p-8'>
        <div className='h-full w-full bg-white rounded-[5rem] flex justify-center items-center relative overflow-hidden' >
          <Image 
            src={CAPSULE} 
            alt="banner" 
            fill 
            priority
            className='h-full w-full absolute inset-0 object-cover' 
          />
          <h1 className='relative z-10 text-white'>My Banner</h1>
        </div>
    </div>
  )
}

export default Banner