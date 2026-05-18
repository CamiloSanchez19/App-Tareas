export default function StatusTareas({
  tareas,
  status,
  color,
  handleDrop,
  handleDragOver,
  handleDragStart
}) {
  // Cada columna solo muestra las tareas de su estado.
  const tareasFiltradas = tareas.filter((tarea) => tarea.estado === status)

  return (
    <div
      className='status-column'
      // Delegamos el cambio de estado al soltar una tarjeta.
      onDrop={(e) => handleDrop(e, status)}
      onDragOver={handleDragOver}
      style={{ '--column-accent': color }}
    >
      <div className='column-head'>
        <h2>{status}</h2>
        <span>{tareasFiltradas.length}</span>
      </div>

      <div className='column-body'>
        {tareasFiltradas.length === 0 && (
          <div className='empty-hint'>Arrastra tareas aqui para comenzar</div>
        )}

        {tareasFiltradas.map((tarea) => (
          <div
            key={tarea.id}
            className='task-card'
            draggable
            // Transferimos el id en el dragstart para leerlo en drop.
            onDragStart={(e) => handleDragStart(e, tarea.id)}
            style={{ '--task-accent': color }}
          >
            <p>{tarea.nombre}</p>
            <small>
              Estado: <strong>{tarea.estado}</strong>
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}
