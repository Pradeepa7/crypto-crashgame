import React from "react";

// Component for placing bets in Crash Game
const BetPanel = ({ setPlayerBetInfo, roundActive }) => {
  // Function to handle bet placement
  const handleBet = async () => {
    // Prompt user for Player ID, USD amount, and crypto type
    const playerId = prompt("Enter your playerId:");
    const usdAmount = prompt("Enter USD amount:");
    const cryptoType = prompt("BTC or ETH:");

    // Validate that all fields are filled
    if (!playerId || !usdAmount || !cryptoType) {
      return alert("All fields required");
    }

    // Number validation for USD amount
    if (isNaN(usdAmount) || Number(usdAmount) <= 0) {
      return alert("❌ Please enter a valid numeric USD amount");
    }

    try {
      // Send bet details to backend API
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/bet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerId,
          usdAmount: Number(usdAmount),
          cryptoType,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error); // Handle error from API

      // Show success alert and update parent state
      alert("✅ Bet placed!");
      setPlayerBetInfo({ playerId, usdAmount, cryptoType });
    } catch (err) {
      alert(err.message); // Show error alert
    }
  };

  return (
    // Button to trigger bet placement, disabled during active round
    <button className="btn btn-glow" disabled={roundActive} onClick={handleBet}>
      🎯 Place Bet
    </button>
  );
};

export default BetPanel; 
