import { createDrawerNavigator } from "@react-navigation/drawer";
import TodoStack from "./TodoStack";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Drawer = createDrawerNavigator();

function CustomDrawerContent({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={styles.drawerContainer}>
      <View style={styles.userInfo}>
        <Text style={styles.username}>Bonjour, {user?.name}</Text>
      </View>
      <TouchableOpacity
        style={styles.drawerItem}
        onPress={() => navigation.navigate("Todos")}
      >
        <Text style={styles.drawerItemText}>Mes tâches</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="Todos" component={TodoStack} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    paddingTop: 50,
  },
  userInfo: {
    padding: 20,
    backgroundColor: "#6200ee",
    marginBottom: 20,
  },
  username: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  drawerItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  drawerItemText: {
    fontSize: 16,
    color: "#333",
  },
  logoutButton: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#d32f2f",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
