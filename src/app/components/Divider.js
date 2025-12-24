import React from 'react'

const Divider = ({ mt, mb, bg }) => {
  return (
    <div className='divider-section w-full max-w-8xl mx-auto h-full'>
      <div className={`w-full h-px ${bg} ${mt} ${mb}`}></div>
    </div>
  )
}

export default Divider