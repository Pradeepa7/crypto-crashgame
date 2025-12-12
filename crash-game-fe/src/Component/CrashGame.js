import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import Rocket from "./Rocket";
import MultiplierDisplay from "./MultiplierDisplay";
import CrashChart from "./CrashChart";
import BetPanel from "./BetPanel";
import CashoutButton from "./CashoutButton";

// Initialize socket connection using backend URL from environment variables
const socket = io(process.env.REACT_APP_API_URL);

const CrashGame = () => {
  // Multiplier value (updates in real-time)
  const [multiplier, setMultiplier] = useState(1.0);
  // Indicates whether the game round is active
  const [roundActive, setRoundActive] = useState(false);
  // Stores multiplier history for chart display
  const [chartData, setChartData] = useState([]);
  // Stores player bet details
  const [playerBetInfo, setPlayerBetInfo] = useState(null);

  useEffect(() => {
    let lastUpdate = 0; // To throttle incoming multiplier updates

    // Listen for multiplier updates from server
    socket.on("multiplierUpdate", (data) => {
      const now = Date.now();
      if (now - lastUpdate > 80) { // Throttle updates to avoid overload
        setMultiplier(data.multiplier);
        setChartData((prev) => [...prev, data.multiplier]);
        lastUpdate = now;
        if (!roundActive) setRoundActive(true); // Start round if not active
      }
    });

    // Listen for crash event
    socket.on("roundCrash", (data) => {
      setMultiplier(`💥 Crashed @ ${data.crashPoint.toFixed(2)}x`);
      setRoundActive(false); // Round ends on crash
    });

    // Server starts a new round
    socket.on("roundStart", () => {
      setMultiplier(1.0); // Reset multiplier
      setChartData([]); // Reset chart
      setRoundActive(false); // Round waiting state
    });

    // Cleanup event listeners on component unmount
    return () => {
      socket.off("multiplierUpdate");
      socket.off("roundCrash");
      socket.off("roundStart");
    };
  }, [roundActive]);

  return (
    <div className="crash-wrapper">
      {/* Game title */}
      <h1 className="game-title">🚀 Crash Game</h1>

      {/* Rocket animation */}
      <Rocket active={roundActive} />

      {/* Multiplier display */}
      <MultiplierDisplay multiplier={multiplier} />

      {/* Line chart showing multiplier growth */}
      <CrashChart data={chartData} />

      <div className="buttons">
        {/* Bet panel for placing bets */}
        <BetPanel setPlayerBetInfo={setPlayerBetInfo} roundActive={roundActive} />

        {/* Cashout button */}
        <CashoutButton roundActive={roundActive} playerBetInfo={playerBetInfo} />
      </div>
    </div>
  );
};

export default CrashGame; 
