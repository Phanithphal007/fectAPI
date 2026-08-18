import React from 'react'

const Condition = () => {
    const isTrue=false;
    return (
        <div>
            <div 
             className={`contaner ${isTrue?"bg-green-500":"bg-red-600"}  w-[200px] h-[300px]`} >  
            
            </div>
        </div>
    )
}

export default Condition
