"use client"
import AboutImg from '@/public/About-Us-Image-1.jpg';
import Image from 'next/image';
import { useState } from 'react';
import CountUp from 'react-countup';

const faqData = [
    {
        question: "Our Vision",
        answer: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem, tempore a! Voluptatem consequuntur fugiat maiores! Maxime iusto modi in ab explicabo deleniti, provident, velit nihil assumenda tempore, consequatur perspiciatis necessitatibus!"
    },
    {
        question: "Our Mission",
        answer: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem, tempore a! Voluptatem consequuntur fugiat maiores! Maxime iusto modi in ab explicabo deleniti, provident, velit nihil assumenda tempore, consequatur perspiciatis necessitatibus!"
    },
]

const stats = [
    { value: 15, suffix: "Th", label: "Years of Excellence" },
    { value: 2500, suffix: "+", label: "Projects Delivered" },
    { value: 50, suffix: "+", label: "Meterials Available" },
    { value: 1250, suffix: "+", label: "Happy Clients" },
]

export default function About() {
    const [openIndex, setopenIndex] = useState(0);
    const toggle=(index:any)=>{
        setopenIndex(openIndex=== index ? null : index)
    }

    return (
        <>
            <div className='px-[8%] lg:px-[12%] py-20' id='about'>
                <div className='about-image'>
                    <Image
                        src={AboutImg}
                        alt='about img'
                        className='rounded-2xl'
                    />
                </div>
                <div className='flex flex-col lg:flex-row gap-5 items-center my-20'>
                    <div className='w-full lg:w-1/2'>
                        <div className='title'>
                            <h3 className='Inter font-semibold uppercase tracking-wide text-(--secondary)'>
                                Who Ae Are
                            </h3>
                            <h1 className='font-bold Syne my-4 text-4xl md:text-5xl text-white'>Shaping the future of Manufacturing</h1>
                            <p className='text-gray-400 Inter'>
                                Aliquam pellen tesque est orci, viverra sodales est congue ut. Praesent vitae turpiso ut feils porta porttitur nec a libero. Mae
                                feugiat nisl, a fringilla ex emget urna finibus, dodales nunc non, pharettra libero.
                            </p>
                            <button className='btn mt-8 px-8 py-2 border border-(--primary) bg-(--primary) 
                            rounded-full text-xl hover:bg-transparent cursor-pointer transition-all duration-300'>
                                More About us
                            </button>
                        </div>
                    </div>

                    <div className='w-full lg:w-1/2'>
                        {
                            faqData.map((item, index) => (
                                <div key={index}
                                    className='overflow-hidden transition-all duration-300 py-2'>
                                    <button
                                        onClick={() => toggle(index)}
                                        className={`w-full flex justify-between items-center px-8 py-2 cursor-pointer border
                                   border-white text-center rounded-full transition-all duration-300 ${openIndex === index
                                                ? "bg-(--primary) text-white border-none"
                                                : ""
                                            }`}>
                                        <span className='text-2xl pt-2 Syne text-white font-bold'>{item.question}</span>
                                        {openIndex === index ? (
                                            <i className='bi bi-chevron-double-down text-white text-xl'></i>
                                        ) : (
                                            <i className='bi bi-chevron-double-up text-white text-xl'></i>
                                        )}
                                    </button>

                                    <div className={`transition-all duration-500 overflow-hidden ${openIndex === index ? 'max-h-[600px] opacity-100' : "max-h-0 opacity-0"}`}>
                                        <p className='Inter text-gray-400 text-sm px-4 mt-4 mb-5'>
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 counter mt-20'>
                    {
                        stats.map((item,index)=>(
                            <div key={index} className='flex flex-col items-center'>
                                <h2 className='text-6xl font-bold text-white Syne tracking-wide mb-3'>
                                    <CountUp
                                    start={0}
                                    end={item.value}
                                    duration={3}
                                    enableScrollSpy
                                    scrollSpyOnce
                                    />
                                    <span className='text-(--prim-color) font-bold ml-1'>
                                        {item.suffix}
                                    </span>
                                </h2>
                                <p className='text-xl font-light Inter text-gray-400'>
                                    {item.label}
                                </p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}
