import React from "react";
import CrashGame from "./Component/CrashGame";
import "./App.css";

// Main App component that renders the CrashGame component
function App() {
  return (
    <div className="App">
      {/* Rendering CrashGame component */}
      <CrashGame />
    </div>
  );
}

export default App; 
