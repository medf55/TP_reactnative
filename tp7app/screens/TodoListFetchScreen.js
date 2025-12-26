import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { fetchTodosFetch } from '../services/api';
import { ThemeContext } from '../context/ThemeContext';

export default function TodoListFetchScreen() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await fetchTodosFetch();
      setTodos(data);
    } catch (error) {
      console.error('Erreur lors du chargement des todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === 'dark';

  if (loading) {
    return (
      <View style={[styles.container, isDark && styles.containerDark]}>
        <ActivityIndicator size="large" color={isDark ? '#fff' : '#0000ff'} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Text style={[styles.title, isDark && styles.textDark]}>
          Liste des Todos (API)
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

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.todoItem, isDark && styles.todoItemDark]}>
            <Text style={[styles.todoText, isDark && styles.textDark]}>
              {item.id}. {item.title}
            </Text>
            <Text style={[styles.todoStatus, isDark && styles.textDark]}>
              {item.completed ? '✅' : '⏳'}
            </Text>
          </View>
        )}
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
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  todoItemDark: {
    borderBottomColor: '#333',
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  todoStatus: {
    fontSize: 18,
    color: '#000',
  },
});
