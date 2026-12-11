// Selecting elements from the DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load tasks from LocalStorage, or start with an empty array if empty
let savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to render the task list arrays onto the page view
function renderTasks() {
    // Clear out the old list elements to prevent duplicates
    taskList.innerHTML = '';
    
    // Loop through each item in our array and generate a modern HTML block
    savedTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center animate-fade-in";
        li.innerHTML = `
            <span>${task}</span>
            <button class="btn btn-danger btn-sm rounded-circle px-2" onclick="deleteTask(${index})">✕</button>
        `;
        taskList.appendChild(li);
    });
    
    // Instantly sync our updated array into the local browser storage
    localStorage.setItem('tasks', JSON.stringify(savedTasks));
}

// Fire an event handler when the user clicks the 'Add' button
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    
    if (taskText !== "") {
        savedTasks.push(taskText); // Add new entry to the array
        taskInput.value = "";       // Clear out the input bar
        renderTasks();             // Refresh the view
    }
});

// Fire an event handler if the user presses 'Enter' inside the text input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Function to remove selected element from the browser index map array
window.deleteTask = function(index) {
    savedTasks.splice(index, 1);
    renderTasks();
}

// Initial print command execution when page context registers
renderTasks();