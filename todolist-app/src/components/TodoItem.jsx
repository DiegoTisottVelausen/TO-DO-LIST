import { memo } from 'react';

function TodoItem({ todo, onToggle, onRemove }) {
  console.log('Renderizou:', todo.text);

  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '8px',
        textDecoration: todo.completed ? 'line-through' : 'none',
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <span>{todo.text}</span>

      <button onClick={() => onRemove(todo.id)}>Remover</button>
    </li>
  );
}

export default memo(TodoItem);
