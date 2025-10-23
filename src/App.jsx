import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  const mappings = {
    "1": "Being On Time",
    "2": "Making An Effort",
    "3": "Being High Energy",
    "4": "Having A Positive Attitude",
    "5": "Being Passionate",
    "6": "Using Good Body Language",
    "7": "Being Coachable",
    "8": "Doing A Little Extra",
    "9": "Being Prepared",
    "0": "Having A Strong Work Ethic",
  };

  const fullName = "Lance Kyle Musngi";
  const subjectCode = "C-PCIT9";

  function handlePress(label) {
    if (label === "NAME") {
      setDisplay(fullName.toUpperCase());
      return;
    }
    if (label === "SUBJ") {
      setDisplay(subjectCode.toUpperCase());
      return;
    }

    if (mappings[label]) {
      setDisplay(mappings[label]);
      return;
    }

    setDisplay(String(label));
  }

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">LANCE KYLE MUSNGI - IT3A</h1>
        <Display value={display} />
        <div className="buttons">
          <Button label="7" onClick={() => handlePress("7")} />
          <Button label="8" onClick={() => handlePress("8")} />
          <Button label="9" onClick={() => handlePress("9")} />

          <Button label="4" onClick={() => handlePress("4")} />
          <Button label="5" onClick={() => handlePress("5")} />
          <Button label="6" onClick={() => handlePress("6")} />

          <Button label="1" onClick={() => handlePress("1")} />
          <Button label="2" onClick={() => handlePress("2")} />
          <Button label="3" onClick={() => handlePress("3")} />

          <Button label="NAME" onClick={() => handlePress("NAME")} />
          <Button label="0" onClick={() => handlePress("0")} />
          <Button label="SUBJ" onClick={() => handlePress("SUBJ")} />
        </div>
      </div>
    </div>
  );
}