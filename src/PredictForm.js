import React, { useState, useEffect } from "react";
import axios from "axios";
import AvailableItems from "./AvailableItems";
import "./PredictForm.css";

// This input helps the user type currency values
const CurrencyInput = ({ value, onChange }) => {
  const [inputValue, setInputValue] = useState(value || "");

  // Updates the input if the parent value changes
  useEffect(() => {
    setInputValue(value !== "" && value !== null ? value.toString() : "");
  }, [value]);

  // Handles typing in the form input
  const handleChange = (e) => {
    let raw = e.target.value.replace(/[^0-9.]/g, "");
    setInputValue(raw);

    let num = parseFloat(raw);
    if (isNaN(num)) {
      onChange("");
    } else {
      onChange(num);
    }
  };

  // Format input as USD currency when user's focus leaves input
  const handleBlur = () => {
    if (inputValue === "") return;
    const num = parseFloat(inputValue);
    if (!isNaN(num)) {
      setInputValue(
        new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(num)
      );
    }
  };

  // Shows plain number when input is focused
  const handleFocus = () => {
    if (value !== "" && value !== null) {
      setInputValue(value.toString());
    }
  };

  return (
    <input
      type="text"
      value={inputValue}
      onChange={handleChange}
      onBlur={handleBlur}
      onFocus={handleFocus}
    />
  );
};

// Main form for evaluating an item
const PredictForm = ({ setSalesData, setRoiData }) => {
  const [selectedItem, setSelectedItem] = useState("");
  const [askingPrice, setAskingPrice] = useState("");
  const [shippingPrice, setShippingPrice] = useState("");
  const [prediction, setPrediction] = useState(null);

  // Fetches sales history when user selects an item
  useEffect(() => {
    if (!selectedItem) return;
    const backendUrl = process.env.REACT_APP_API_URL;;
    axios
      .get(`${backendUrl}/api/sales/${selectedItem}`)
      .then((res) => {
        // Transforms the data to match the table/chart keys
        const formatted = res.data.map((row) => ({
          salePrice: row["Sale Price"],
          shippingCost: row["Shipping Cost"],
          totalCost: row["Total Cost"],
          saleDate: row["Sale Date"],
        }));

        // Sends data to the parent to render table and line chart
        if (setSalesData) setSalesData(formatted);
      })
      .catch((err) => console.error("Error fetching sales history:", err));
  }, [selectedItem, setSalesData]);

  // When user clicks "Evaluate"
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic form validation
    if (!selectedItem || isNaN(askingPrice) || isNaN(shippingPrice)) {
      alert("Please select an item and enter valid prices.");
      return;
    }

    // Sends the request to backend to predict ROI
    const backendUrl = process.env.REACT_APP_API_URL;
    axios.post(`${backendUrl}/predict`, {
        item_name: selectedItem,
        sale_date: new Date().toISOString(),
        asking_price: parseFloat(askingPrice),
        shipping_price: parseFloat(shippingPrice),
      })
      .then((response) => {
        setPrediction(response.data);

        // Formats ROI for pie chart
        if (setRoiData) {
          const roiValue = parseFloat(response.data.roi);
          setRoiData([
            { name: "ROI", value: roiValue },
            { name: "Remaining", value: 100 - roiValue },
          ]);
        }
      })
      .catch((error) => {
        console.error(error);
        alert("Oops. There was an error fetching an evaluation.");
      });
  };

  return (
    <div>
      <h2 className="form-header">Check Item Purchase Recommendation</h2>
      <div className="predict-container">
        <form className="predict-form" onSubmit={handleSubmit}>
          {/* Dropdown for selecting the item to be evaluated */}
          <AvailableItems onSelect={setSelectedItem} />

          <div className="form-row">
            <label style={{ marginLeft: "-18px", marginRight: "33px" }}>
              Asking Price:
            </label>
            <CurrencyInput value={askingPrice} onChange={setAskingPrice} />
          </div>

          <div className="form-row">
            <label style={{ marginLeft: "-5px", marginRight: "20px" }}>
              Shipping Price:
            </label>
            <CurrencyInput value={shippingPrice} onChange={setShippingPrice} />
          </div>

          <button type="submit">Evaluate</button>
        </form>

        {/* Conditionally renders the evaluation results if available */}
        {prediction && (
          <div className="results-wrapper">
            <div className="prediction-results">
              <h3 className="result-header">Evaluation Results</h3>
              <p className="result-label">
                Historical Avg Sale: {prediction.historical_avg_sale_value}
              </p>
              <p className="result-label">
                Predicted Sale: {prediction.predicted_true_sale_value}{" "}
                {prediction.prediction_ok ? (
                  <span title="Within 15% of historical average amount">✅</span>
                ) : (
                  <span title="Predicted sale amount deviates more than 15%">⚠️</span>
                )}
              </p>
              <p className="result-label">ROI: {prediction.roi}</p>
              <p className="result-label">
                Recommendation: {prediction.recommendation}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictForm;



