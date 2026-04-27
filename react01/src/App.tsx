import React from "react";
import HolaMundo from "./HolaMundo.tsx";

function App() {

  const[text, setText] = React.useState("mundo!");

  const handleClick = () => {
      //alert('Hola Mundo')
    if(text === "mundo!") {
      setText("React!");
    } else {
      setText("mundo!");
    }
  }

  return (
    <>
      Hola <span>{text}</span>
      <br/>
      <button onClick={handleClick}>Click</button>
      <br/>
      <HolaMundo name="React" />
      <HolaMundo name= "Mundo"/>
      <HolaMundo name = "Jost"/>
    </>
  )
}

export default App
