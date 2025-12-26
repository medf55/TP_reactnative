import * as SQLite from 'expo-sqlite';

// Initialiser la base de données
const db = SQLite.openDatabaseSync('todos.db');

/**
 * Initialise la base de données et crée la table todos si elle n'existe pas
 */
export const initDB = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL
      );
    `);
    console.log('Base de données initialisée avec succès');
  } catch (error) {
    console.error('Erreur lors de l\'initialisation de la base de données:', error);
    throw error;
  }
};

/**
 * Ajoute une tâche dans la base de données
 * @param {string} title - Titre de la tâche
 * @returns {object} Résultat de l'insertion
 */
export const addTodoOffline = (title) => {
  try {
    const result = db.runSync('INSERT INTO todos (title) VALUES (?)', [title]);
    console.log('Tâche ajoutée avec l\'ID:', result.lastInsertRowId);
    return result;
  } catch (error) {
    console.error('Erreur lors de l\'ajout de la tâche:', error);
    throw error;
  }
};

/**
 * Modifie une tâche existante
 * @param {number} id - ID de la tâche
 * @param {string} title - Nouveau titre
 * @returns {object} Résultat de la mise à jour
 */
export const updateTodoOffline = (id, title) => {
  try {
    const result = db.runSync('UPDATE todos SET title = ? WHERE id = ?', [title, id]);
    console.log('Tâche mise à jour:', id);
    return result;
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la tâche:', error);
    throw error;
  }
};

/**
 * Supprime une tâche de la base de données
 * @param {number} id - ID de la tâche à supprimer
 * @returns {object} Résultat de la suppression
 */
export const deleteTodoOffline = (id) => {
  try {
    const result = db.runSync('DELETE FROM todos WHERE id = ?', [id]);
    console.log('Tâche supprimée:', id);
    return result;
  } catch (error) {
    console.error('Erreur lors de la suppression de la tâche:', error);
    throw error;
  }
};

/**
 * Récupère toutes les tâches de la base de données
 * @returns {Array} Liste des tâches
 */
export const loadTodos = () => {
  try {
    const todos = db.getAllSync('SELECT * FROM todos ORDER BY id DESC');
    return todos;
  } catch (error) {
    console.error('Erreur lors du chargement des tâches:', error);
    throw error;
  }
};
