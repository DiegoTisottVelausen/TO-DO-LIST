import { useMemo, useCallback } from 'react';
import { useTodo } from '../hooks/useTodo';
import TodoItem from './TodoItem';

function TodoList({ filter }) {
  const { todos, setTodos } = useTodo();

  const toggleTodo = useCallback(
    (id) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      );
    },
    [setTodos]
  );

  const removeTodo = useCallback(
    (id) => {
      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.id !== id)
      );
    },
    [setTodos]
  );

  const filteredTodos = useMemo(() => {
    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }

    if (filter === 'pending') {
      return todos.filter((todo) => !todo.completed);
    }

    return todos;
  }, [todos, filter]);

  if (filteredTodos.length === 0) {
    return <p>Nenhuma tarefa encontrada</p>;
  }

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onRemove={removeTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
