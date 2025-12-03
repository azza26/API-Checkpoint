import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const api = {
  // Récupérer tous les utilisateurs
  getUsers: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users`);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
      throw error;
    }
  },

  // Récupérer un utilisateur spécifique
  getUser: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de l'utilisateur ${id}:`, error);
      throw error;
    }
  },

  // Récupérer les posts d'un utilisateur
  getUserPosts: async (userId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${userId}/posts`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération des posts de l'utilisateur ${userId}:`, error);
      throw error;
    }
  }
};