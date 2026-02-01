import { TodoContext } from './TodoContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage('todos', []);

  return (
    <TodoContext.Provider value={{ todos, setTodos }}>
      {children}
    </TodoContext.Provider>
  );
}
