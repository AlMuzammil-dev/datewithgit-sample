import React, { useState } from 'react'

const Count = () => {
    const [count,setCount]=useState(0);
    const [step, setStep]=useState(1);
    const incre =()=>{
        setCount(count+step)
    }
    const decre=()=>{
         if(count>0){
            setCount(count-step)
         }
    }
    const reset=()=>{
        setCount (0)
    };
  return (
    <div className='counter'>
        <h2>count: {count}</h2> 
        <input type="number" value={step} onChange={(e)=>setStep(Number(e.target.value))} />

      <button onClick={incre}>Increment</button>
      <button onClick={decre} disabled={count<=0}>Decrement</button>
      <button onClick={reset}>Reset</button>


    </div>
  )
}

export default Count
