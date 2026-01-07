import { useState } from "react";
import LoginHeader from "./components/LoginHeader";
import Login from "./components/Login";
import Register from "./components/Register";
import "./Login.css";

export default function LoginPage({ onLoginSuccess }) {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isRegister, setIsRegister] = useState(false);

    const handleLogin = (email, password) => {
        // Guest Auth Logic
        if (email === "test@example.com" && password === "password") {
            onLoginSuccess({ name: "Guest User", email });
        } else {
            // Check against stored registered user (simulated)
            const storedUser = localStorage.getItem("registeredUser");
            if (storedUser) {
                const user = JSON.parse(storedUser);
                if (user.email === email && user.password === password) {
                    onLoginSuccess({ name: user.name, email: user.email });
                    return;
                }
            }
            alert("Invalid credentials! Try test@example.com / password");
        }
    };

    const handleRegister = (username, email, password) => {
        // Simulate registration
        const newUser = { name: username, email, password };
        localStorage.setItem("registeredUser", JSON.stringify(newUser));
        alert("Registration successful! Please log in.");
        setIsRegister(false);
    };

    return (
        <div className="login-container">
            <LoginHeader onLoginClick={() => setIsPopupOpen(true)} />

            <div
                className={`wrapper ${isPopupOpen ? "active-popup" : ""} ${isRegister ? "active" : ""}`}
            >
                <span
                    className="icon-close"
                    onClick={() => {
                        setIsPopupOpen(false);
                        setIsRegister(false);
                    }}
                >
                    ✖
                </span>

                {isRegister ? (
                    <Register
                        onSwitchToLogin={() => setIsRegister(false)}
                        onSubmit={handleRegister}
                    />
                ) : (
                    <Login
                        onSwitchToRegister={() => setIsRegister(true)}
                        onSubmit={handleLogin}
                    />
                )}
            </div>
        </div>
    );
}
