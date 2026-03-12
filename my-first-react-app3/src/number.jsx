

import { useState } from "react";
export default function Number(){


    const [num,setNum] =useState(0)
    const number=()=>{
        const NUM=num+2;
        setNum(NUM);
    }

    const cse=()=>{
        const n=num-4;
        setNum(n)
    
    
    }
    return(


<div>
    <p>Student number:{num}</p>
    <button onClick={number}>number</button>

    <button onClick={cse}>cse</button>
</div>






    )
}