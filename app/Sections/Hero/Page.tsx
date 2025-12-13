import React from 'react'
import HeroImg from '@/public/Hero-Image.png'
import Image from 'next/image'

export default function Hero() {
    return (
        <>
            <div className='Hero section-bg px-[8%] lg:px-[12%]'>
                <div className='w-full flex flex-col lg:flex-row justify-between items-center gap-5'>
                    <div className='w-full lg:w-1/2'>
                        <h4 className='text-(--secondary) Inter uppercase text-x1'>From Concept to Creation</h4>
                        <h1 className='text-7xl lg:text-8xl font-bold Syne my-4'>Precision 3D printing Solution</h1>
                        <div className='flex items-center gap-5 mt-5'>
                            <button className='btn px-8 py-2 border border-(--primary) bg-(--primary) rounded-full text-xl
                         hover:bg-transparent cursor-pointer transition-all duration-300'>
                                Explore More
                            </button>

                            <button className='btn px-8 py-2 border border-(--primary) bg-transparent rounded-full text-xl
                         hover:bg-(--primary) cursor-pointer transition-all duration-300'>
                                <i className='bi bi-play-fill'></i>Vedio Production
                            </button>
                        </div>
                    </div>

                    <div className='w-full lg:w-1/2'>
                        <p className='text-gray-300 Inter text-lg '>Aenean quis volutpat lectus, eget ullam 
                            curper diam. Vivamus auctir ligula odio,
                            ut sollicitudin ante hen sed. Vestibulum 
                            cursus ulvinar mi nec rutrum sed amatug.
                        </p>

                        <div className='hero-image'>
                            <Image 
                            src={HeroImg}
                            alt='Hero image'
                            height={700}
                            width={700}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
