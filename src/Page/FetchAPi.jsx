import React, { useEffect, useState } from 'react'
const FetchAPi = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
      setTimeout(()=>{
         const fectData = async () => {
            setLoading(false)
        const respon = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await respon.json();
        console.log(data);
      };
      fectData();
      },8000)
    }, []);

    if (loading) return <h3>កំពុង load ទិន្នន័យ...</h3>;
  return (
   
    <div>
      
    </div>
  )
}

export default FetchAPi
