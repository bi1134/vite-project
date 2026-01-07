import { useState, useEffect } from "react";
import Card from "./Card";
import ProfileHeader from "./ProfileHeader";
import MagicBento from "./components/MagicBento";
import "./index.css";

function ProfilePage({ user, onLogout }) {
  // Theme state: default to light
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  // Toggle handler
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Effect to apply theme class to body/data attribute
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div>
      <ProfileHeader
        theme={theme}
        setTheme={setTheme}
        toggleTheme={toggleTheme}
        onLogout={onLogout}
      />
      <div style={{ paddingTop: '20px' }}>
        <Card user={user} />
        <div style={{ marginTop: '20px' }}>
          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor={theme === 'dark' ? "132, 0, 255" : "59, 130, 246"}
          />
        </div>
      </div>
    </div>
  );
}
export default ProfilePage
