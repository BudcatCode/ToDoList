// assets/js/app.js

// Estado inicial con 3 tareas
let tareas = [
  { id: 16, descripcion: 'Hacer mercado', completada: true },
  { id: 60, descripcion: 'Estudiar para la prueba', completada: false },
  { id: 24, descripcion: 'Sacar a pasear a Tobby', completada: false },
];

// Elementos del DOM
const input = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const tbody = document.getElementById('tbody');
const totalEl = document.getElementById('total');
const realizadasEl = document.getElementById('realizadas');

// Render de la tabla y del resumen
function render() {
  // filas
  tbody.innerHTML = tareas.map(t => `
    <tr data-id="${t.id}">
      <td>${t.id}</td>
      <td class="${t.completada ? 'task-done' : ''}">${t.descripcion}</td>
      <td class="text-center">
        <input type="checkbox" class="form-check-input js-toggle" ${t.completada ? 'checked' : ''}>
      </td>
      <td class="text-center">
        <button class="btn btn-sm btn-outline-danger js-del" title="Eliminar">✖</button>
      </td>
    </tr>
  `).join('');

  // resumen
  totalEl.textContent = tareas.length;
  realizadasEl.textContent = tareas.filter(t => t.completada).length;
}

// Agregar nueva tarea
function addTarea(desc) {
  const trim = desc.trim();
  if (!trim) return;
  const nuevo = {
    id: Date.now() % 100000, // ID simple
    descripcion: trim,
    completada: false,
  };
  tareas.push(nuevo);
  render();
}

// Eliminar tarea
function deleteTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  render();
}

// Cambiar estado completada 
function toggleTarea(id) {
  const t = tareas.find(t => t.id === id);
  if (t) {
    t.completada = !t.completada;
    render();
  }
}

// Eventos
btnAgregar.addEventListener('click', () => {
  addTarea(input.value);
  input.value = '';
  input.focus();
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTarea(input.value);
    input.value = '';
  }
});

// Delegación de eventos para checkbox y botón eliminar
tbody.addEventListener('click', (e) => {
  const tr = e.target.closest('tr');
  if (!tr) return;
  const id = Number(tr.dataset.id);

  if (e.target.classList.contains('js-del')) {
    deleteTarea(id);
  } else if (e.target.classList.contains('js-toggle')) {
    toggleTarea(id);
  }
});

// Primer render
render();
