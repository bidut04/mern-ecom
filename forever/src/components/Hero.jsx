import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
    return (
        <div className=' flex flex-col sm:flex-row border border-gray-400'>
            <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
                <div className='text[#414141]'>
                    <div className='flex item-center gap-2'>
                        <p className='w-5 md:w-11 h-[10px] bg-[#414141]'></p>
                        <p className='font-medium text-sm md:text-base'>OUR BEST SELERS</p>
                    </div>
                    <h1 className='text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Letest Arrival</h1>
                    <div className='flex item-center gap-2'>
                    <p className='font-semibold text-sm md:text-base '>SHOP NOW</p>
                    <p className='w-5 md:w-11 h-[10px] bg-[#414141]'></p>
                    </div>
                </div>
                
            </div>
            <img src={assets.hero_img} className='w-full sm:w-1/2' />
        </div>
    )
}

export default Hero
