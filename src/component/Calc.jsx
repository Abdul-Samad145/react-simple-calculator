import React, { useState } from "react";
import "../index.css";

export default function Calculator() {
  const [input, setInput] = useState("");
  const operators = ["+", "-", "*", "/", "."];

  const handleClick = (value) => {
    if (value === "." && input.endsWith(".")) return;

    if (operators.includes(value)) {
      if (input === "" && value !== "-") return;
      const lastChar = input.slice(-1);
      if (operators.includes(lastChar)) {
        setInput(input.slice(0, -1) + value);
        return;
      }
    }

    setInput((prev) => prev + value);
  };

  const handleClear = () => setInput("");
  const handleBackspace = () => setInput((prev) => prev.slice(0, -1));

  const handleCalculate = () => {
    if (input === "") return;
    try {
      // eslint-disable-next-line no-eval
      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calc-container">
      <h1 className="calc-title">React Calculator</h1>
      <input
        type="text"
        value={input}
        readOnly
        placeholder="0"
        className="calc-display"
      />
      <div className="calc-buttons">
        <button onClick={handleClear} className="calc-button clear-btn">
          AC
        </button>
        <button onClick={handleBackspace} className="calc-button backspace-btn">
          ←
        </button>
        <button className="calc-button disabled" disabled>
          %
        </button>
        <button onClick={() => handleClick("/")} className="calc-button operator-btn">
          ÷
        </button>

        {[7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleClick(num.toString())}
            className="calc-button"
          >
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("*")} className="calc-button operator-btn">
          ×
        </button>

        {[4, 5, 6].map((num) => (
          <button
            key={num}
            onClick={() => handleClick(num.toString())}
            className="calc-button"
          >
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("-")} className="calc-button operator-btn">
          −
        </button>

        {[1, 2, 3].map((num) => (
          <button
            key={num}
            onClick={() => handleClick(num.toString())}
            className="calc-button"
          >
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("+")} className="calc-button operator-btn">
          +
        </button>

        <button
          onClick={() => handleClick("0")}
          className="calc-button zero-btn"
        >
          0
        </button>
        <button onClick={() => handleClick(".")} className="calc-button">
          .
        </button>
        <button onClick={handleCalculate} className="calc-button equals-btn">
          =
        </button>
      </div>
    </div>
  );
}
