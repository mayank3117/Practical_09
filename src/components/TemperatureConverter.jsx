import React, { useState } from "react";

function TemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const convertToFahrenheit = (e) => {
    const value = e.target.value;
    setCelsius(value);
    if (value !== "") {
      const f = (Number(value) * 9) / 5 + 32;
      setFahrenheit(parseFloat(f.toFixed(2)));
    } else {
      setFahrenheit("");
    }
  };

  const convertToCelsius = (e) => {
    const value = e.target.value;
    setFahrenheit(value);
    if (value !== "") {
      const c = ((Number(value) - 32) * 5) / 9;
      setCelsius(parseFloat(c.toFixed(2)));
    } else {
      setCelsius("");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">🌡️ Temperature Converter</h2>
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Celsius (°C)</label>
          <input
            type="number"
            value={celsius}
            onChange={convertToFahrenheit}
            placeholder="e.g. 100"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-lg font-medium"
          />
        </div>
        <div className="flex justify-center items-center text-gray-400">
          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full font-medium text-gray-500">⇅ Real-time Sync</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Fahrenheit (°F)</label>
          <input
            type="number"
            value={fahrenheit}
            onChange={convertToCelsius}
            placeholder="e.g. 212"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-lg font-medium"
          />
        </div>
      </div>
    </div>
  );
}

export default TemperatureConverter;