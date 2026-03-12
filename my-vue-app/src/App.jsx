import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import todo from './todo'
import Flower from './todo'
import Number  from './todo'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
  <h1>React</h1> 
         {   /* <Mobile  price="10000" band="vivo"></Mobile>
      <Rohim  age="20"></Rohim>
      <Flower name="rose" age="2" color="red"></Flower>
<Number  num={4}></Number>
      */}

<Library Books={books}></Library>








    </>
  )
}






function Mobile({price,band}){
  return(
<div>

  <p>price:{price}</p>
  <p>band:{band}</p>
</div>
)
}


function Rohim({age}){
  return(

    <p>name:{age}</p>
  )
}
export default App
