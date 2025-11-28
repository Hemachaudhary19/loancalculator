import React, { useState } from 'react'

function Loancalculator() {
    const[amount,setAmount]=useState();
    const[rate,SetRate]=useState();
    const[years,setYears]=useState();
   
   const totalInterest=(amount*rate*years)/100;
   const totalAmount=totalInterest+amount;
   const totalMonths=years*12;
     const emi = totalMonths > 0 ? totalAmount / totalMonths : 0;

  return (
    <>
    <h1> EMI loan calculator</h1><br/>
    <label>loan amount
        <input
        type='number'
        value={amount}
        onChange={(e)=>setAmount(Number(e.target.value))}/>
    </label><br/>
    <label> rate
        <input
        type='number'
        value={rate}
        onChange={(e)=>SetRate(Number(e.target.value))}/>
    </label><br/>
    <label>
          time
        <input
        type='number'
        value={years}
        onChange={(e)=>setYears(Number(e.target.value))}/>
    </label><br/>
    <h3>EMI:{emi.toFixed(2)}</h3>
    <h3>total interest:{totalInterest.toFixed(2)}</h3>
    <h3>total payment:{totalAmount.toFixed(2)}</h3>
    
    </>
  )
}

export default Loancalculator;

