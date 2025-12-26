import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import AppBar from "../components/AppBar"; // 1. Import du composant

export default function TodoListScreen({ navigation }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ... (Votre code de chargement existant reste identique) ...
    console.log("Chargement des tâches...");
    setTimeout(() => {
      setTodos([
        { id: 1, title: "Faire les courses" },
        { id: 2, title: "Sortir le chien" },
        { id: 3, title: "Coder une app RN" },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 20 }}>Chargement...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* 2. Intégration de l'AppBar tout en haut [cite: 240] */}
      {/* Le titre doit être "Mes tâches" [cite: 239] */}
      <AppBar title="Mes tâches" /> 

      <View style={{ padding: 20, flex: 1 }}>
        {/* Note : J'ai retiré l'ancien <Text>Mes tâches</Text> car l'AppBar le remplace */}
        
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate("Details", { id: item.id, title: item.title })}
              style={{ padding: 15, borderBottomWidth: 1, borderBottomColor: "#ccc" }}
            >
              <Text style={{ fontSize: 18 }}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}