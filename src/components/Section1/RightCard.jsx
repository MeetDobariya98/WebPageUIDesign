import React from 'react'

const RightCard = (props) => {
    return (
        <div className='h-full w-70 bg-black shrink-0 overflow-hidden relative rounded-2xl'>
            <img className='h-full w-full object-cover opacity-80' src={props.img} alt="" />
            <div className='absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between'>
                <h2 className='bg-white rounded-full h-8 w-8 flex justify-center opacity-70 
                items-center text-1xl font-semibold'>{props.id + 1}</h2>
                <div>
                    <p className='text-lg leading-relaxed text-white mb-3'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                        Quod pariatur, quas debitis odio enim beatae?</p>
                    <div className='flex justify-between'>
                        <button className='bg-purple-600 rounded-full text-white font-medium px-7 py-1'>{props.tag}</button>
                        <button className='bg-purple-600 rounded-full text-white font-bold px-3 py-1'><i class="ri-arrow-right-line"></i></button>
                    </div>
                </div>

            </div>
        </div>

    )
}

export default RightCard
