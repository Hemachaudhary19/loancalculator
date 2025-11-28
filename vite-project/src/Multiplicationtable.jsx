import React, { useState } from 'react'

function Multiplicationtable() {
    const[number,setNumber]=useState("");
    const[table,setTable]=useState([]);
    function gettable(){
        const num =parseInt(number)
        if(num<0||num>1000||isNaN(num)){
            alert("enter numeric value"); 
            return;
        }
           const result=[];
        for(let i=1;i<=20;i++){
            result.push(`${num}*${i}=${num*i}`);
        }
        setTable(result);
    }
  return (
   <>
   <h1>Multiplication table generator</h1>
   <input
   type='number'
   value={number}
   placeholder='enter number'
   onChange={(e)=>setNumber(e.target.value)}/>
   <button onClick={gettable}>
    generate table
   </button>
   <ul>
      {table.map((item, index) => (
          <li key={index}>{item}</li>
        ))}

   </ul>

    
   </>
  )
}

export default Multiplicationtable;