import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

function Page1Content() {
  return (
    <div className='py-13 flex items-center gap-10 h-[90vh] bg-amber-400 px-8 '>
      <LeftContent/>
      <RightContent/>
    </div>
  )
}

export default Page1Content
