import { create } from 'zustand';

const useTodoStore = create((set) => ({
  todos: [
    { id: 1, title: "Faire les courses" },
    { id: 2, title: "Sortir le chien" },
    { id: 3, title: "Coder une app RN" },
  ],
  addTodo: (todo) => set((state) => ({ 
    todos: [...state.todos, todo] 
  })),
  removeTodo: (id) => set((state) => ({ 
    todos: state.todos.filter((t) => t.id !== id) 
  })),
}));

export default useTodoStore;
