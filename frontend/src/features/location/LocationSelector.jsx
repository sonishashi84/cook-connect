import { useState } from "react";
import { CITIES, BANGALORE_AREAS } from "../../constants/locations";
import { getCityFromCoordinates } from "./locationService";
import "./LocationSelector.css";


function LocationSelector({ onLocationSelect }) {
    const [city, setCity] = useState("");
    const [area, setArea] = useState("");
    const [detectingLocation, setDetectingLocation] = useState(false);
    const [locationError, setLocationError] = useState("");

    const handleDetectLocation = () => {
        setLocationError("");

        if (!navigator.geolocation) {
            setLocationError(
                "Location detection is not supported by your browser."
            );
            return;
        }

        setDetectingLocation(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;

                    const detectedCity = await getCityFromCoordinates(
                        latitude,
                        longitude
                    );

                    const normalizedCity = detectedCity
                        .trim()
                        .toLowerCase();

                    if (
                        normalizedCity === "bangalore" ||
                        normalizedCity === "bengaluru"
                    ) {
                        onLocationSelect({
                            city: "Bangalore",
                            area: "",
                        });
                    } else {
                        setLocationError(
                            `Detected city: ${detectedCity}. CookSetu currently supports Bangalore. Please select manually.`
                        );
                    }
                } catch {
                    setLocationError(
                        "Unable to identify your city. Please select manually."
                    );
                } finally {
                    setDetectingLocation(false);
                }
            },
            (error) => {
                if (error.code === 1) {
                    setLocationError(
                        "Location permission denied. Please select your location manually."
                    );
                } else {
                    setLocationError(
                        "Unable to detect your location. Please select manually."
                    );
                }

                setDetectingLocation(false);
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    };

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
                <button
                    type="button"
                    className="location-selector-detect"
                    onClick={handleDetectLocation}
                    disabled={detectingLocation}
                >
                    {detectingLocation
                        ? "Detecting location..."
                        : "Use my current location"}
                </button>
                <small className="location-selector-privacy">
                    Automatic detection shares your current coordinates
                    with BigDataCloud to identify your city.
                    You can also select your location manually.
                </small>
                {locationError && (
                    <div className="location-selector-error" role="alert">
                        {locationError}
                    </div>
                )}

                <div className="location-selector-divider">
                    OR
                </div>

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
                            disabled={detectingLocation}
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
                            disabled={!city || detectingLocation}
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
                        disabled={!city || detectingLocation}
                    >
                        Continue
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LocationSelector;