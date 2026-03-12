import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Batsman from './batsman'
import Number from './number'
function App() {
 function handleClick(){
  alert('i am clicked')
 }

 const handleClick3 = ()=>{
  alert('clicked3')
 }
 const handle=(num)=>{
  const newNum=num+5
  alert(newNum)
 }

 function num(){
  alert('hello')
 }

 const add=()=>{
  alert('o my GOD')
 }
 const sub=(n)=>{
  const subb=sub-2
  alert(subb)
 }


 const mul=()=>{
  alert('i am tania')
 }
  return (
    <>
    
      <h3> React Core Concepts</h3>




      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick3}>Click me</button>
      <button onClick={()=>handle(5)}>Log in</button>
      <button onClick={num}></button>
      <button onClick={add}>hi</button>
      <button onClick={()=>sub(4)}></button>
      <button onClick={mul}>CLICK</button>





<Counter></Counter>
<Batsman></Batsman>
<Number></Number>




    </>
  )
}











 
export default App
