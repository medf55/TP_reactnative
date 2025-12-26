import { NavigationContainer } from "@react-navigation/native";
import AuthProvider, { AuthContext } from "./context/AuthContext";
import MainTabs from "./navigation/MainTabs";
import LoginScreen from "./screens/LoginScreen";
import { useContext } from "react";

function RootNavigator() {
  const { user } = useContext(AuthContext);
  return user ? <MainTabs /> : <LoginScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}