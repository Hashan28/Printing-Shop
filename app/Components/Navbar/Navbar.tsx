"use client";
import { useState, useEffect } from "react";

const Navbar = () => {
    const menuItems = [
        "Features",
        "About",
        "Services",
        "Banner",
        "Projects",
        "Testimonials",
        "WhyChooseUs",
        "Blog"
    ]

    const [activeMenuitem,setActiveItem]=useState<string | null>(null)
    const [menuOpen,setMenuOpen]=useState(false);

    const handleLogoClick=()=>{
        setActiveItem(null);
        window.scrollTo({top:0,behavior:"smooth"});
    }

    return (
        <nav className="fixed left-0 top-0 w-full z-50 bg-(--body-color) transition-all duration-500">
            <div className="flex justify-between item-center px-[8%] lg:px-[12%] py-4">
                <div className="flex flex-col leading-tight">
                    <button onClick={handleLogoClick} className="text-5xl StoryScript text-white drop-shadow-md pointer-cursor">
                        <span className="text-cyan-400">Print</span>Hub
                        <span className="text-cyan-400">3D</span>
                    </button>
                </div>

                {/* destop menu  */}
                <ul className="hidden lg:flex text-lg items-center gap-5 cursor-pointer text-white Sync">
                    {menuItems.map((item,index)=>(
                        <li key={index}>
                            <button className={`relative nav-menu transition-all duration-300 cursor-pointer ${
                                activeMenuitem=== item ? "active-nav text-cyan-400" : "text-white"
                            }`}>{item}</button>
                        </li>
                    ))}
                </ul>

                {/* social media icons  */}
                <div className="flex items-center gap-3">
                    <a href="#" className="border border-(--primary) hover:bg-(--primary)
                    w-10 h-10 flex items-center justify-center text-white p-2 rounded-full transition-all
                    duration-300 hover:-translate-y-1">
                        <i className="bi bi-facebook"></i>
                    </a>

                     <a href="#" className="border border-(--primary) hover:bg-(--primary)
                    w-10 h-10 flex items-center justify-center text-white p-2 rounded-full transition-all
                    duration-300 hover:-translate-y-1">
                        <i className="bi bi-twitter-x"></i>
                    </a>

                      <a href="#" className="border border-(--primary) hover:bg-(--primary)
                    w-10 h-10 flex items-center justify-center text-white p-2 rounded-full transition-all
                    duration-300 hover:-translate-y-1">
                        <i className="bi bi-instagram"></i>
                    </a>

                     <a href="#" className="border border-(--primary) hover:bg-(--primary)
                    w-10 h-10 flex items-center justify-center text-white p-2 rounded-full transition-all
                    duration-300 hover:-translate-y-1">
                        <i className="bi bi-youtube"></i>
                    </a>
                </div>

                <button className="text-white text-3xl lg:hidden focus:outline-none transition-transform 
                duration-300 hover:scale-110 ">
                    <i className={`bg${menuOpen ? "bi-x" : "bi-list"}`}></i>
                </button>
            </div>
        </nav>
    )
}

export default Navbar