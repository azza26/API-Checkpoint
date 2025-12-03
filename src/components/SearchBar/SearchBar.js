import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onReset, searchTerm }) => {
  const [inputValue, setInputValue] = useState(searchTerm);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    onSearch(value);
  };

  const handleReset = () => {
    setInputValue('');
    onReset();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Rechercher par nom, email, username ou entreprise..."
            value={inputValue}
            onChange={handleInputChange}
            className="search-input"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleReset}
              className="clear-btn"
            >
              ✕
            </button>
          )}
        </div>
        
        <button type="submit" className="search-btn">
          Rechercher
        </button>
      </form>
      
      <div className="search-tips">
        <p className="tips-title">💡 Conseils de recherche:</p>
        <ul className="tips-list">
          <li>Nom: "Leanne Graham"</li>
          <li>Email: "Sincere@april.biz"</li>
          <li>Username: "Bret"</li>
          <li>Entreprise: "Romaguera-Crona"</li>
        </ul>
      </div>
    </div>
  );
};

export default SearchBar;