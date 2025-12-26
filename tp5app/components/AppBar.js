import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext"; // Import du contexte pour le logout

export default function AppBar({ title }) { // Reçoit le titre via les props [cite: 234]
  const { logout } = useContext(AuthContext); // Récupère la fonction logout [cite: 237]

  return (
    <View style={styles.container}>
      {/* Affiche le titre à gauche */}
      <Text style={styles.title}>{title}</Text> 
      
      {/* Affiche le bouton Logout à droite [cite: 236] */}
      <Button title="Logout" color="#ff5c5c" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", // Aligne les éléments horizontalement
    justifyContent: "space-between", // Espace entre le titre et le bouton
    alignItems: "center",
    height: 60,
    paddingHorizontal: 15,
    backgroundColor: "#f8f8f8",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginTop: 30, // Marge pour éviter la barre de statut (si pas de SafeAreaView)
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});