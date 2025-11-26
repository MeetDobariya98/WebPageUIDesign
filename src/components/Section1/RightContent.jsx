import React from 'react'
import RightCard from './RightCard'



const RightContent = (props) => {
    return (
        <div className='h-full p-4 w-3/4 bg--300 mb-10 flex flex-nowrap gap-5 overflow-auto '>
            {props.users.map(function (elem, idx) {
                return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} />
            })}
        </div>
    )
}

export default RightContent
