const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');
const deleteBtn = document.getElementById('delete-btn');

// Función para crear y agregar una tarea
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    
    if (text !== "") {
        const div = document.createElement('div');
        const checkbox = document.createElement('input');
        const span = document.createElement('span');

        checkbox.type = 'checkbox';
        span.textContent = text;

        div.appendChild(checkbox);
        div.appendChild(span);

        // Evento para mover la tarea entre listas
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                completedList.appendChild(div);
            } else {
                pendingList.appendChild(div);
            }
        });

        pendingList.appendChild(div);
        taskInput.value = ""; // Limpiar el input
    }
});

// Función para eliminar las tareas de la lista de "Realizadas"
deleteBtn.addEventListener('click', () => {
    const tasksInCompleted = completedList.querySelectorAll('div');
    
    tasksInCompleted.forEach(taskDiv => {
        const check = taskDiv.querySelector('input');
        if (check.checked) {
            taskDiv.remove();
        }
    });
});