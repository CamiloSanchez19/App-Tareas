export default function StatusTareas({
  tareas,
  status,
  color,
  handleDrop,
  handleDragOver,
  handleDragStart
}) {
  return (
    <div
      onDrop={(e) => handleDrop(e, status)}
      onDragOver={handleDragOver}
      style={{
        width: '90%',
        minHeight: '420px',
        background: 'linear-gradient(145deg, #f7f7f7, #eaeaea)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        borderRadius: '16px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
        padding: '24px 22px',
        transition: 'all 0.35s ease',
        backdropFilter: 'blur(2px)',
      }}
    >
      {/* Encabezado */}
      <div
        style={{
          background: `linear-gradient(135deg, ${color}, #163b12)`,
          color: '#ffffff',
          fontWeight: 700,
          fontSize: '16.5px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          borderRadius: '12px',
          padding: '14px 18px',
          marginBottom: '22px',
          boxShadow: '0 5px 14px rgba(0, 0, 0, 0.15)',
          textAlign: 'center',
          fontFamily: "'Lato', sans-serif",
        }}
      >
        {status}
      </div>

      {/* Lista de tareas */}
      {tareas
        .filter((tarea) => tarea.estado === status)
        .map((tarea) => (
          <div
            key={tarea.id}
            draggable
            onDragStart={(e) => handleDragStart(e, tarea.id)}
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              borderLeft: `6px solid ${color}`,
              padding: '18px 20px',
              marginBottom: '18px',
              boxShadow: '0 3px 14px rgba(0, 0, 0, 0.08)',
              cursor: 'grab',
              transition: 'all 0.3s ease',
              fontFamily: "'Lato', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)';
              e.currentTarget.style.boxShadow =
                '0 6px 18px rgba(0, 0, 0, 0.12)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow =
                '0 3px 14px rgba(0, 0, 0, 0.08)';
            }}
          >
            <span
              style={{
                display: 'block',
                fontWeight: 600,
                fontSize: '16px',
                color: '#1a1a1a',
                marginBottom: '8px',
              }}
            >
              {tarea.nombre}
            </span>
            <p
              style={{
                color: '#555',
                fontSize: '14px',
                margin: 0,
                lineHeight: '1.4',
              }}
            >
              Estado:{' '}
              <strong style={{ color: color }}>{tarea.estado}</strong>
            </p>
          </div>
        ))}
    </div>
  );
}
