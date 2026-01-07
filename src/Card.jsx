import { useState, useRef } from "react";
import { Plus, Pen } from "lucide-react";
import "./Card.css";
// You can keep a default image or start null
import defaultProfile from "./assets/penishead.jpg";

function Card({ user }) {
    // State for user info
    // Use user.name if available, fallback to "Your Name"
    const [name] = useState(user?.name || "Your Name");
    const [followers] = useState(120); // Example count

    // State for images
    const [profilePic, setProfilePic] = useState(defaultProfile);
    const [coverPic, setCoverPic] = useState(null);

    // Refs for file inputs
    const profileInputRef = useRef(null);
    const coverInputRef = useRef(null);

    // Handlers
    const handleProfileClick = () => {
        profileInputRef.current.click();
    };

    const handleCoverClick = () => {
        coverInputRef.current.click();
    };

    const handleFileChange = (event, setter) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setter(imageUrl);
        }
    };

    // Placeholder actions
    const handleReels = () => alert("Open Reels!");
    const handleEditInfo = () => alert("Edit Info!");

    return (
        <div className="profile-card">
            {/* Cover Section */}
            <div className="cover-container">
                {coverPic && <img src={coverPic} alt="Cover" className="cover-image" />}

                <button className="add-cover-btn" onClick={handleCoverClick}>
                    <span role="img" aria-label="camera">📷</span>
                    {coverPic ? "Edit cover photo" : "Add cover photo"}
                </button>
                <input
                    type="file"
                    ref={coverInputRef}
                    style={{ display: "none" }}
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, setCoverPic)}
                />
            </div>

            {/* Profile Info Section */}
            <div className="profile-info-container">
                <div className="left-section">
                    {/* Profile Picture */}
                    <div className="profile-pic-wrapper" onClick={handleProfileClick}>
                        <div className="profile-pic-container">
                            <img src={profilePic || "https://via.placeholder.com/168"} alt="Profile" />
                        </div>
                        <div className="profile-cam-icon">
                            📷
                        </div>
                        <input
                            type="file"
                            ref={profileInputRef}
                            style={{ display: "none" }}
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setProfilePic)}
                        />
                    </div>

                    {/* Name & Followers */}
                    <div className="name-followers">
                        <h1 className="user-name">{name}</h1>
                        <p className="follower-count">{followers} followers</p>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="action-buttons">
                    <button className="btn btn-primary" onClick={handleReels}>
                        <Plus size={16} strokeWidth={3} /> Reels
                    </button>
                    <button className="btn btn-secondary" onClick={handleEditInfo}>
                        <Pen size={16} strokeWidth={3} /> Edit profile
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Card;
