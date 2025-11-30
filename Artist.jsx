import React, { useState } from "react";
export default function Artist() {
    const [uploaded, setUploaded] = useState(false);
    return (
        <div>
            <h2>Artist Panel</h2>
            <button onClick={() => setUploaded(true)}>Upload Artwork</button>
            {uploaded && <p>Artwork uploaded!</p>}
        </div>
    );
}
