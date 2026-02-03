import React from "react";
import "./ResultsDashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Colors for the pie chart
const COLORS = ["#007736ff", "#3651ee"];

// Component to display sales table, line chart, and pie chart
const ResultsDashboard = ({ salesData, roiData }) => {
  // Shows a cue message if no item is selected
  if (!salesData || salesData.length === 0) {
    return <p className="data-cue">Select an item for data analysis.</p>;
  }

  // Conditional render for the ROI pie chart
  const hasRoiData = roiData && roiData.length > 0;

  return (
    <div className="p-6 space-y-8 results-dashboard">
      {/* Visualization of previous sold item records in table form */}
      <div>
        <h2 className="text-xl font-bold mb-2 chart-headers">Sales History</h2>
        <table className="w-full border border-gray-300 text-center">
          <thead>
            <tr className="bg-gray-100 table-content">
              {/* Table headers */}
              <th className="border px-2 py-1 cell">Sale Price</th>
              <th className="border px-2 py-1 cell">Shipping Cost</th>
              <th className="border px-2 py-1 cell">Total Cost</th>
              <th className="border px-2 py-1 cell">Sale Date</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((row, index) => (
              <tr key={index} className="table-content">
                {/* Table values */}
                <td className="border px-2 py-1 cell">${row.salePrice.toFixed(2)}</td>
                <td className="border px-2 py-1 cell">${row.shippingCost.toFixed(2)}</td>
                <td className="border px-2 py-1 cell">${row.totalCost.toFixed(2)}</td>
                <td className="border px-2 py-1 cell">{row.saleDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Visualization of historical sale prices trend in line chart form */}
      <div>
        <h2 className="text-xl font-bold mb-2 chart-headers">Price Trend Over Time</h2>
        <LineChart width={600} height={300} data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="saleDate" dy={5}/>
          <YAxis tickFormatter={(value) => `$${value}`} />
          <Tooltip formatter={(value) => `$${value.toFixed(2)}`}/>
          <Legend iconType="none"/>
          <Line type="monotone" dataKey="salePrice" name="Date" stroke="#3651ee" activeDot={{ r: 8 }} />
          {salesData.map((sale, index) => (
            <ReferenceLine
              key={index}
              x={sale.saleDate}
              stroke="gray"
              strokeDasharray="3 3"
            />
          ))}
        </LineChart>
      </div>

      {/* Visualization of ROI breakdown in pie chart form */}
      <div>
        <h2 className="text-xl font-bold mb-2 chart-headers ROI">ROI Breakdown</h2>
        {hasRoiData ? (
          <PieChart width={400} height={300}>
            <Pie
              data={roiData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {roiData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        ) : (
          // Message cue displayed before an item is evaluated
          <p className="data-cue">ROI data will appear for evaluated items.</p>
        )}
      </div>
    </div>
  );
};

export default ResultsDashboard;
