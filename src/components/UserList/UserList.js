import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserCard from '../UserCard/UserCard';
import SearchBar from '../SearchBar/SearchBar';
import Loading from '../Loading/Loading';
import './UserList.css';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Utilisation de useEffect pour récupérer les données
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // Utilisation d'Axios pour récupérer les données
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setFilteredUsers(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des utilisateurs');
        console.error('Erreur:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filtrer les utilisateurs en fonction du terme de recherche
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(listOfUser);
    } else {
      const filtered = listOfUser.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [searchTerm, listOfUser]);

  // Gérer la recherche
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  // Réinitialiser la recherche
  const handleResetSearch = () => {
    setSearchTerm('');
  };

  if (loading) {
    return <Loading message="Chargement des utilisateurs..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Une erreur est survenue</h2>
        <p>{error}</p>
        <button 
          className="retry-btn"
          onClick={() => window.location.reload()}
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h1>📱 Liste des Utilisateurs</h1>
        <p className="subtitle">Découvrez nos {listOfUser.length} utilisateurs</p>
        
        <SearchBar 
          onSearch={handleSearch}
          onReset={handleResetSearch}
          searchTerm={searchTerm}
        />
        
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-label">Total:</span>
            <span className="stat-value">{listOfUser.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Affichés:</span>
            <span className="stat-value">{filteredUsers.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Recherche:</span>
            <span className="stat-value">{searchTerm ? "Active" : "Inactive"}</span>
          </div>
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>Aucun utilisateur trouvé</h3>
          <p>Aucun utilisateur ne correspond à votre recherche "{searchTerm}"</p>
          <button 
            className="clear-search-btn"
            onClick={handleResetSearch}
          >
            Afficher tous les utilisateurs
          </button>
        </div>
      ) : (
        <>
          <div className="user-grid">
            {filteredUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
          
          <div className="pagination-info">
            <p>Affichage de {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''}</p>
          </div>
        </>
      )}

      <div className="api-info">
        <p>Données récupérées depuis l'API JSONPlaceholder</p>
        <a 
          href="https://jsonplaceholder.typicode.com/users" 
          target="_blank" 
          rel="noopener noreferrer"
          className="api-link"
        >
          🔗 Voir l'API source
        </a>
      </div>
    </div>
  );
};

export default UserList;