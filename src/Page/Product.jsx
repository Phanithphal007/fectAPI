import React from "react";
import { CiHeart } from "react-icons/ci";
import { FaRegHeart, FaStar } from "react-icons/fa";
import { IoBagHandleOutline } from "react-icons/io5";
import { MdZoomOutMap } from "react-icons/md";


const Product = () => {
  return (
    <div>
      <div className="w-full flex  justify-center">
        <div className="flex gap-3 text-2xl font-bold">
          <h3 className="text-green-800">Our</h3>
          <h3 className="text-amber-600">Best Seller</h3>
          <h3 className="text-green-800">Product</h3>
        </div>
      </div>
      <div className="product-control w-full p-6 flex justify-center gap-4">
        {/* Product1 */}
        <div className="product  w-[300px] h-[350px] shadow rounded-[10px] relative  duration-300 hover:shadow-2xl">
          <div className="w-[100%] h-[70%]">
             <img  className="rounded-t-[10px] w-[100%] h-[100%]" src="https://i.pinimg.com/1200x/c9/5d/56/c95d5681cdf2b204079c4eedf4a8909e.jpg" alt="" />
          </div>
          <div className=" p-3">
              <div className="flex justify-between ">
                 <span className="text-gray-400">Fresh,</span>
                  <div className="flex items-center gap-1 h-[20px]">
                       <FaStar className="text-yellow-400" />
                       <span>4.5</span>
                  </div>
              </div>
              <h3 className="text-[20px] font-extralight">Fresh, engaging and creative</h3>
              <div className="text-[21px] flex gap-2">
                  <span className=" text-amber-600">$12.90</span>
                  <del className="text-gray-500">$20.88</del>
              </div>
          </div>
          <div className="discount w-[50px] h-[20px] bg-green-900 absolute top-[10px] left-[10px] flex justify-center items-center rounded-[3px]">
               <span className="text-[13px] text-white">50% off</span>
          </div>
          <div className="menu w-[40px] h-[130px]  absolute top-[10px] right-[10px] flex flex-col gap-2">
                <div className="w-[40px] h-[40px] border hover:scale-105 duration-300 flex justify-center items-center  rounded-[50%] bg-white shadow">
                     <FaRegHeart className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <MdZoomOutMap className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <IoBagHandleOutline className="text-[20px] " />
                </div>
          </div>
        </div>
        {/* Product2 */}
        <div className="product  w-[300px] h-[350px] shadow rounded-[10px] relative  duration-300 hover:shadow-2xl">
          <div className="w-[100%] h-[70%]">
             <img  className="rounded-t-[10px] w-[100%] h-[100%]" src="https://i.pinimg.com/1200x/53/bc/fe/53bcfe577414be586ca646f3001caf81.jpg" alt="" />
          </div>
          <div className=" p-3">
              <div className="flex justify-between ">
                 <span className="text-gray-400">Fresh,</span>
                  <div className="flex items-center gap-1 h-[20px]">
                       <FaStar className="text-yellow-400" />
                       <span>4.5</span>
                  </div>
              </div>
              <h3 className="text-[20px] font-extralight">Fresh, engaging and creative</h3>
              <div className="text-[21px] flex gap-2">
                  <span className=" text-amber-600">$12.90</span>
                  <del className="text-gray-500">$20.88</del>
              </div>
          </div>
          <div className="discount w-[50px] h-[20px] bg-green-900 absolute top-[10px] left-[10px] flex justify-center items-center rounded-[3px]">
               <span className="text-[13px] text-white">50% off</span>
          </div>
          <div className="menu w-[40px] h-[130px]  absolute top-[10px] right-[10px] flex flex-col gap-2">
                <div className="w-[40px] h-[40px] border hover:scale-105 duration-300 flex justify-center items-center  rounded-[50%] bg-white shadow">
                     <FaRegHeart className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <MdZoomOutMap className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <IoBagHandleOutline className="text-[20px] " />
                </div>
          </div>
        </div>
        {/* Product1 */}
        <div className="product  w-[300px] h-[350px] shadow rounded-[10px] relative  duration-300 hover:shadow-2xl">
          <div className="w-[100%] h-[70%]">
             <img  className="rounded-t-[10px] w-[100%] h-[100%]" src="https://i.pinimg.com/236x/68/21/21/682121601eb7106cff0acbe78decf3ef.jpg" alt="" />
          </div>
          <div className=" p-3">
              <div className="flex justify-between ">
                 <span className="text-gray-400">Fresh,</span>
                  <div className="flex items-center gap-1 h-[20px]">
                       <FaStar className="text-yellow-400" />
                       <span>4.5</span>
                  </div>
              </div>
              <h3 className="text-[20px] font-extralight">Fresh, engaging and creative</h3>
              <div className="text-[21px] flex gap-2">
                  <span className=" text-amber-600">$12.90</span>
                  <del className="text-gray-500">$20.88</del>
              </div>
          </div>
          <div className="discount w-[50px] h-[20px] bg-green-900 absolute top-[10px] left-[10px] flex justify-center items-center rounded-[3px]">
               <span className="text-[13px] text-white">50% off</span>
          </div>
          <div className="menu w-[40px] h-[130px]  absolute top-[10px] right-[10px] flex flex-col gap-2">
                <div className="w-[40px] h-[40px] border hover:scale-105 duration-300 flex justify-center items-center  rounded-[50%] bg-white shadow">
                     <FaRegHeart className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <MdZoomOutMap className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <IoBagHandleOutline className="text-[20px] " />
                </div>
          </div>
        </div>
        {/* Product1 */}
        <div className="product  w-[300px] h-[350px] shadow rounded-[10px] relative  duration-300 hover:shadow-2xl">
          <div className="w-[100%] h-[70%]">
             <img  className="rounded-t-[10px] w-[100%] h-[100%]" src="https://i.pinimg.com/736x/34/bf/af/34bfaf465fa713eca2232b61a69f6910.jpg" alt="" />
          </div>
          <div className=" p-3">
              <div className="flex justify-between ">
                 <span className="text-gray-400">Fresh,</span>
                  <div className="flex items-center gap-1 h-[20px]">
                       <FaStar className="text-yellow-400" />
                       <span>4.5</span>
                  </div>
              </div>
              <h3 className="text-[20px] font-extralight">Fresh, engaging and creative</h3>
              <div className="text-[21px] flex gap-2">
                  <span className=" text-amber-600">$12.90</span>
                  <del className="text-gray-500">$20.88</del>
              </div>
          </div>
          <div className="discount w-[50px] h-[20px] bg-green-900 absolute top-[10px] left-[10px] flex justify-center items-center rounded-[3px]">
               <span className="text-[13px] text-white">50% off</span>
          </div>
          <div className="menu w-[40px] h-[130px]  absolute top-[10px] right-[10px] flex flex-col gap-2">
                <div className="w-[40px] h-[40px] border hover:scale-105 duration-300 flex justify-center items-center  rounded-[50%] bg-white shadow">
                     <FaRegHeart className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <MdZoomOutMap className="text-[20px] " />
                </div>
                <div className="w-[40px] h-[40px] border flex justify-center hover:scale-105 duration-300 items-center  rounded-[50%] bg-white shadow">
                     <IoBagHandleOutline className="text-[20px] " />
                </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Product;
