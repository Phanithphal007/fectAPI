import React from "react";
const ArrayObj = () => {
  const productData = [
    {
      img: "https://i.pinimg.com/1200x/a6/8d/fb/a68dfbfbacb69ef222a91dace08083aa.jpg",
      title: ". Minimalist Portable Bottle",
      price: 23,
    },
    {
      img: "https://i.pinimg.com/736x/5e/9a/d1/5e9ad1518ad1b82ecca4a10277c69734.jpg",
      title: "From the clean",
      price: 13,
    },
    {
      img: "https://i.pinimg.com/1200x/27/a6/91/27a6915ed440a5c271d0ec9d922d3ca2.jpg",
      title: "Wake up feeling calm or feeling bold?",
      price: 45,
    },
    {
      img: "https://i.pinimg.com/736x/fa/07/18/fa0718384b01fbeb5f8623c48c1e2afe.jpg",
      title: " YOUR NEW FAVORITE?",
      price: 35,
    },
  ];
  return (
    <div>
      <div className="product-control flex justify-around w-full h-[100vh] p-5">
        {productData.map((item) => 
       ( <div  className="product w-[300px] h-[400px] hover:shadow-2xl duration-300 rounded-[10px]  shadow">
            <div className="image w-[100%] h-[75%] ">
              <img
                className="w-[100%] h-[100%] rounded-t-[10px]"
                src={item.img}
                alt=""
              />
            </div>
            <div className="des p-3">
              <h4>{item.title}</h4>
              <h3>{item.price}$</h3>
              <button className="w-[100%] h-[30px] bg-green-600 rounded-[5px] shadow text-white">
                Add Card
              </button>
            </div>
          </div>)
         
    
        )}
    
      </div>
    </div>
  );
};

export default ArrayObj;
