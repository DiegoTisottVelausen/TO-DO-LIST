import { useState } from 'react';
import { TodoProvider } from './context/TodoProvider';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';

function App() {
  const [filter, setFilter] = useState('all');

  return (
    <TodoProvider>
      <h1>Todo React Avançado</h1>
      <TodoForm />
      <TodoFilters filter={filter} setFilter={setFilter} />
      <TodoList filter={filter} />
    </TodoProvider>
  );
}

export default App;
