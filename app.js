const API_URL = "http://localhost:3000";

// ========== USUARIOS ==========

// Cargar usuarios
async function loadUsers() {
    const res = await fetch(`${API_URL}/users`);
    const users = await res.json();

    const lista = document.getElementById("userList");
    lista.innerHTML = "";

    if (users.length === 0) {
        lista.innerHTML = '<div class="vacio">No hay usuarios</div>';
        return;
    }

    users.forEach(user => {
        const item = document.createElement("div");
        item.className = "item";
        item.innerHTML = `
            <div class="item-dato"><strong>ID:</strong> ${user.id}</div>
            <div class="item-dato"><strong>Nombre:</strong> ${user.name}</div>
            <div class="item-dato"><strong>Email:</strong> ${user.email}</div>
            <div class="item-acciones">
                <button class="btn-editar" onclick='editarUsuario(${JSON.stringify(user)})'>Editar</button>
                <button class="btn-eliminar" onclick="eliminarUsuario('${user.id}')">Eliminar</button>
            </div>
        `;
        lista.appendChild(item);
    });

    // Actualizar select de tareas
    cargarUsuariosSelect();
}

// Crear usuario
document.getElementById("userForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;

    await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    });

    e.target.reset();
    loadUsers();
    alert("Usuario creado");
});

// Editar usuario
function editarUsuario(user) {
    document.getElementById("editUserId").value = user.id;
    document.getElementById("editUserName").value = user.name;
    document.getElementById("editUserEmail").value = user.email;
    document.getElementById("modalUser").classList.add("activo");
}

document.getElementById("editUserForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("editUserId").value;
    const name = document.getElementById("editUserName").value;
    const email = document.getElementById("editUserEmail").value;

    await fetch(`${API_URL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    });

    cerrarModal("modalUser");
    loadUsers();
    alert("Usuario actualizado");
});

// Eliminar usuario
async function eliminarUsuario(id) {
    if (!confirm("¿Eliminar usuario?")) return;

    await fetch(`${API_URL}/users/${id}`, {
        method: "DELETE"
    });

    loadUsers();
    alert("Usuario eliminado");
}

// ========== TAREAS ==========

// Cargar usuarios en select
async function cargarUsuariosSelect() {
    const res = await fetch(`${API_URL}/users`);
    const users = await res.json();

    const selects = [
        document.getElementById("taskUserId"),
        document.getElementById("editTaskUserId")
    ];

    selects.forEach(select => {
        const valor = select.value;
        select.innerHTML = '<option value="">Seleccionar Usuario</option>';
        users.forEach(user => {
            select.innerHTML += `<option value="${user.id}">${user.name}</option>`;
        });
        select.value = valor;
    });
}

// Cargar tareas
async function loadTasks() {
    const res = await fetch(`${API_URL}/tasks`);
    const tasks = await res.json();

    const lista = document.getElementById("taskList");
    lista.innerHTML = "";

    if (tasks.length === 0) {
        lista.innerHTML = '<div class="vacio">No hay tareas</div>';
        return;
    }

    tasks.forEach(task => {
        const userName = task.user ? task.user.name : "Sin usuario";
        const item = document.createElement("div");
        item.className = "item";
        item.innerHTML = `
            <div class="item-dato"><strong>ID:</strong> ${task.id}</div>
            <div class="item-dato"><strong>Título:</strong> ${task.title}</div>
            <div class="item-dato"><strong>Descripción:</strong> ${task.description}</div>
            <div class="item-dato"><strong>Usuario:</strong> ${userName}</div>
            <div class="item-acciones">
                <button class="btn-editar" onclick='editarTarea(${JSON.stringify(task)})'>Editar</button>
                <button class="btn-eliminar" onclick="eliminarTarea('${task.id}')">Eliminar</button>
            </div>
        `;
        lista.appendChild(item);
    });
}

// Crear tarea
document.getElementById("taskForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const userId = document.getElementById("taskUserId").value;
    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;

    await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, title, description })
    });

    e.target.reset();
    loadTasks();
    alert("Tarea creada");
});

// Editar tarea
function editarTarea(task) {
    document.getElementById("editTaskId").value = task.id;
    document.getElementById("editTaskUserId").value = task.userId;
    document.getElementById("editTaskTitle").value = task.title;
    document.getElementById("editTaskDescription").value = task.description;
    document.getElementById("modalTask").classList.add("activo");
}

document.getElementById("editTaskForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("editTaskId").value;
    const userId = document.getElementById("editTaskUserId").value;
    const title = document.getElementById("editTaskTitle").value;
    const description = document.getElementById("editTaskDescription").value;

    await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, title, description })
    });

    cerrarModal("modalTask");
    loadTasks();
    alert("Tarea actualizada");
});

// Eliminar tarea
async function eliminarTarea(id) {
    if (!confirm("¿Eliminar tarea?")) return;

    await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
    alert("Tarea eliminada");
}

// ========== MODAL ==========
function cerrarModal(modalId) {
    document.getElementById(modalId).classList.remove("activo");
}

// ========== INICIAR ==========
loadUsers();
loadTasks();
cargarUsuariosSelect();