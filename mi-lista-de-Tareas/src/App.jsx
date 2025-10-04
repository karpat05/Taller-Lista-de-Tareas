import { useState } from 'react';

// --- Componente para un solo item de la lista ---
// Recibe la tarea, y las funciones para completarla y borrarla como props.
function TodoItem({ task, onToggle, onDelete }) {
  // Se añade una clase 'completed' si la tarea está completada
  const taskClasses = `task-text ${task.completed ? 'completed' : ''}`;

  return (
    <li>
      <span className={taskClasses}>
        {task.text}
      </span>
      <div>
        <button className="complete-btn" onClick={() => onToggle(task.id)}>
          {task.completed ? 'Desmarcar' : 'Completar'}
        </button>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}


// --- Componente Principal de la Aplicación ---
function App() {
  // --- ESTADO ---
  // Estado para la lista de tareas.
  // Cada tarea es un objeto con id, texto y estado de completado.
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Aprender los fundamentos de React', completed: true },
    { id: 2, text: 'Construir una App de Tareas', completed: false },
    { id: 3, text: 'Explorar hooks avanzados', completed: false },
  ]);
  
  // Estado para el texto del input de la nueva tarea.
  const [newTaskText, setNewTaskText] = useState('');

  // --- MANEJADORES DE EVENTOS ---

  // Se ejecuta al enviar el formulario para agregar una nueva tarea.
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue.
    if (newTaskText.trim() === '') return; // No agregar tareas vacías.

    // Crea el objeto para la nueva tarea.
    const newTask = {
      id: Date.now(), // ID único basado en el timestamp actual.
      text: newTaskText,
      completed: false,
    };

    // Actualiza el estado de las tareas, añadiendo la nueva.
    setTasks([...tasks, newTask]);
    // Limpia el campo de texto.
    setNewTaskText('');
  };

  // Cambia el estado 'completed' de una tarea.
  const toggleTaskCompletion = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // Elimina una tarea de la lista.
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // --- RENDERIZADO DEL COMPONENTE ---
  return (
    <main>
    <div className="app-container">
      <h1>Lista de Tareas</h1>
      
      {/* Formulario para agregar tareas */}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="¿Qué necesitas hacer?"
          value={newTaskText} 
          onChange={(e) => setNewTaskText(e.target.value)} 
        />
        <button type="submit">Agregar</button>
      </form>
      
      {/* Sección que muestra la lista de tareas */}
      <section>
        <h2>Mis Tareas</h2>
        <ul>
          {tasks.map((task) => (
            <TodoItem 
              key={task.id} 
              task={task}
              onToggle={toggleTaskCompletion}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      </section>
      <footer style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--secondary-text)' }}>
      <p>Creado por: KAREN SANCHEZ</p> {}
    </footer>
    </div>
    </main>
  );
}

export default App;
