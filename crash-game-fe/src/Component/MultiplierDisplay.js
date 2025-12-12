import React from "react";

// Component to display multiplier value with formatting
const MultiplierDisplay = ({ multiplier }) => {
  return (
    <h1 className="multiplier-display">
      {/* If multiplier is a number, format to 2 decimals, else show text */}
      {typeof multiplier === "number"
        ? `${multiplier.toFixed(2)}x`
        : multiplier}
    </h1>
  );
};

export default MultiplierDisplay; 