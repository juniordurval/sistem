// Configuración de Supabase
const SUPABASE_URL = 'https://phpqcpnuregddrqrnsun.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_m-y-QUtJM7SbddWXc44Fqw_C4Tp-R0D';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Referencias al DOM
const inputTitulo = document.getElementById('titulo');
const inputResponsable = document.getElementById('responsable');
const tareasContainer = document.getElementById('tareas-container');
const contadorElement = document.getElementById('contador');

/**
 * Carga inicial de tareas desde la base de datos
 */
async function cargarTareas() {
    try {
        const { data: tareas, error } = await db
            .from('tareas')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        renderTareas(tareas);
    } catch (error) {
        console.error('Error al cargar tareas:', error.message);
    }
}

/**
 * Agrega una nueva tarea validando los campos
 */
async function agregarTarea() {
    const titulo = inputTitulo.value.trim();
    const responsable = inputResponsable.value.trim();

    if (!titulo || !responsable) {
        alert('Por favor, completa todos los campos.');
        return;
    }

    try {
        const { error } = await db
            .from('tareas')
            .insert([{ titulo, responsable }]);

        if (error) throw error;

        // Limpiar inputs
        inputTitulo.value = '';
        inputResponsable.value = '';
    } catch (error) {
        console.error('Error al agregar tarea:', error.message);
    }
}

/**
 * Cambia el estado de una tarea (completada/pendiente)
 */
async function toggleEstado(id, estadoActual) {
    try {
        const { error } = await db
            .from('tareas')
            .update({ completada: !estadoActual })
            .eq('id', id);

        if (error) throw error;
    } catch (error) {
        console.error('Error al actualizar estado:', error.message);
    }
}

/**
 * Elimina una tarea previo aviso de confirmación
 */
async function eliminarTarea(id) {
    if (!confirm('¿Estás seguro de eliminar esta tarea?')) return;

    try {
        const { error } = await db
            .from('tareas')
            .delete()
            .eq('id', id);

        if (error) throw error;
    } catch (error) {
        console.error('Error al eliminar tarea:', error.message);
    }
}

/**
 * Renderiza el listado de tareas en el HTML
 */
function renderTareas(tareas) {
    tareasContainer.innerHTML = '';
    contadorElement.innerText = tareas.length;

    if (tareas.length === 0) {
        tareasContainer.innerHTML = '<p class="empty-state">No hay tareas pendientes. ¡Buen trabajo!</p>';
        return;
    }

    tareas.forEach(tarea => {
        const div = document.createElement('div');
        div.className = `tarea-item ${tarea.completada ? 'completada' : ''}`;
        
        div.innerHTML = `
            <div class="tarea-content">
                <span class="tarea-titulo">${tarea.titulo}</span>
                <span class="tarea-responsable">Por: ${tarea.responsable}</span>
            </div>
            <div class="tarea-actions">
                <button class="btn-status" onclick="toggleEstado('${tarea.id}', ${tarea.completada})">
                    ${tarea.completada ? 'Deshacer' : 'Listo'}
                </button>
                <button class="btn-delete" onclick="eliminarTarea('${tarea.id}')">Borrar</button>
            </div>
        `;
        tareasContainer.appendChild(div);
    });
}

// Suscripción Realtime a cambios en la tabla 'tareas'
db.channel('public:tareas')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'tareas' }, payload => {
        cargarTareas(); // Recargar al detectar cualquier cambio (INSERT, UPDATE, DELETE)
    })
    .subscribe();

// Carga inicial al abrir la app
document.addEventListener('DOMContentLoaded', cargarTareas);
