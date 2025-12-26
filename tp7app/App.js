import React, { useState, useEffect, useContext } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import { initDB } from './services/database';
import TodoListOfflineScreen from './screens/TodoListOfflineScreen';
// import TodoListFetchScreen from './screens/TodoListFetchScreen';

function AppContent() {
  const [dbReady, setDbReady] = useState(false);
  const { theme, loading: themeLoading } = useContext(ThemeContext);

  useEffect(() => {
    initializeDatabase();
  }, []);

  const initializeDatabase = async () => {
    try {
      initDB();
      setDbReady(true);
    } catch (error) {
      console.error('Erreur lors de l\'initialisation de la base de données:', error);
    }
  };

  const isDark = theme === 'dark';

  if (themeLoading || !dbReady) {
    return (
      <View style={[styles.loaderContainer, isDark && styles.loaderContainerDark]}>
        <ActivityIndicator size="large" color={isDark ? '#fff' : '#0000ff'} />
        <Text style={[styles.loaderText, isDark && styles.loaderTextDark]}>
          Initialisation...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <TodoListOfflineScreen />
      {/* Décommentez la ligne ci-dessous pour utiliser l'écran API */}
      {/* <TodoListFetchScreen /> */}
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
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
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loaderContainerDark: {
    backgroundColor: '#121212',
  },
  loaderText: {
    marginTop: 15,
    fontSize: 16,
    color: '#000',
  },
  loaderTextDark: {
    color: '#fff',
  },
});
