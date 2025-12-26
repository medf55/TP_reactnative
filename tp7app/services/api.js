import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Récupère les todos en utilisant axios
 * @returns {Promise<Array>} Liste des todos (limité à 10)
 */
export const fetchTodosAxios = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/todos?_limit=10`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des todos (axios):', error);
    throw error;
  }
};

/**
 * Récupère les todos en utilisant fetch natif
 * @returns {Promise<Array>} Liste des todos (limité à 10)
 */
export const fetchTodosFetch = async () => {
  try {
    const response = await fetch(`${BASE_URL}/todos?_limit=10`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des todos (fetch):', error);
    throw error;
  }
};
