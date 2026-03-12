import { useState } from "react"

export default function Counter(){

    //const [count,setCount] =useState(2)
    const [count,setCount]=useState(0)
    const handleAdd=()=>{
       //setCount(5)
      const newCount=count+1
       setCount(newCount)
  // const newCount=count+3;
  // setCount(newCount)
    }
    const counterStyle={
  border:'2px solid red',

    }
    return(
<div style={counterStyle}>
    <h3>Count:{count}</h3>
    <button onClick={handleAdd}>add</button>
</div>
    )
}