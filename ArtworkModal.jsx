import React from "react";

export default function ArtworkModal({ artwork, onClose }) {
    if (!artwork) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>
                
                <div className="modal-body">
                    <div className="modal-image">
                        <img src={artwork.imgURL} alt={artwork.title} />
                    </div>
                    
                    <div className="modal-details">
                        <h2 className="modal-title">{artwork.title}</h2>
                        <p className="modal-artist">by {artwork.artist}</p>
                        
                        <div className="modal-price">
                            <span className="price-label">Price:</span>
                            <span className="price-value">₹{artwork.price.toLocaleString('en-IN')}</span>
                        </div>
                        
                        <div className="modal-description">
                            <h3>Description</h3>
                            <p>{artwork.description}</p>
                        </div>
                        
                        <div className="modal-history">
                            <h3>Cultural History</h3>
                            <p>{artwork.history}</p>
                        </div>
                        
                        <div className="modal-specs">
                            <div className="spec-item">
                                <span className="spec-label">Medium:</span>
                                <span className="spec-value">{artwork.medium}</span>
                            </div>
                            <div className="spec-item">
                                <span className="spec-label">Dimensions:</span>
                                <span className="spec-value">{artwork.dimensions}</span>
                            </div>
                            <div className="spec-item">
                                <span className="spec-label">Year:</span>
                                <span className="spec-value">{artwork.year}</span>
                            </div>
                        </div>
                        
                        <div className="modal-actions">
                            <button className="btn-purchase" onClick={() => alert('Purchase feature coming soon!')}>
                                Purchase Now
                            </button>
                            <button className="btn-inquiry" onClick={() => alert('Inquiry feature coming soon!')}>
                                Make Inquiry
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
