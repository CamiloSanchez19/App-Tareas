# App de Tareas

Aplicacion web desarrollada con React y Vite para gestionar tareas en un tablero por estados. El flujo principal se basa en registrar tareas y moverlas entre columnas mediante arrastrar y soltar.

## Objetivo

Ofrecer una interfaz clara, moderna y eficiente para organizar trabajo en tres etapas:

- Revision
- Desarrollo
- Terminado

## Caracteristicas

- Registro rapido de tareas desde un formulario principal.
- Clasificacion visual por estados con columnas independientes.
- Cambio de estado por interaccion drag and drop.
- Conteo de tareas por estado en tiempo real.
- Interfaz responsive para escritorio, tablet y movil.

## Stack Tecnologico

- React 19
- Vite 7
- JavaScript (ES Modules)
- CSS moderno con variables, gradientes y animaciones suaves

## Estructura del Proyecto

```text
.
├─ public/
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  └─ EstadoTareas.jsx
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ eslint.config.js
├─ index.html
├─ package.json
└─ vite.config.js
```

## Flujo de Uso

1. Escribir el nombre de una tarea en el campo principal.
2. Registrar la tarea para ubicarla inicialmente en Revision.
3. Arrastrar la tarjeta hacia Desarrollo o Terminado segun avance.

## Criterios de Diseno

- Jerarquia visual definida para facilitar lectura del tablero.
- Estetica limpia con contraste controlado y elementos de profundidad.
- Microinteracciones discretas para reforzar acciones del usuario.
- Codigo organizado y comentado en los puntos de logica clave.

## Autor

Camilo Sanchez