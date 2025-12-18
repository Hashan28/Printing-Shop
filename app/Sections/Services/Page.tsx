'use client'

import Image from 'next/image';
import service1 from '@/public/Services-1.png';
import service2 from '@/public/Services-2.png';
import service3 from '@/public/Services-3.png';
import service4 from '@/public/Services-4.png';
import service5 from '@/public/Services-5.png';
import service6 from '@/public/Services-6.png';
import Link from 'next/link';

const ServicesData = [
    {
        id: "1",
        title: "Rapid & Precise Prototyping",
        desc: "Cras dictum diam tortor el imper magna imperdiet a sodales.",
        image: service1,
    },
    {
        id: "2",
        title: "Additive Manufacturing",
        desc: "Cras dictum diam tortor el imper magna imperdiet a sodales.",
        image: service2,
    },
    {
        id: "3",
        title: "Custom Product Design",
        desc: "Cras dictum diam tortor el imper magna imperdiet a sodales.",
        image: service3,
    },
    {
        id: "4",
        title: "3D Modeling & CAD Services",
        desc: "Cras dictum diam tortor el imper magna imperdiet a sodales.",
        image: service4,
    },
    {
        id: "5",
        title: "Small-Batch Production",
        desc: "Cras dictum diam tortor el imper magna imperdiet a sodales.",
        image: service5,
    },
    {
        id: "6",
        title: "Material Consultation Evaluating",
        desc: "Cras dictum diam tortor el imper magna imperdiet a sodales.",
        image: service6,
    },
];

export default function Services() {
    return (
        <>
            <div className='px-[8%] section-bg section-bg lg:px-[12%] py-20 id="services'>
                <div className='w-full flex flex-col-reverse lg:flex-row justify-between items-center gap-5'>
                    <div className='w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8 '>
                        {
                            ServicesData.slice(0, 2).map((item, index) => (
                                <div key={index}
                                    className='flex flex-col gap-5 p-6 cursor-pointer rounded-2xl
                                border border-white hover:border-(--primary) hover:bg-(--body-color)
                                transition-all duration-300'>
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        className='object-cover w-15 h-15' />
                                    <div>
                                        <h3 className='text-white Syne mb-3 text-2xl font-bold'>{item.title}</h3>
                                        <p className='text-gray-300 Inter'>{item.desc}</p>
                                        <button className='text-xl mt-4 text-(--primary) hover:text-white transition-all
                                            duration-300 cursor-pointer'>
                                            Read More <i className='ri-arrow-right-double-line'></i>
                                        </button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                    <div className='w-full lg:w-1/2'>
                        <div className='title'>
                            <h3 className='Inter font-semibold uppercase tracking-wide text-(--secondary)'>Our Services</h3>
                            <h1 className='Syne font-bold my-4 text-4xl md:text-5xl text-white'>3D Printing Soluations for Your Business </h1>
                            <p className='text-gray-400 Inter'>  Lorem ipsum dolor sit amet, consec tetur adipiscing elit. Nullam non lacus in dolor ed.
                                Donec est velit, condimentum vitae tempus eget, pretium et massa. Integero velit dui,
                                lacinia non turpis at, lobortis tincidunt.
                                Donec pharetra odio a nibh sagittis, eton elementum orci finibus. In pretium dui id
                                turpis male suadan tempor quis velo se orci.
                                Donec nisi erat, aliquet et male suada magna sed amatug.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8'>
                    {
                        ServicesData.slice(2, ServicesData.length).map((item, index) => (
                            <div key={index} className='flex flex-col p-6 gap-5 cursor-pointer rounded-2xl border border-white hover:border-(--primary)
                                hover:bg-(--body-color) transition-all duration-300 '>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    className='object-cover w-15 h-15' />

                                <div>
                                    <h3 className='text-white Syne mb-3 text-2xl font-bold'>{item.title}</h3>
                                    <p className='text-gray-300 Inter'>{item.desc}</p>

                                    <button className='text-xl mt-4 text-(--primary) hover:text-white 
                                    transition-all
                                            duration-300 cursor-pointer'>
                                        Read More <i className='ri-arrow-right-double-line'></i>
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}
