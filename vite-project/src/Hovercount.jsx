import React, { useState } from 'react'

function Hovercount() {
    const[hovercount,setHovercount]=useState(0);

  return (
    <>
    <h1>hovercount:{hovercount}</h1>
    <button onMouseEnter={()=>setHovercount(hovercount+1)}>hover me🙂</button>
    </>
  )
}

export default Hovercount;