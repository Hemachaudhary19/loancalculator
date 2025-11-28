import React, { useState } from "react";

function ToggleButton() {
  
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return ( <>
  <h1>Toggle Button</h1>
    <button
      onClick={handleToggle}
      style={{
        backgroundColor: isOn ? "green" : "gray",
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px",
      }}
    >
     
      {isOn ? "ON" : "OFF"}
    </button>
    </>
  );
}
export default ToggleButton;
