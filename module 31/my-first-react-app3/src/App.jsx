import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDo from './todo'
import Actor from './actor'
function App() {
 
  //const time=50;
  return (
    <>
    
      <h1> React Core Concepts</h1>

{/*{
  actors.map(actor =><Actor actor={actor}></Actor>)
}*/}

      
{/* 
<ToDo task="learn" isDone={true} time={true} ></ToDo>
<ToDo task="reading" isDone={true} ></ToDo>
<ToDo task="sleep" isDone={false} ></ToDo> */}




    <Student></Student>
    <Student></Student>
    <Person></Person>
    <Sports></Sports>
    <Flower></Flower>
    <Flower name="tania"  tech="js"></Flower>
    <Flower name="tan" tech="python"></Flower>
    <Flower name="tani"></Flower>
    <City  name="ainat"></City>
    <Player name="virat" runs="10000"></Player>
     <Player name="babar" runs="10000"></Player>
     <Pak ocassion="eid"></Pak>
     <Mobile price="30000" storage="128gb"></Mobile>
     <Fruits Orange="1000" Mango="2000" price="3000"></Fruits>
     
    </>
  )
}


function Fruits({Orange,Mango,price}){
  const color={
    border:'3px solid pink'
  }
  return(


    <div style={color}>
      <ol>Orange:{Orange}</ol>
      <ol>Mango:{Mango}</ol>
      <ol>Graphes:{price}</ol>
    </div>
  )
}



function Mobile({price,storage}){
  const stylee={
    border:'1px solid purple',
    color:'red',
    fontSize:'30px'
  }
  return(

    <div style={stylee}>
      <p>Price:{price}</p>
       <p>Model:</p>
        <p>Storage:{storage}</p>
    </div>
  )
}

const {name,runs=0}={
  name:'virat',runs:'5000'

}
function Player({name,runs}){
  return(
    <div  className='student'>
<h3>Name:{name}</h3>
<p>Runs:{runs}</p>

    </div>
  )
}



function  Pak({ocassion}){
  return(
    <div class="Student">
      <p>Salami for:{ocassion}</p>
      <p>Amount:</p>


    </div>
  )
}












function Person(){
  const age=17;
  const name='tania'
  return (
    <p className='Person'>I am a person {age} {name}</p>
  )
}



function Sports(){
   const sportStyle={
color:'red',
textAlign:'right'

}
  return (
    <div>
      <h3 style={sportStyle}>Cricket</h3>
     
      
      <a href=""></a>
      <p>play cricket</p>
    </div>
  )
}


function Pet(){
  return(
<h2>This  is a pet</h2>

  )
}

function Flower(props){
console.log(props)
  return(
    <ul id='' title='tooltip' style={{
      border:'2px solid green',
      borderRadius:'20px'
    }



    }>
      <li>Rose:{props.name}</li>
      <li>Lily:{props.tech}</li>
    </ul>
  )
}
function Student(){
  return(

   
    <div className='Student'>
      <p>NAme:</p>
      <p>Depat.</p>
    </div>
  )
}


function City(props){
   const St={
      border:'3px dotted red',
      color:'green'
    }
    const di={
      border:'3px dotted blue',
      color:'purple'
    }
    console.log(props)
  return(
    
    <>
    <p style={St}>This is a huge</p>
    <div style={di}>
      <ul>orange: {props.name}</ul>
       <ol>orange</ol>
        <ol>orange</ol>
    </div>
    
    </>
    
  )
}
export default App
