import React from "react";
import { Line } from "react-chartjs-2";
import { Chart, LineElement, PointElement, CategoryScale, LinearScale } from "chart.js";

// Register required Chart.js components
Chart.register(LineElement, PointElement, CategoryScale, LinearScale);

// Component to render crash game multiplier chart
const CrashChart = ({ data }) => {
  return (
    <div className="chart-container">
      <Line
        data={{
          // X-axis labels based on data index
          labels: data.map((_, i) => i),
          datasets: [
            {
              data, // Y-axis values
              borderColor: "rgba(0,255,255,0.8)", // Line color
              borderWidth: 2, // Line width
              pointRadius: 0, // Hide points
              tension: 0.2, // Smooth line
            },
          ],
        }}
        options={{
          responsive: true, // Make chart responsive
          scales: {
            x: { display: false }, // Hide X-axis
            y: {
              ticks: { color: "#00ffff" }, // Y-axis tick color
              grid: { color: "rgba(0,255,255,0.1)" }, // Grid color
            },
          },
          plugins: { legend: { display: false } }, // Hide legend
        }}
      />
    </div>
  );
};

export default CrashChart; 
