import { useState } from "react";
import { CITIES, BANGALORE_AREAS } from "../../constants/locations";
import "./LocationSelector.css";

function LocationSelector({ onLocationSelect }) {
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!city) return;

    onLocationSelect({ city, area });
  };

  return (
    <div className="location-selector-page">
      <div className="location-selector-card">
        <h1>CookSetu</h1>

        <h2>Select your location</h2>

        <p>Find cooks and cooking requirements in your area.</p>

        <form onSubmit={handleSubmit}>
          <div className="location-selector-field">
            <label htmlFor="location-city">City</label>

            <select
              id="location-city"
              value={city}
              onChange={(event) => {
                setCity(event.target.value);
                setArea("");
              }}
              required
            >
              <option value="">Select city</option>

              {CITIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="location-selector-field">
            <label htmlFor="location-area">
              Area / Locality (optional)
            </label>

            <select
              id="location-area"
              value={area}
              onChange={(event) => setArea(event.target.value)}
              disabled={!city}
            >
              <option value="">All areas</option>

              {city === "Bangalore" &&
                BANGALORE_AREAS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>
          </div>

          <button
            className="location-selector-submit"
            type="submit"
            disabled={!city}
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default LocationSelector;