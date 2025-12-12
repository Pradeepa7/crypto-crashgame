import React, { useState } from "react";

// Component for Cashout button in Crash Game
const CashoutButton = ({ roundActive, playerBetInfo }) => {
  // Loading state to prevent multiple cashouts
  const [loading, setLoading] = useState(false);

  // Function to handle cashout action
  const handleCashout = async () => {
    if (!roundActive || loading) return; // Prevent if round inactive or already loading

    // Prompt player to enter their ID
    const playerId = prompt("Enter your Player ID:");
    if (!playerId) return;

    setLoading(true); // Set loading state

    try {
      // Send cashout request to backend API
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/cashout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Cashout failed"); // Handle errors

      const multiplier = data.multiplier; // Cashout multiplier
      const betAmount = playerBetInfo?.usdAmount || 0; // Get bet amount

      // Calculate final cashout amount
      const cashoutAmount = (betAmount * multiplier).toFixed(2);

      // Show success alert with details
      alert(
        `🎉 Cashout Successful!\n
         Player ID: ${playerBetInfo?.playerId}
         Bet Amount: $${betAmount}
         Crypto Type: ${playerBetInfo?.cryptoType}
         Cashout Multiplier: ${multiplier}x
         💰 Cashout Amount: $${cashoutAmount}`
      );
    } catch (err) {
      // Show error alert
      alert(err.message || "Cashout error");
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return (
    // Button to trigger cashout
    <button
      className="btn btn-glow-green"
      disabled={!roundActive || loading}
      onClick={handleCashout}
    >
      💸 Cash Out
    </button>
  );
};

export default CashoutButton; // Export CashoutButton component
