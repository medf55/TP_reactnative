# TP 6 - Application React Native

Application React Native complète avec authentification, navigation et gestion d'état avec Zustand.

## 🚀 Fonctionnalités

- ✅ **Authentification** avec Context API
- ✅ **Navigation Bottom Tabs** avec icônes (Accueil, Compteur, Tâches)
- ✅ **Navigation Stack** pour les détails des tâches
- ✅ **Gestion d'état avec Zustand** (compteur et todos)
- ✅ **Compteur interactif** (incrémenter, décrémenter, reset)
- ✅ **Liste de tâches** avec suppression

## 📱 Structure

```
screens/
  - LoginScreen.js        # Écran de connexion
  - HomeScreen.js         # Écran d'accueil
  - CounterScreen.js      # Compteur avec Zustand
  - TodoListScreen.js     # Liste des tâches
  - TodoDetailScreen.js   # Détails d'une tâche

navigation/
  - MainTabs.js          # Navigation par onglets
  - TodoStack.js         # Stack pour les tâches

store/
  - useCounterStore.js   # Store Zustand pour le compteur
  - useTodoStore.js      # Store Zustand pour les todos

context/
  - AuthContext.js       # Context d'authentification

components/
  - AppBar.js           # Composant de barre d'application
```

## 🛠️ Technologies

- React Native + Expo
- React Navigation (Bottom Tabs + Stack)
- Zustand (gestion d'état)
- Context API (authentification)
- Expo Vector Icons

## 📦 Installation

```bash
npm install
```

## ▶️ Lancement

```bash
npm start
```

## 📝 Utilisation

1. **Connexion** : Entrez un nom d'utilisateur pour vous connecter
2. **Accueil** : Page d'accueil avec message de bienvenue
3. **Compteur** : Utilisez les boutons +, -, et Reset
4. **Tâches** : 
   - Voir la liste des tâches
   - Cliquer sur une tâche pour voir les détails
   - Supprimer une tâche depuis les détails
