import React from 'react'

const Prop = ({id,name,gender}) => {
  return (
    <div>
       <h1>My ID  : <b>{id}</b>  </h1>
       <h1>My Name :<b>{name}</b> </h1>
       <h1>My Gender: <b>{gender}</b></h1>
    </div>
  )
}

export default Prop
