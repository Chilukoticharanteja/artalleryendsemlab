import React, { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ArtistDashboard from "./pages/ArtistDashboard";
import UploadArtwork from "./pages/UploadArtwork";
import Toast from "./components/Toast";

export default function App() {
    const [currentPage, setCurrentPage] = useState("home");
    const [user, setUser] = useState(null);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = "success") => {
        setToast({ message, type });
    };

    const hideToast = () => {
        setToast(null);
    };

    const handleLogin = (userData) => {
        setUser(userData);
        setCurrentPage("home");
        showToast(`Welcome back, ${userData.name}! You have successfully logged in.`, "success");
    };

    const handleSignup = (userData) => {
        setUser(userData);
        setCurrentPage("home");
        showToast(`Account created successfully! Welcome to Artisan Gallery, ${userData.name}!`, "success");
    };

    const handleLogout = () => {
        showToast(`Goodbye, ${user.name}! You have been logged out.`, "info");
        setUser(null);
        setCurrentPage("home");
    };

    return (
        <div className="app">
            {toast && (
                <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={hideToast} 
                />
            )}

            {currentPage === "home" && (
                <Home 
                    user={user} 
                    onNavigate={setCurrentPage} 
                    onLogout={handleLogout} 
                />
            )}
            {currentPage === "login" && (
                <Login 
                    onNavigate={setCurrentPage} 
                    onLogin={handleLogin}
                    showToast={showToast}
                />
            )}
            {currentPage === "signup" && (
                <Signup 
                    onNavigate={setCurrentPage} 
                    onSignup={handleSignup}
                    showToast={showToast}
                />
            )}
            {currentPage === "artist" && (
                <ArtistDashboard 
                    onNavigate={setCurrentPage}
                />
            )}
            {currentPage === "upload-artwork" && (
                <UploadArtwork 
                    onNavigate={setCurrentPage}
                />
            )}
        </div>
    );
}
