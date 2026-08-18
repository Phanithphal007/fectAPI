import { Ring, TailChase } from 'ldrs/react'
import React, { useEffect, useState } from 'react'
import { FaStar } from 'react-icons/fa'
import 'ldrs/react/Ring.css'
import 'ldrs/react/TailChase.css'

const UseEfect = () => {
  const [value, setValue] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
      fetch("https://fakestoreapi.com/products")
        .then(respone => respone.json())
        .then(data => {
          setValue(data)

        })

    }, 5000)


  }, [])

  return (
    <div>
      <div className="absolute inset-0 h-screen flex flex-col justify-center items-center  z-50">
  {loading && (
    <>
      <TailChase
        size="60"
        speed="1.75"
        color="black"
      />

      <p className="mt-4 khmer-font text-gray-600 text-2xl animate-pulse">
       ចាំតិចទៅប្រូ
      </p>
    </>
  )}
</div>
      {console.log(value)}
      <div className="control-product flex flex-wrap gap-[5px]">
        {value.map((item, index) => (
          <div key={index} className="product rounded-[10px] w-[300px] relative mt-6 shadow hover:shadow-2xl duration-200 h-[400px]">
            <div className="image px-6 w-[100%] h-[75%] ">
              <img className='w-[100%] h-[100%] rounded-t-[10px]' src={item.image} alt="" />
            </div>
            <div className="des p-2">
              <div className="rate flex items-center justify-between">
                <span className='text-gray-400'>{item.category}</span>
                <div className='flex gap-1 items-center'>
                  <FaStar className='text-amber-700' />
                  <span>{item.rating.rate}</span>
                </div>
              </div>
              <h3 className='font-extralight h-[30px] overflow-hidden text-[20px]'>{item.title}</h3>
              <div className="price flex text-[22px]  gap-1">
                <h3 className='font-medium text-amber-600'>${item.price}</h3>
                <del className='text-gray-400 font-extralight'>$20.56</del>
              </div>
            </div>
            <div className="discount w-[50px] h-[25px] absolute bg-green-600 top-[10px] left-[10px] flex justify-center items-center text-white rounded-[5px] shadow-2xl">
              <span className='text-[13px]'>34%off</span>
            </div>
          </div>

        ))}
      </div>


    </div>
  )
}

export default UseEfect
