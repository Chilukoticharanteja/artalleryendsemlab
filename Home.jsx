import React, { useState } from "react";
import { artworks, roles } from "../data";
import Admin from "../roles/Admin";
import Artist from "../roles/Artist";
import Visitor from "../roles/Visitor";
import Curator from "../roles/Curator";
import ArtworkModal from "../components/ArtworkModal";
import VirtualTour from "../components/VirtualTour";

export default function Home({ user, onNavigate, onLogout }) {
    const [role, setRole] = useState("Visitor");
    const [showRolePanel, setShowRolePanel] = useState(false);
    const [selectedArtwork, setSelectedArtwork] = useState(null);
    const [showTour, setShowTour] = useState(false);  // ADD THIS

    const handleArtworkClick = (artwork) => {
        setSelectedArtwork(artwork);
    };

    const closeModal = () => {
        setSelectedArtwork(null);
    };

    const startTour = () => {  // ADD THIS
        setShowTour(true);
    };

    const closeTour = () => {  // ADD THIS
        setShowTour(false);
    };

    return (
        <>
            {/* Header/Navbar */}
            <header className="navbar">
                <div className="nav-left">
                    <div className="logo-icon">
                        <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                        </svg>
                    </div>
                    <div className="brand">
                        <h1 className="brand-title">Artisan Gallery</h1>
                        <p className="brand-subtitle">Virtual Art Experience</p>
                    </div>
                </div>
                <div className="nav-right">
                    {user ? (
                        <>
                            <span className="user-welcome">Welcome, {user.name}!</span>
                            <button className="nav-btn" onClick={onLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <button className="nav-btn" onClick={() => onNavigate("login")}>Login</button>
                            <button className="nav-btn" onClick={() => onNavigate("signup")}>Sign up</button>
                        </>
                    )}
                    <button className="tour-btn" onClick={startTour}>  {/* UPDATE THIS */}
                        <span className="play-icon">▶</span>
                        Start Virtual Tour
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Discover Masterpieces<br/>
                        From Around the World
                    </h1>
                    <p className="hero-description">
                        Explore our curated collection of iconic artworks spanning centuries of cultural 
                        heritage. Immerse yourself in the stories, techniques, and historical contexts that 
                        shaped these magnificent pieces.
                    </p>
                    <div className="stats">
                        <div className="stat-item">
                            <div className="stat-number">150+</div>
                            <div className="stat-label">Artworks</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">50+</div>
                            <div className="stat-label">Artists</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">5</div>
                            <div className="stat-label">Galleries</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Role Selection (Admin Panel) */}
            {user && (
                <section className="role-section">
                    <button className="toggle-role-btn" onClick={() => setShowRolePanel(!showRolePanel)}>
                        {showRolePanel ? 'Hide' : 'Show'} Role Management Panel
                    </button>
                    
                    {showRolePanel && (
                        <div className="role-panel">
                            <label>Select Role: </label>
                            <select value={role} onChange={e => setRole(e.target.value)}>
                                {Object.keys(roles).map(r => (
                                    <option key={r} value={r}>{r}</option>
                                ))}
                            </select>
                            <div className="role-content">
                                {role === "Admin" && <Admin />}
                                {role === "Artist" && <Artist />}
                                {role === "Visitor" && <Visitor />}
                                {role === "Curator" && <Curator />}
                            </div>
                        </div>
                    )}
                </section>
            )}

            {/* Featured Artworks Gallery */}
            <section className="gallery-section">
                <h2 className="section-title">Featured Artworks</h2>
                <div className="gallery">
                    {artworks.map(art => (
                        <div key={art.id} className="art-card" onClick={() => handleArtworkClick(art)}>
                            <div className="art-image-wrapper">
                                <img src={art.imgURL} alt={art.title} />
                                <div className="art-overlay">
                                    <span className="view-details">View Details</span>
                                </div>
                            </div>
                            <div className="art-info">
                                <h3>{art.title}</h3>
                                <p className="art-artist">{art.artist}</p>
                                <p>{art.description}</p>
                                <div className="art-price">₹{art.price.toLocaleString('en-IN')}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Artwork Modal */}
            {selectedArtwork && (
                <ArtworkModal artwork={selectedArtwork} onClose={closeModal} />
            )}

            {/* Virtual Tour */}
            {showTour && (  // ADD THIS
                <VirtualTour artworks={artworks} onClose={closeTour} />
            )}
        </>
    );
}
