import React, { useState, useEffect } from "react";
import axios from "axios";
import "./PredictForm.css";

// This component shows a dropdown of available items for evaluation
const AvailableItems = ({ onSelect }) => {
  const [items, setItems] = useState([]); 
  const [selectedItem, setSelectedItem] = useState("");

  // Gets the items from the backend when the component loads
  useEffect(() => {
    const backendUrl = process.env.REACT_APP_API_URL;
    axios
      .get(`${backendUrl}/api/items`)
      .then((response) => {
        // Saves items in state
        setItems(response.data); 
      })
      .catch((error) => {
        console.log("Error getting items:", error); 
      });
  }, []); 

  // When user picks something from dropdown
  const handleChange = (e) => {
    setSelectedItem(e.target.value);
    if (onSelect) {
      onSelect(e.target.value);
    }
  };

  return (
    <div className="form-row">
      <label htmlFor="item-dropdown" style={{ marginLeft: "-24px" }}>
        Item Name:
      </label>
      <select id="item-dropdown" value={selectedItem} onChange={handleChange}>
        <option value="">Select an item</option>
        {items.map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
};

export default AvailableItems;

