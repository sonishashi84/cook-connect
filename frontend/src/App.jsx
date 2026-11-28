
import { useState } from "react";
import Register from "./features/auth/Register";
import Login from "./features/auth/Login";
import PostFeed from "./features/posts/PostFeed";
import "./App.css";

const AUTH_STORAGE_KEY = "cooksetu_auth";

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
  } catch (error) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return { user: null, token: null };
  }
}

function App() {
  const [page, setPage] = useState("feed");

  const [auth, setAuth] = useState(getStoredAuth);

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
      onLogin={() => setPage("login")}
      onRegister={() => setPage("register")}
      onLogout={handleLogout}
    />
  );
}

export default App;
