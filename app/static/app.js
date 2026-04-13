const form = document.getElementById("request-form");
const tableBody = document.getElementById("table-body");

const statTotal = document.getElementById("stat-total");
const statPendiente = document.getElementById("stat-pendiente");
const statEnEjecucion = document.getElementById("stat-en_ejecucion");
const statCompletada = document.getElementById("stat-completada");
const statError = document.getElementById("stat-error");

const statusFilter = document.getElementById("status-filter");
const toast = document.getElementById("toast");
const themeToggle = document.getElementById("theme-toggle");

function getStatusClass(status) {
    return `status-select status-${status}`;
}

function showToast(message, type = "info") {
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.className = "toast";
    }, 2500);
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Modo claro";
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "🌙 Modo oscuro";
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Modo claro";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Modo oscuro";
    }
}

function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

async function loadRequests() {
    try {
        const res = await fetch("/requests");

        if (!res.ok) {
            showToast("Error cargando solicitudes", "error");
            return;
        }

        const data = await res.json();

        const total = data.length;
        const pendientes = data.filter(r => r.estado === "pendiente").length;
        const enEjecucion = data.filter(r => r.estado === "en_ejecucion").length;
        const completadas = data.filter(r => r.estado === "completada").length;
        const errores = data.filter(r => r.estado === "error").length;

        statTotal.textContent = total;
        statPendiente.textContent = pendientes;
        statEnEjecucion.textContent = enEjecucion;
        statCompletada.textContent = completadas;
        statError.textContent = errores;

        const selectedStatus = statusFilter.value;
        let filteredData = data;

        if (selectedStatus !== "todos") {
            filteredData = data.filter(r => r.estado === selectedStatus);
        }

        tableBody.innerHTML = "";

        if (filteredData.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-state">No hay solicitudes para ese filtro.</td>
                </tr>
            `;
            return;
        }

        filteredData.forEach((r) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>#${escapeHtml(r.id)}</td>
                <td>
                    <div class="request-title">
                        <strong>${escapeHtml(r.titulo)}</strong>
                        <small>${escapeHtml(r.descripcion)}</small>
                    </div>
                </td>
                <td>
                    <span class="pill">${escapeHtml(r.tipo)}</span>
                </td>
                <td>
                    <span class="pill pill-priority">${escapeHtml(r.prioridad)}</span>
                </td>
                <td>
                    <select class="${getStatusClass(r.estado)}" onchange="updateStatus(${r.id}, this)">
                        <option value="pendiente" ${r.estado === "pendiente" ? "selected" : ""}>Pendiente</option>
                        <option value="en_ejecucion" ${r.estado === "en_ejecucion" ? "selected" : ""}>En ejecución</option>
                        <option value="completada" ${r.estado === "completada" ? "selected" : ""}>Completada</option>
                        <option value="error" ${r.estado === "error" ? "selected" : ""}>Error</option>
                    </select>
                </td>
            `;

            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error al cargar solicitudes:", error);
        showToast("Error inesperado cargando solicitudes", "error");
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        titulo: document.getElementById("titulo").value,
        descripcion: document.getElementById("descripcion").value,
        tipo: document.getElementById("tipo").value,
        prioridad: document.getElementById("prioridad").value
    };

    try {
        const res = await fetch("/requests", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            showToast("Error al crear la solicitud", "error");
            return;
        }

        form.reset();
        await loadRequests();
        showToast("Solicitud creada correctamente", "success");
    } catch (error) {
        console.error("Error al crear solicitud:", error);
        showToast("Error inesperado al crear la solicitud", "error");
    }
});

async function updateStatus(id, selectElement) {
    const estado = selectElement.value;

    try {
        const res = await fetch(`/requests/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ estado })
        });

        if (!res.ok) {
            showToast("Error actualizando estado", "error");
            return;
        }

        selectElement.className = getStatusClass(estado);
        await loadRequests();
        showToast("Estado actualizado correctamente", "success");
    } catch (error) {
        console.error("Error al actualizar estado:", error);
        showToast("Error inesperado actualizando estado", "error");
    }
}

themeToggle.addEventListener("click", toggleTheme);

applySavedTheme();
loadRequests();