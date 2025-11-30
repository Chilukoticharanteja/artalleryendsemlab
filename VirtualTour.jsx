import React, { useState } from "react";

export default function VirtualTour({ artworks, onClose }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const currentArtwork = artworks[currentIndex];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % artworks.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + artworks.length) % artworks.length);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    // Auto-play functionality
    React.useEffect(() => {
        if (isPlaying) {
            const interval = setInterval(nextSlide, 3000); // Change slide every 3 seconds
            return () => clearInterval(interval);
        }
    }, [isPlaying, currentIndex]);

    return (
        <div className="tour-overlay">
            <div className="tour-container">
                <button className="tour-close" onClick={onClose}>×</button>

                <div className="tour-header">
                    <h2>Virtual Art Gallery Tour</h2>
                    <p>Artwork {currentIndex + 1} of {artworks.length}</p>
                </div>

                <div className="tour-main">
                    <button className="tour-nav tour-prev" onClick={prevSlide}>
                        ‹
                    </button>

                    <div className="tour-content">
                        <div className="tour-image-wrapper">
                            <img 
                                src={currentArtwork.imgURL} 
                                alt={currentArtwork.title}
                                className="tour-image"
                            />
                        </div>

                        <div className="tour-info">
                            <h3>{currentArtwork.title}</h3>
                            <p className="tour-artist">by {currentArtwork.artist}</p>
                            <p className="tour-description">{currentArtwork.description}</p>
                            <div className="tour-details">
                                <span><strong>Medium:</strong> {currentArtwork.medium}</span>
                                <span><strong>Year:</strong> {currentArtwork.year}</span>
                            </div>
                        </div>
                    </div>

                    <button className="tour-nav tour-next" onClick={nextSlide}>
                        ›
                    </button>
                </div>

                <div className="tour-controls">
                    <button 
                        className={`tour-play-btn ${isPlaying ? 'playing' : ''}`}
                        onClick={() => setIsPlaying(!isPlaying)}
                    >
                        {isPlaying ? '⏸ Pause' : '▶ Play Tour'}
                    </button>
                </div>

                <div className="tour-thumbnails">
                    {artworks.map((art, index) => (
                        <div
                            key={art.id}
                            className={`tour-thumbnail ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                        >
                            <img src={art.imgURL} alt={art.title} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
