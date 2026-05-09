import React, { useState } from "react";

const ColorPicker = () => {
    let [color, setColor] = useState("#000000")
    // function 
    let colorChange = (e)=>{
        setColor(e.target.value)
    }
  return (
    <div>
      <div>
        <h1>Color Picker</h1>
        <input type="color" onChange={colorChange}/>
        <div></div>
        <p>Selected color <span style={{color}}>{color}</span></p>
      </div>
    </div> 
  );
};

export default ColorPicker;
