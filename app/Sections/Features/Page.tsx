import React from 'react'
import Feature1 from '@/public/Feature-1.png'
import Feature2 from '@/public/Feature-2.png'
import Feature3 from '@/public/Feature-3.png'
import Image from 'next/image'

export default function Feature() {

    const features = [
        {
            img: Feature1,
            title: "Accurate Prototyping",
            desc: "Cras dictum diam tortor el impero magna imperdiet a sodales."
        },
        {
            img: Feature2,
            title: "Custom Manufacturing",
            desc: "Cras dictum diam tortor el impero magna imperdiet a sodales."
        }
        ,
        {
            img: Feature3,
            title: "Complex Geomectrics",
            desc: "Cras dictum diam tortor el impero magna imperdiet a sodales."
        }
    ]

    return (
        <div className='px-[8%] lg:px-[12%] pb-20' id='feature'>
            <div className='grid grid-cols-1 mg:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    features.map((item,index)=>(
                        <div key={index} className='features-card flex flex-col md:flex-row gap-5 p-6 cursor-pointer
                        rounded-2xl border border-white hover:border-(--secondary) hover:translate-y-1
                        transition-all duration-300'>
                            <Image 
                            src={item.img}
                            alt={item.title}
                            className='object-cover w-15 h-15'
                            />
                            <div className='feature-content'>
                                <h3 className='text-white Syne mb-3 text-3xl font-bold'>{item.title}</h3>
                                <p className='text-gray-300 Inter'>{item.desc}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
