import React, { useState } from 'react'

const State = () => {
   const[show,setShow]=useState(true)
  return (
    <div className=' p-14'>  
        {show && <div className="container  w-[300px] h-[300px] bg-amber-700"></div>}
         <button onClick={()=>setShow(!show)}
          className='w-[100px] mt-1 h-[30px] bg-green-700'>Click Show</button>
    </div>
  )
}

export default State
