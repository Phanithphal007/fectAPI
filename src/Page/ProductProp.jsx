import React from 'react'

const ProductProp = ({image,title,des,price}) => {
  return (
    <div>
        <div className="product w-[300px] h-[430px] hover:shadow-2xl duration-300 rounded-[10px] shadow">
             <div className="image w-[100%] h-[70%]">
                 <img className='w-[100%] h-[100%] rounded-[10px]' src={image} alt="" />
             </div>
             <div className="dis p-2 ">
                 <p  className='text-[13px] text-gray-400'>{title}</p>
                 <p className=' font-extralight'>{des}</p>
                 <h3 className='font-extralight text-xl'>{price}</h3>
                 <button className='w-[100%] h-[40px] bg-green-600 rounded-[5px] text-white shadow'>Add Card</button>
             </div>
        </div>
    </div>
  )
}

export default ProductProp
