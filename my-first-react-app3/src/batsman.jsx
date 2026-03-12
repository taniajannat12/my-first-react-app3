import { useState } from "react"

export default function Batsman(){
   
    const [runs,setRuns] =useState(0)
    const handleSingle=()=>{
        const Runs=runs+1
        setRuns(Runs)

    }
 
    const handleFix=()=>{
       const Runs=runs+4;
       setRuns(Runs)

    }


    const handleSix=()=>{
        const Runs=runs+6
        setRuns(Runs)
    }
    return(
        <div>
            <h3>player:England batsman</h3>
            {
                runs>50 && <p>Yor score</p>
            }
            <h1>Score:{runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFix} >Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}