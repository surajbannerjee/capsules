import { CAPSULE } from '@/constants/images'
import Image from 'next/image'
import React, { forwardRef } from 'react'

const Banner = forwardRef(({ imageRef }, ref) => {
  return (
    <div className='h-[100dvh] w-full p-3'>
      <div className='h-full w-full bg-white lg:rounded-[5rem] md:rounded-[3rem] rounded-[2rem] flex justify-center items-center relative overflow-hidden'>
        <Image
          ref={imageRef}
          src={CAPSULE}
          alt="banner"
          fill
          priority
          className='absolute inset-0 object-cover'
        />
        <h1 className='relative z-10 text-white'>My Banner</h1>
      </div>
    </div>
  )
})

export default Banner