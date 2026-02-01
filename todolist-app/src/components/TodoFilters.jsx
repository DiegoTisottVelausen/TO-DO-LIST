function TodoFilters({ filter, setFilter }) {
  return (
    <div style={{ margin: '16px 0' }}>
      <button
        onClick={() => setFilter('all')}
        style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
      >
        Todas
      </button>

      <button
        onClick={() => setFilter('completed')}
        style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal' }}
      >
        Concluídas
      </button>

      <button
        onClick={() => setFilter('pending')}
        style={{ fontWeight: filter === 'pending' ? 'bold' : 'normal' }}
      >
        Pendentes
      </button>
    </div>
  );
}

export default TodoFilters;
