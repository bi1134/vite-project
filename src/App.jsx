import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ProfilePage from "./ProfilePage";
import LoginPage from "./LoginPage";

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (userData) => {
    setUser(userData);
    navigate("/profile");
  };

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={!user ? <LoginPage onLoginSuccess={handleLogin} /> : <Navigate to="/profile" />}
      />
      <Route
        path="/profile"
        element={user ? <ProfilePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route path="*" element={<Navigate to={user ? "/profile" : "/login"} />} />
    </Routes>
  );
}

export default App;
