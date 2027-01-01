const REVERSE_GEOCODING_URL =
  "https://api.bigdatacloud.net/data/reverse-geocode-client";

export async function getCityFromCoordinates(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: "en",
  });

  const response = await fetch(
    `${REVERSE_GEOCODING_URL}?${params.toString()}`,
    {
      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to identify your city.");
  }

  const data = await response.json();

  const city = data.city || data.locality;

  if (!city) {
    throw new Error("City could not be identified.");
  }

  return city;
}