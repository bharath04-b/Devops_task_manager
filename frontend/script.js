
const API = "/api/tasks";

const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const statusText = document.getElementById("status");
const filter = document.getElementById("filter");

let tasks = [];

async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
}

// READ
async function loadTasks() {
    try {
        tasks = await request(API);
        renderTasks();
        statusText.textContent = "";
    } catch (error) {
        statusText.textContent = error.message;
    }
}

// CREATE
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value;

    if (!title) return;

    try {
        await request(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, description })
        });

        form.reset();
        await loadTasks();

    } catch (error) {
        statusText.textContent = error.message;
    }
});

// UPDATE
async function updateTask(id, completed) {
    try {
        await request(`${API}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ completed })
        });

        await loadTasks();

    } catch (error) {
        statusText.textContent = error.message;
    }
}

// DELETE
async function deleteTask(id) {
    try {
        await request(`${API}/${id}`, {
            method: "DELETE"
        });

        await loadTasks();

    } catch (error) {
        statusText.textContent = error.message;
    }
}

// DISPLAY
function renderTasks() {
    taskList.replaceChildren();

    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("total").textContent = tasks.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = tasks.length - completed;

    const visibleTasks = tasks.filter(task => {
        if (filter.value === "completed") return task.completed;
        if (filter.value === "pending") return !task.completed;
        return true;
    });

    visibleTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = task.completed ? "task done" : "task";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "";

        const completeButton = document.createElement("button");
        completeButton.className = "complete";
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.onclick = () => updateTask(task.id, !task.completed);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(task.id);

        card.append(title, description, completeButton, deleteButton);
        taskList.appendChild(card);
    });
}

filter.addEventListener("change", renderTasks);

loadTasks();

