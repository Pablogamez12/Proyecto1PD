// Referencias a elementos del DOM con nombres descriptivos
const inputNuevaTarea = document.getElementById('task-input');
const botonAgregarTarea = document.getElementById('add-btn');
const contenedorTareasPendientes = document.getElementById('pending-list');
const contenedorTareasCompletadas = document.getElementById('completed-list');
const botonEliminarCompletadas = document.getElementById('delete-btn');

// Función para crear y agregar una tarea
botonAgregarTarea.addEventListener('click', () => {
    const contenidoTarea = inputNuevaTarea.value.trim();
    
    if (contenidoTarea !== "") {

        // Verificar si la tarea ya existe en cualquiera de las dos listas
        const tareasExistentes = document.querySelectorAll('#pending-list span, #completed-list span');
        const tareaYaExiste = Array.from(tareasExistentes).some(etiqueta => etiqueta.textContent === contenidoTarea);

        if (tareaYaExiste) {
            alert("La tarea ya existe");
            return;
        }

        const itemTarea = document.createElement('div');
        const selectorCompletado = document.createElement('input');
        const etiquetaTexto = document.createElement('span');

        selectorCompletado.type = 'checkbox';
        etiquetaTexto.textContent = contenidoTarea;

        itemTarea.appendChild(selectorCompletado);
        itemTarea.appendChild(etiquetaTexto);

        // Evento para mover la tarea entre listas
        selectorCompletado.addEventListener('change', () => {
            if (selectorCompletado.checked) {
                contenedorTareasCompletadas.appendChild(itemTarea);
            } else {
                contenedorTareasPendientes.appendChild(itemTarea);
            }
        });

        contenedorTareasPendientes.appendChild(itemTarea);
        inputNuevaTarea.value = ""; // Limpiar el input
/////Condicional para verificar que no este vacia la tarea
    } else {
        alert("Por favor escribe una tarea antes de agregar");
    }
});

// Función para eliminar las tareas de la lista de "Realizadas"
botonEliminarCompletadas.addEventListener('click', () => {
    const listaDeTareasHechas = contenedorTareasCompletadas.querySelectorAll('div');
    
    listaDeTareasHechas.forEach(itemTarea => {
        const checkboxInterno = itemTarea.querySelector('input');
        if (checkboxInterno.checked) {
            itemTarea.remove();
        }
    });
});