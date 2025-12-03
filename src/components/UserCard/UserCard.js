import React, { useState } from 'react';
import './UserCard.css';

const UserCard = ({ user }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <div className={`user-card ${expanded ? 'expanded' : ''}`}>
      <div className="user-card-header" onClick={toggleExpand}>
        <div className="user-avatar">
          <span className="avatar-icon">👤</span>
        </div>
        <div className="user-info">
          <h3 className="user-name">{user.name}</h3>
          <p className="user-username">@{user.username}</p>
        </div>
        <div className="expand-icon">
          {expanded ? '▼' : '▶'}
        </div>
      </div>

      <div className="user-card-body">
        <div className="contact-info">
          <div className="info-item">
            <span className="info-label">📧 Email:</span>
            <a href={`mailto:${user.email}`} className="info-value">{user.email}</a>
          </div>
          <div className="info-item">
            <span className="info-label">📱 Téléphone:</span>
            <span className="info-value">{user.phone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">🌐 Site web:</span>
            <a 
              href={`http://${user.website}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="info-value"
            >
              {user.website}
            </a>
          </div>
        </div>

        {expanded && (
          <div className="additional-info">
            <div className="info-section">
              <h4>🏢 Entreprise</h4>
              <p><strong>Nom:</strong> {user.company.name}</p>
              <p><strong>Slogan:</strong> "{user.company.catchPhrase}"</p>
              <p><strong>Domaine:</strong> {user.company.bs}</p>
            </div>

            <div className="info-section">
              <h4>📍 Adresse</h4>
              <p>{user.address.street}, {user.address.suite}</p>
              <p>{user.address.city}, {user.address.zipcode}</p>
              <p><em>Coordonnées: {user.address.geo.lat}, {user.address.geo.lng}</em></p>
            </div>

            <div className="user-actions">
              <a 
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn"
              >
                🌐 Visiter le site
              </a>
              <a 
                href={`mailto:${user.email}`}
                className="action-btn"
              >
                📧 Envoyer un email
              </a>
            </div>
          </div>
        )}

        <div className="user-id">
          <span className="id-badge">ID: {user.id}</span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
