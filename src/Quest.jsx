import React, { useState } from 'react'
import "./Quest.css"
const Quest = () => {

  let [first, setFirst] =useState("hide")
  let [second, setSecond] =useState("hide")
  let [third, setThird] =useState("hide")
  let [fourth, setFourth] =useState("hide")

  function handleClick1(){
    if(first=="hide"){
    setFirst("show")
    }else{
      setFirst("hide")
    }
  }

  function handleClick2(){
    if(second=="hide"){
    setSecond("show")
    }else{
      setSecond("hide")
    }
  }

  function handleClick3(){
    if(third=="hide"){
    setThird("show")
    }else{
      setThird("hide")
    }
  }

  function handleClick4(){
    if(fourth=="hide"){
    setFourth("show")
    }else{
      setFourth("hide")
    }
  }

  return (
  
    <div className='quest'>

    <div> 
      <h3>What is Frontend Mentor, and how will it help me?</h3>
      <img src={first=="hide" ? "./plus.svg" : "./minus.svg"} alt="" onClick={handleClick1} /> 
    </div>
      <p className={first}>Frontend Mentor offers realistic coding challenges to help developers improve their 
  frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for 
  all levels and ideal for portfolio building.</p> 

   <hr />

   <div>
    <h3>Is Frontend Mentor free?</h3>
    <img src={second=="hide" ? "./plus.svg" : "./minus.svg"} alt="" onClick={handleClick2} />
   </div>
   <p className={second}>Yes, Frontend Mentor offers both free and premium coding challenges, with the free 
  option providing access to a range of projects suitable for all skill levels.</p>

   <hr />

   <div>
    <h3>Can I use Frontend Mentor projects in my portfolio?</h3>
    <img src={third=="hide" ? "./plus.svg" : "./minus.svg"} alt="" onClick={handleClick3} />
   </div>
   <p className={third}>Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent
  way to showcase your skills to potential employers!</p>

   <hr />

   <div>
    <h3>How can I get help if I'm stuck on a Frontend Mentor challenge?</h3>
    <img src={fourth=="hide" ? "./plus.svg" : "./minus.svg"} alt="" onClick={handleClick4} />
   </div>
   <p className={fourth}>The best place to get help is inside Frontend Mentor's Discord community. There's a help 
  channel where you can ask questions and seek support from other community members.</p>

 </div>
 
  )
}

export default Quest