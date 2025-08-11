import React, { useState } from "react";
import "./App.css";



function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  function handleClick(value) {
    setInput(input + value);
  }




 function calculate() {
  try {
    const res = eval(input);
    setResult(res);
  } catch {
    setResult("Error");
  }
}




  function clear() {
    setInput("");
    setResult("");
  }



  return (


    <div className="container">
      <h2>Calculator</h2>
      <input type="text" value={input} readOnly className="display" />

      <div className="button-grid">

        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((val) => (
          <button
            key={val}
            className="btn"
            onClick={val === "=" ? calculate : () => handleClick(val)}
          >
            
            {val}
          </button>
        ))}
        <button onClick={clear} className="btn clear">Clear</button>
      </div>

      <div className="result">Result: {result}</div>
    </div>
  );
}

export default App;
