
import { useState } from "react";
import Register from "./features/auth/Register";
import Login from "./features/auth/Login";
import PostFeed from "./features/posts/PostFeed";
import LocationSelector from "./features/location/LocationSelector";
import "./App.css";

const AUTH_STORAGE_KEY = "cooksetu_auth";
const LOCATION_STORAGE_KEY = "cooksetu_location";

function getStoredAuth() {
  try {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!storedAuth) {
      return { user: null, token: null };
    }

    const authData = JSON.parse(storedAuth);

    if (!authData.user || !authData.token) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return { user: null, token: null };
    }

    return authData;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return { user: null, token: null };
  }
}

function getStoredLocation() {
  try {
    const storedLocation = localStorage.getItem(
      LOCATION_STORAGE_KEY
    );

    if (!storedLocation) return null;

    const location = JSON.parse(storedLocation);

    if (!location?.city) {
      localStorage.removeItem(LOCATION_STORAGE_KEY);
      return null;
    }

    return location;
  } catch {
    localStorage.removeItem(LOCATION_STORAGE_KEY);
    return null;
  }
}

function App() {
  const [page, setPage] = useState("feed");

  const [auth, setAuth] = useState(getStoredAuth);
  const [location, setLocation] = useState(getStoredLocation);

  const { user, token } = auth;

  const handleLogin = (data) => {
    const authData = {
      user: data.user,
      token: data.token,
    };

    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify(authData)
    );

    setAuth(authData);
    setPage("feed");
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);

    setAuth({
      user: null,
      token: null,
    });

    setPage("feed");
  };

  const handleLocationSelect = (selectedLocation) => {
    localStorage.setItem(
      LOCATION_STORAGE_KEY,
      JSON.stringify(selectedLocation)
    );

    setLocation(selectedLocation);
  };

  if (!location) {
    return (
      <LocationSelector
        onLocationSelect={handleLocationSelect}
      />
    );
  }

  if (page === "register") {
    return (
      <Register
        onShowLogin={() => setPage("login")}
        onShowFeed={() => setPage("feed")}
      />
    );
  }

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onShowRegister={() => setPage("register")}
        onShowFeed={() => setPage("feed")}
      />
    );
  }

  return (
    <PostFeed
      user={user}
      token={token}
      location={location}
      onLogin={() => setPage("login")}
      onRegister={() => setPage("register")}
      onLogout={handleLogout}
    />
  );
}

export default App;
