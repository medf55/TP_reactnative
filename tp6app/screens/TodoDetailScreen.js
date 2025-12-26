import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import useTodoStore from "../store/useTodoStore";
import AppBar from "../components/AppBar";

export default function TodoDetailScreen({ route, navigation }) {
  const { id, title } = route.params;
  const removeTodo = useTodoStore(state => state.removeTodo);

  const handleDelete = () => {
    removeTodo(id);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <AppBar title="Détails de la tâche" />
      <View style={styles.content}>
        <Text style={styles.label}>ID:</Text>
        <Text style={styles.value}>{id}</Text>
        
        <Text style={styles.label}>Titre:</Text>
        <Text style={styles.value}>{title}</Text>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.buttonText}>Supprimer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    color: "#333",
  },
  value: {
    fontSize: 18,
    marginTop: 5,
    color: "#666",
  },
  deleteButton: {
    marginTop: 30,
    backgroundColor: "#d32f2f",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
