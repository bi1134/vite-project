import { useState, useEffect } from "react";
import Card from "./Card";
import Header from "./Header";
import MagicBento from "./components/MagicBento";

function App() {
  // Theme state: default to light
  const [theme, setTheme] = useState('light');

  // Toggle handler
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Effect to apply theme class to body/data attribute
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <div style={{ paddingTop: '20px' }}>
        <Card />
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
export default App
