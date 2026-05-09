import React, { useState } from 'react'
import "./index.css"
const Calculator = () => {
    
    let [num,setNumber] = useState("")
    let handleNumber = (number)=>{
        setNumber( (prevData) => prevData + number)
    }
    // formHandle 
    let formHandle = (e)=>{
        e.preventDefault()
    }
    // calculateNumber 
    let calculateNumber = ()=>{
        // let cal = eval(num)
        // console.log(cal)
        // si page loogu soo muujiyo 
        
        try{
            setNumber(eval(num))
        }
        catch(e){
            setNumber("Error")
        }
    }

    // delte one by one 
    // clear all
    let clear = ()=>{
        setNumber("")
    }
    
let deleteOne = () => {
    setNumber((prev) => prev.slice(0, -1));
};


  return (
     <>
        <div className='container'>
            <div className='calcualtor'>
                <form onClick={formHandle}>
                    <div className='display'>
                        <input type="button"  name='display' value={num}/>
                    </div>
                    <div>
                        <button style={{color: "#33ffd8"}} onClick={clear}>AC</button>
                        <button style={{color: "#33ffd8"}} onClick={deleteOne}>DE</button>
                        <button style={{color: "#33ffd8"}} onClick={()=>{handleNumber(".")}}>.</button>
                        <button style={{color:"#33ffd8"}} onClick={()=>{handleNumber("/")}}>/</button>
                    </div>
                    {/* part two  */}
                    <div>
                        <button onClick={()=>{handleNumber("7")}}>7</button>
                        <button onClick={()=>{handleNumber("8")}}>8</button>
                        <button onClick={()=>{handleNumber("9")}}>9</button>
                        <button style={{color: "#33ffd8"}} onClick={()=>{handleNumber("*")}}>*</button>
                    </div>
                    {/* part three  */}
                    <div>
                        <button onClick={()=>{handleNumber("4")}}>4</button>
                        <button onClick={()=>{handleNumber("5")}}>5</button>
                        <button onClick={()=>{handleNumber("6")}}>6</button>
                        <button style={{color: "#33ffd8"}} onClick={()=>{handleNumber("-")}}>-</button>
                    </div>
                    {/* part four  */}
                    <div>
                        <button onClick={()=>(handleNumber("1"))}>1</button>
                        <button onClick={()=>(handleNumber("2"))}>2</button>
                        <button onClick={()=>(handleNumber("3"))}>3</button>
                        <button style={{color: "#33ffd8"}} onClick={()=>(handleNumber("+"))}>+</button>
                    </div>
                    {/* part five  */}
                    <div>
                        <button onClick={()=>{handleNumber("00")}}>00</button>
                        <button onClick={()=>{handleNumber("0")}}>0</button>
                        <button onClick={calculateNumber} style={{width: "140px",color: "#33ffd8"}} className='EQUAL'>=</button>
                    </div>
                </form>
            </div>
        </div>
    </>






  )
}

export default Calculator
