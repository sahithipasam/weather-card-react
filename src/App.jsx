import React, { useState, useEffect } from "react";
import WeatherCard from "./WeatherCard";
import "./App.css";

const App = () => {
  const [form, setForm] = useState({
    city: "",
    country: "",
    unit: "°C",
    temperature: "",
    feelsLike: "",
    condition: "",
    humidity: "",
    wind: "",
  });

  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("weatherCards");
    return saved ? JSON.parse(saved) : [];
  });

  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("weatherCards", JSON.stringify(cards));
  }, [cards]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = () => {
    if (!form.city.trim()) {
      setError("City name is required.");
      return;
    }
    if (
      (form.temperature && isNaN(form.temperature)) ||
      (form.feelsLike && isNaN(form.feelsLike)) ||
      (form.humidity && isNaN(form.humidity)) ||
      (form.wind && isNaN(form.wind))
    ) {
      setError("Please enter valid numbers.");
      return;
    }

    const newCard = {
      ...form,
      id: Date.now(),
      lastUpdated: new Date().toISOString(),
    };
    setCards([...cards, newCard]);
    setForm({
      city: "",
      country: "",
      unit: "°C",
      temperature: "",
      feelsLike: "",
      condition: "",
      humidity: "",
      wind: "",
    });
    setError("");
  };

  const handleRemove = (id) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all cards?")) {
      setCards([]);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title"> Weather Cards</h1>

      <div className="form-container">
        <div className="form-group">
          <label>City*</label>
          <input name="city" value={form.city} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Country</label>
          <input name="country" value={form.country} onChange={handleChange} />
        </div>
        <div className="form-group small">
          <label>Unit</label>
          <select name="unit" value={form.unit} onChange={handleChange}>
            <option value="°C">°C</option>
            <option value="°F">°F</option>
          </select>
        </div>
        <div className="form-group">
          <label>Temperature</label>
          <input
            name="temperature"
            value={form.temperature}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Feels Like</label>
          <input
            name="feelsLike"
            value={form.feelsLike}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Condition</label>
          <input
            name="condition"
            value={form.condition}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Humidity %</label>
          <input name="humidity" value={form.humidity} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Wind (km/h)</label>
          <input name="wind" value={form.wind} onChange={handleChange} />
        </div>
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleClearAll} className="clear-btn">
          Clear All
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="cards-grid">
        {cards.map((card) => (
          <WeatherCard
            key={card.id}
            card={card}
            onRemove={() => handleRemove(card.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
