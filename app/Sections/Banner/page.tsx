import React from 'react'

export default function Banner() {
  return (
    <>
        <div className="px-[8%] lg:px-[12%] section-bg py-20" id="banner">
            <div className='w-full flex flex-col justify-center items-center
            text-center border border-(--primary) rounded-2xl p-10'>
                <div className='title'>
                    <h1 className='Syne font-bold my-4 text-4xl md:text-6xl w-full text-white lg:block hidden'>Bring Your Design to Life with <br/> EXPERT 3D Printing!</h1>
                    <p className='text-gray-400 Inter'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ullam dignissimos nam blanditiis iure? Sint culpa consequatur quidem sapiente rerum ullam placeat, autem cum porro incidunt qui ab temporibus aut vero.</p>
                    <button className='btn mt-5 px-8 py-2 border border-(--primary) bg-(--primary) rounded-xl text-xl hover:bg-transparent cursor-pointer'>
                        Contact Us Now!
                    </button>
                </div>
            </div>
        </div>
    </>
  )
}
