import React, { useState } from 'react';

const ArtistDashboard = ({ onNavigate }) => {
  const [selectedRole, setSelectedRole] = useState('Artist');
  const [showUploadMessage, setShowUploadMessage] = useState(false);

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
    // If you want to navigate based on role selection, you can add that here
  };

  const handleUploadClick = () => {
    // Navigate to the upload page
    onNavigate('upload-artwork');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Artist Panel</h1>
          <div className="relative w-40">
            <select
              value={selectedRole}
              onChange={handleRoleChange}
              className="block appearance-none w-full bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Artist">Artist</option>
              <option value="Buyer">Buyer</option>
              <option value="Admin">Admin</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-2xl p-8">
          <button
            onClick={handleUploadClick}
            className="text-blue-400 hover:text-blue-300 text-lg font-medium flex items-center mb-4"
          >
            <svg 
              className="w-6 h-6 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Upload Artwork
          </button>

          {showUploadMessage && (
            <div className="mt-4 p-3 bg-green-900 bg-opacity-50 text-green-300 rounded-lg">
              Artwork uploaded!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArtistDashboard;
