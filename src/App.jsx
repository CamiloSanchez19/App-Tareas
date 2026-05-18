import { useState } from 'react'
import './App.css'
import StatusTareas from './components/EstadoTareas'

function App() {
  // Datos iniciales para que el tablero tenga contenido desde el primer render.
  const [tareas, setTareas] = useState([
    {
      id: 1,
      nombre: 'Aprender React',
      estado: 'Revisión', //indev - done
    },
    {
      id: 2,
      nombre: 'Aprender Angular',
      estado: 'Revisión',
    },
    {
      id: 3,
      nombre: 'Aprender Vue',
      estado: 'Desarrollo',
    },
  ])

  const [nuevaTarea, setNuevaTarea] = useState('')

  // Registra una nueva tarea en la columna de revision.
  const registrarTarea = () => {
    if (nuevaTarea.trim() === '') {
      alert('Debes escribir el nombre de la tarea')
      return
    }
    setTareas([
      ...tareas,
      {
        id: tareas.length + 1,
        nombre: nuevaTarea,
        estado: 'Revisión',
      },
    ])
    setNuevaTarea('')
  }

  // Guardamos el id de la tarea en el evento de arrastre.
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData('id', id)
  }

  // Habilita la zona de drop cancelando el comportamiento por defecto.
  const handleDragOver = (e) => {
    e.preventDefault()
  }

  // Actualiza el estado de la tarea soltada en la columna destino.
  const handleDrop = (e, newStatus) => {
    const id = e.dataTransfer.getData('id')
    setTareas(tareas.map(tarea => tarea.id === Number(id) ? { ...tarea, estado: newStatus } : tarea))
  }

  const tareasPorEstado = {
    revision: tareas.filter((tarea) => tarea.estado === 'Revisión').length,
    desarrollo: tareas.filter((tarea) => tarea.estado === 'Desarrollo').length,
    terminado: tareas.filter((tarea) => tarea.estado === 'Terminado').length,
  }

  const columnas = [
    { status: 'Revisión', color: '#cf483a' },
    { status: 'Desarrollo', color: '#2f6fe0' },
    { status: 'Terminado', color: '#329455' },
  ]

  return (
    <>
      <div className='page-glow' aria-hidden='true' />
      <main className='app-shell'>
        <header className='app-header reveal'>
          <p className='eyebrow'>Tablero de Productividad</p>
          <h1>Gestion de Tareas</h1>
          <p className='app-subtitle'>
            Organiza, arrastra y suelta tareas entre columnas para mantener el foco del equipo.
          </p>

          <div className='stats-row'>
            <div className='stat-card'>
              <span>Revision</span>
              <strong>{tareasPorEstado.revision}</strong>
            </div>
            <div className='stat-card'>
              <span>Desarrollo</span>
              <strong>{tareasPorEstado.desarrollo}</strong>
            </div>
            <div className='stat-card'>
              <span>Terminado</span>
              <strong>{tareasPorEstado.terminado}</strong>
            </div>
          </div>
        </header>

        <section className='task-creator reveal delay-1'>
          <label htmlFor='nueva-tarea'>Nueva tarea</label>
          <div className='creator-controls'>
            <input
              id='nueva-tarea'
              className='task-input'
              type='text'
              value={nuevaTarea}
              onChange={(e) => setNuevaTarea(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && registrarTarea()}
              placeholder='Escribe una tarea y presiona Enter'
            />
            <button onClick={registrarTarea} className='btn2'>
              Registrar tarea
            </button>
          </div>
        </section>

        <section className='board reveal delay-2'>
          {columnas.map((columna) => (
            <StatusTareas
              key={columna.status}
              tareas={tareas}
              status={columna.status}
              color={columna.color}
              handleDrop={handleDrop}
              handleDragOver={handleDragOver}
              handleDragStart={handleDragStart}
            />
          ))}
        </section>
      </main>
    </>
  )
}

export default App