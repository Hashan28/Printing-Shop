'use client'
import React from 'react'
import Image from 'next/image';
import project1 from '@/public/Project-1.jpg'
import project2 from '@/public/Project-2.jpg'
import project3 from '@/public/Project-3.jpg'
import project4 from '@/public/Project-4.jpg'
import project5 from '@/public/Project-5.jpg'

const ProjectData = [
    {
        id: "1",
        title: "Couple Owl",
        desc: "Aliquam pellentesque est orci, viverra sodales est congue ut praesent.",
        image: project1,
    },
    {
        id: "2",
        title: "White Skull",
        desc: "Aliquam pellentesque est orci, viverra sodales est congue ut praesent.",
        image: project2,
    },
    {
        id: "3",
        title: "Teal Vase",
        desc: "Aliquam pellentesque est orci, viverra sodales est congue ut praesent.",
        image: project3,
    },
    {
        id: "4",
        title: "Plastic Toys",
        desc: "Aliquam pellentesque est orci, viverra sodales est congue ut praesent.",
        image: project4,
    },
    {
        id: "5",
        title: "Yellow Pot",
        desc: "Aliquam pellentesque est orci, viverra sodales est congue ut praesent.",
        image: project5,
    },
];


export default function Project() {
    return (
        <>
            <div className='px-[8%] lg:px-[12%] section-bg project-bg py-20' id='projects'>
                <div className='title flex flex-col items-center justify-center text-center mb-10'>
                    <h3 className='Inter font-semibold uppercase tracking-wide text-(--secondary)'>
                        Our Latest Projects
                    </h3>
                    <h1 className='Syne font-bold my-4 text-4xl md:text-5xl text-white'>
                        Innovations in 3D Design
                    </h1>
                    <p className='text-gray-400 Inter lg:w-[75%]'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed neque accusantium inventore laboriosam facilis veritatis quam cupiditate. Sunt distinctio eaque aliquam autem! Rerum eveniet quia necessitatibus quas, at quam facilis?
                    </p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mb-5 z-10'>
                    {
                        ProjectData.slice(0, 3).map((project) => (
                            <div key={project.id}
                                className='rounded-xl overflow-hidden cursor-pointer
                            group border border-gray-500/50 hover:border-(--primary)
                            hover:bg-(--body-color) hover:-translate-y-1 transition-all duration-300'>

                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    className='w-full object-cover brightness-50 hover:brightness-75 transition-all duration-300' />

                                <div className='p-5'>
                                    <h3 className='text-2xl font-semibold Syne mb-2'>{project.title}</h3>
                                    <p className='text-gray-400'>{project.desc}</p>
                                    <button className='btn mt-5 px-8 py-2 border border-(--primary) rounded-xl text-xl hover:bg-(--primary)
                                    cursor-pointer transition-all duation-300'>
                                        Read more
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    {
                        ProjectData.slice(3).map((project) => (
                            <div key={project.id} className='rounded-xl overflow-hidden cursor-pointer
                            group border border-gray-500/50 hover:border-(--primary)/80
                            hover:bg-(--body-color) hover:-tranlate-y-1 transition-all duration-300
                            '>
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    className='w-full object-cover brightness-50 *:hover:brightness-75 transition-all
                                duration-300'/>

                                <div className='p-5'>
                                    <h3 className='text-2xl font-semibold Syne mb-2'>{project.title}</h3>
                                    <p className='text-gray-400'>{project.desc}</p>
                                    <button className='btn mt-5 px-8 py-2 border border-(--primary) rounded-xl text-xl hover:bg-(--primary)
                                    cursor-pointer transition-all duation-300'>
                                        Read more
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
