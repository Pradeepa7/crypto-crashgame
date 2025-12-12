import React from "react";

// Rocket component receives 'active' prop to determine animation state
const Rocket = ({ active }) => {
  return (
    <div className={`rocket ${active ? "takeoff" : ""}`}>
      {/* Rocket Emoji */}
      🚀
    </div>
  );
};

export default Rocket; 
