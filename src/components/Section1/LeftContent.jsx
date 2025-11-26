import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LeftContent = () => {
    return (
        <div className='h-full flex flex-col justify-between w-1/4  mb-10 '>
            <div className='p-7'>
                <h3 className='text-4xl font-bold leading-relaxed'>Prospective <br />
                    <span className='text-gray-500'>Customer</span>  <br />Segmentation <br /> </h3>
                <p className='pt-19  text-base/8'>Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Atque repellat nisi deserunt officiis autem iste assumenda, mollitia aliquam rerum impedit.</p>
            </div>
            <div className='text-5xl'>
                <i className="ri-arrow-right-up-line"></i>
            </div>
        </div>
    )
}

export default LeftContent
