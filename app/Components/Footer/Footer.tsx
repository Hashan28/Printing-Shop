'use client'
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

export default function Footer() {

    const [activeItem, setActiveItem] = useState<string | null>(null);
    const hadnleLogoClick = () => {
        setActiveItem(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const scrollToSection = (id: any) => {
        const section = document.getElementById(id.toLowerCase());
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    }

    return (
        <>
            <div className='px-[8%] lg:x[12%] pt-15'>
                <div className='p-5 rounded-2xl section-bg footer-bg border border-gray-400 overflow-hidden mb-4'>
                    <div className='p-0 md:p-8 flex flex-col lg:flex-row gap-5'>
                        <div className='w-full lg:w-1/2'>
                            <button onClick={hadnleLogoClick}
                                className='text-5xl StoryScript text-white drop-shadow-md cursor-pointer'>
                                <span className='text-cyan-400'>Print</span>Hub
                                <span className='text-cyan-400'>3D</span>
                            </button>

                            <p className='text-gray-400 mt-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non, at?</p>
                            <div className='flex items-center gap-3 mt-8'>
                                <a href="#" className='border border-(--primary)
                    hover:bg-(--primary) w-10 h-10 flex items-center justify-center text-white
                    p-2 rounded-full transition-all duration-300 hover:-translate-y-1
                    '>
                                    <i className='bi bi-facebook'></i>
                                </a>
                                <a href="#" className='border border-(--primary)
                    hover:bg-(--primary) w-10 h-10 flex items-center justify-center text-white
                    p-2 rounded-full transition-all duration-300 hover:-translate-y-1
                    '>
                                    <i className='bi bi-twitter'></i>
                                </a>
                                <a href="#" className='border border-(--primary)
                    hover:bg-(--primary) w-10 h-10 flex items-center justify-center text-white
                    p-2 rounded-full transition-all duration-300 hover:-translate-y-1
                    '>
                                    <i className='bi bi-instagram'></i>
                                </a>
                                <a href="#" className='border border-(--primary)
                    hover:bg-(--primary) w-10 h-10 flex items-center justify-center text-white
                    p-2 rounded-full transition-all duration-300 hover:-translate-y-1
                    '>
                                    <i className='bi bi-youtube'></i>
                                </a>
                            </div>

                        </div>

                        <div className='w-full lg:w-1/1'>
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                                <div>
                                    <h2 className='Syen text-2xl font-bold mb-5'>Quick Links</h2>
                                    <div className='flex flex-col items-start gap-2'>
                                        <button onClick={() => scrollToSection("About")} className='footer-link text-lg text-gray-400 cursor-pointer
                                         hover:text-white transition-all hover:translate-x-1 duration-300'>
                                            <i className='ri-arrow-right-double-line text-(--secondary)'>About Us</i>
                                        </button>
                                        <button onClick={() => scrollToSection("Feature")} className='footer-link text-lg text-gray-400 cursor-pointer
                                         hover:text-white transition-all hover:translate-x-1 duration-300'>
                                            <i className='ri-arrow-right-double-line text-(--secondary)'>Feature</i>
                                        </button>
                                        <button onClick={() => scrollToSection("Services")} className='footer-link text-lg text-gray-400 cursor-pointer
                                         hover:text-white transition-all hover:translate-x-1 duration-300'>
                                            <i className='ri-arrow-right-double-line text-(--secondary)'>Services</i>
                                        </button>
                                        <button onClick={() => scrollToSection("Testimonials")} className='footer-link text-lg text-gray-400 cursor-pointer
                                         hover:text-white transition-all hover:translate-x-1 duration-300'>
                                            <i className='ri-arrow-right-double-line text-(--secondary)'>Testimonials</i>
                                        </button>
                                        <button onClick={() => scrollToSection("WhyChooseUs")} className='footer-link text-lg text-gray-400 cursor-pointer
                                         hover:text-white transition-all hover:translate-x-1 duration-300'>
                                            <i className='ri-arrow-right-double-line text-(--secondary)'>Why Choose Us</i>
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <h2 className='Syne text-2xl font-bold mb-5'>Others</h2>
                                    <div className='flex flex-col gap-2'>
                                        <Link href="#" className='footer-link text-lg text-gray-400 hover:text-white 
                                        transition-all hover:translate-x-1 duration-300'>
                                        <i className='ri-arrow-right-double-line text-(--secondary)'></i>
                                        Rapid & Precise Prototyping
                                        </Link>
                                        <Link href="#" className='footer-link text-lg text-gray-400 hover:text-white 
                                        transition-all hover:translate-x-1 duration-300'>
                                        <i className='ri-arrow-right-double-line text-(--secondary)'></i>
                                        Additive Manufacturing
                                        </Link>
                                        <Link href="#" className='footer-link text-lg text-gray-400 hover:text-white 
                                        transition-all hover:translate-x-1 duration-300'>
                                        <i className='ri-arrow-right-double-line text-(--secondary)'></i>
                                        Custom Product Design
                                        </Link>
                                    </div>
                                </div>

                                <div>
                                    <h2 className='Syne text-2xl font-bold mb-5'>Information</h2>
                                    <div className='flex flex-col gap-2'>
                                        <div className='flex items-center gap-2'><i className='bi bi-phone-vibrate text-(--secondary) text-2xl'></i>91+ 123 456 789</div>
                                        <div className='flex items-center gap-2'><i className='bi bi-envelope-paper text-(--secondary) text-xl'></i> Example@site.com</div>
                                        <div className='flex items-center gap-2'><i className='bi bi-globe text-(--secondary) text-2xl'></i> www.printhub.com</div>
                                        <div className='flex items-center gap-2'><i className='bi bi-geo-alt text-(--secondary) text-2xl'></i>742 Evergreen, Springfeild, USA</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='mt-20 p-5 border-t border-gray-500'>
                    <div className='flex justify-center items-center gap-5'>
                        <p className='text-xl text-gray-400'>@ copyright 2025. All Rights Reserved
                        <Link href="https://unicode.com" className='text-(--primary) Syne font-bold hover:underline'> unicode</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}
