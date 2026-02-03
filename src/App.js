import React, { useState } from "react";
import PredictForm from "./PredictForm";
import ResultsDashboard from "./ResultsDashboard";
import "./App.css";

function App() {
  const [salesData, setSalesData] = useState([]);
  const [roiData, setRoiData] = useState([]);

  return (
    <div>
      <header>
        <img src="ABC_Collectibles_Logo.png" alt="Company logo" className="logo" />
      </header>
      <PredictForm setSalesData={setSalesData} setRoiData={setRoiData} />
      <ResultsDashboard salesData={salesData} roiData={roiData} />
    </div>
  );
}

export default App;



