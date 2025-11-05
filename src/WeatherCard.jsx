import React from "react";

const getConditionIcon = (condition) => {
  const text = condition.toLowerCase();
  if (text.includes("rain")) return "🌧️";
  if (text.includes("cloud")) return "☁️";
  if (text.includes("sun")) return "☀️";
  if (text.includes("haze") || text.includes("fog")) return "🌫️";
  if (text.includes("snow")) return "❄️";
  return "🌞";
};

const timeAgo = (iso) => {
  const diff = Math.floor((Date.now() - new Date(iso)) / 60000);
  return diff === 0 ? "just now" : `${diff} min ago`;
};

const WeatherCard = ({ card, onRemove }) => {
  return (
    <div className="weather-card">
      <div className="card-header">
        <h2>
          {card.city}, {card.country}
        </h2>
        <button className="remove-btn" onClick={onRemove}>
          ✕
        </button>
      </div>
      <div className="condition-icon">{getConditionIcon(card.condition)}</div>
      <div className="temperature">
        {Math.round(card.temperature || 0)} {card.unit}
      </div>
      <p className="condition-text">{card.condition}</p>
      <div className="details">
        <p>Feels like: {card.feelsLike || "-"} {card.unit}</p>
        <p>Humidity: {card.humidity || "-"}%</p>
        <p>Wind: {card.wind || "-"} km/h</p>
        <p className="updated">Updated {timeAgo(card.lastUpdated)}</p>
      </div>
    </div>
  );
};

export default WeatherCard;
