import React,{useState} from 'react'
import "./AdvQuest.css"

const AdvQuest = (props) => {

    let[state,setState]=useState("hide")
    
    console.log(props.data);

    function abc(){
        if(state=="hide"){
            setState("show")
        }else{
            setState("hide")
        }
    }

  return (
    <div className='adv'>
      <div>
        <h3>{props.data.que}</h3>
        <img src={state=="hide" ? "./plus.svg" : "./minus.svg"} alt=""  onClick={abc}/>
      </div>
      
      {/* <p className={state}>{props.data.ans}</p> */}
      {state=="show" && <p>{props.data.ans}</p>}   
      <hr />
    </div>
  )
}

export default AdvQuest
