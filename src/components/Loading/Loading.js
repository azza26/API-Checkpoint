import React from 'react';
import './Loading.css';

const Loading = ({ message = 'Chargement...' }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner-circle"></div>
        <div className="spinner-circle"></div>
        <div className="spinner-circle"></div>
      </div>
      <h2 className="loading-message">{message}</h2>
      <p className="loading-subtitle">Veuillez patienter pendant le chargement des données...</p>
      <div className="loading-progress">
        <div className="progress-bar"></div>
      </div>
    </div>
  );
};

export default Loading;