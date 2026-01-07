import React from 'react';
import './ProfileHeader.css';
import logoLight from './assets/logo.png';
import logoDark from './assets/logo-dark.png';

function ProfileHeader({ theme, toggleTheme, onLogout }) {
    // Use the correct logo based on theme. 
    // Assuming 'theme' is 'light' or 'dark' string.
    const logoSrc = theme === 'dark' ? logoDark : logoLight;

    return (
        <div className="header">
            {/* Left: Logo */}
            <div className="header-left">
                <div className="header-logo" onClick={() => window.location.href = "/"}>
                    <img src={logoSrc} alt="HKRman Logo" />
                </div>
            </div>

            {/* Center: Search Bar */}
            <div className="header-center">
                <div className="search-bar">
                    {/* Simple unicode search icon */}
                    <span style={{ marginRight: '8px', opacity: 0.6 }}>🔍</span>
                    <input type="text" placeholder="Search HKRman" />
                </div>
            </div>

            {/* Right: Theme Toggle Switch */}
            <div className="header-right">
                <div className="theme-switch" onClick={toggleTheme} title="Toggle Dark Mode">
                    <div className="theme-switch-thumb">
                        {theme === 'dark' ? '🌙' : '☀️'}
                    </div>
                </div>
                {/* Logout Button */}
                {onLogout && (
                    <button
                        className="btn-logout"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                )}
            </div>
        </div>
    );
}

export default ProfileHeader;
