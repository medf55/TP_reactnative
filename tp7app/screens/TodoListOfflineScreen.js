import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import {
  loadTodos,
  addTodoOffline,
  updateTodoOffline,
  deleteTodoOffline,
} from '../services/database';
import { ThemeContext } from '../context/ThemeContext';

export default function TodoListOfflineScreen() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    refreshTodos();
  }, []);

  const refreshTodos = () => {
    try {
      const data = loadTodos();
      setTodos(data);
    } catch (error) {
      console.error('Erreur lors du chargement des tâches:', error);
    }
  };

  const handleAddOrUpdate = () => {
    if (inputText.trim() === '') {
      Alert.alert('Erreur', 'Veuillez entrer une tâche');
      return;
    }

    try {
      if (editingId) {
        // Mode édition
        updateTodoOffline(editingId, inputText);
        Alert.alert('Succès', 'Tâche modifiée');
        setEditingId(null);
      } else {
        // Mode ajout
        addTodoOffline(inputText);
        Alert.alert('Succès', 'Tâche ajoutée');
      }
      setInputText('');
      refreshTodos();
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  const handleEdit = (item) => {
    setInputText(item.title);
    setEditingId(item.id);
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Confirmation',
      'Voulez-vous vraiment supprimer cette tâche ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            try {
              deleteTodoOffline(id);
              refreshTodos();
              Alert.alert('Succès', 'Tâche supprimée');
            } catch (error) {
              Alert.alert('Erreur', error.message);
            }
          },
        },
      ]
    );
  };

  const handleCancel = () => {
    setInputText('');
    setEditingId(null);
  };

  const isDark = theme === 'dark';

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Text style={[styles.title, isDark && styles.textDark]}>
          Todos Hors Ligne (SQLite)
        </Text>
        <TouchableOpacity
          style={[styles.themeButton, isDark && styles.themeButtonDark]}
          onPress={toggleTheme}
        >
          <Text style={[styles.buttonText, isDark && styles.textDark]}>
            {isDark ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, isDark && styles.inputDark]}
          placeholder={editingId ? 'Modifier la tâche...' : 'Ajouter une tâche...'}
          placeholderTextColor={isDark ? '#999' : '#666'}
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity
          style={[styles.addButton, isDark && styles.addButtonDark]}
          onPress={handleAddOrUpdate}
        >
          <Text style={styles.addButtonText}>
            {editingId ? '✓ Modifier' : '+ Ajouter'}
          </Text>
        </TouchableOpacity>
        {editingId && (
          <TouchableOpacity
            style={[styles.cancelButton, isDark && styles.cancelButtonDark]}
            onPress={handleCancel}
          >
            <Text style={styles.cancelButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.todoItem, isDark && styles.todoItemDark]}>
            <Text style={[styles.todoText, isDark && styles.textDark]}>
              {item.title}
            </Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.editButton, isDark && styles.editButtonDark]}
                onPress={() => handleEdit(item)}
              >
                <Text style={styles.editButtonText}>✏️ Modifier</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.deleteButton, isDark && styles.deleteButtonDark]}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>🗑️ Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, isDark && styles.textDark]}>
              Aucune tâche. Ajoutez-en une !
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  textDark: {
    color: '#fff',
  },
  themeButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  themeButtonDark: {
    backgroundColor: '#1e90ff',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10,
    color: '#000',
  },
  inputDark: {
    backgroundColor: '#1e1e1e',
    borderColor: '#333',
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
  },
  addButtonDark: {
    backgroundColor: '#20c997',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    padding: 12,
    borderRadius: 8,
    marginLeft: 5,
  },
  cancelButtonDark: {
    backgroundColor: '#495057',
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  todoItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  todoItemDark: {
    borderBottomColor: '#333',
  },
  todoText: {
    fontSize: 16,
    color: '#000',
    marginBottom: 10,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    backgroundColor: '#ffc107',
    padding: 8,
    borderRadius: 6,
    flex: 1,
  },
  editButtonDark: {
    backgroundColor: '#ffb300',
  },
  editButtonText: {
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    padding: 8,
    borderRadius: 6,
    flex: 1,
  },
  deleteButtonDark: {
    backgroundColor: '#c82333',
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
