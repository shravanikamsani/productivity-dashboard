// DOM Elements
const clockEl = document.getElementById('clock');
const greetingEl = document.getElementById('greeting');
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');

// 1. Live Clock & Dynamic Greeting
function updateDashboardHeader() {
    const now = new Date();
    
    // Format Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    // Add leading zeros
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    clockEl.innerText = `${hours}:${minutes}:${seconds}`;
    
    // Dynamic Greeting based on time of day
    const currentHour = now.getHours();
    if (currentHour < 12) {
        greetingEl.innerText = "Good Morning, Achiever";
    } else if (currentHour < 18) {
        greetingEl.innerText = "Good Afternoon, Achiever";
    } else {
        greetingEl.innerText = "Good Evening, Achiever";
    }
}

// Run clock immediately and then update every second
updateDashboardHeader();
setInterval(updateDashboardHeader, 1000);

// 2. To-Do List Functionality with LocalStorage
let tasks = JSON.parse(localStorage.getItem('dashboardTasks')) || [];

function saveTasks() {
    localStorage.setItem('dashboardTasks', JSON.stringify(tasks));
}

function renderTasks() {
    todoList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');
        
        // Task text click toggles completion
        li.innerHTML = `
            <span style="cursor:pointer; flex:1;">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">✕</button>
        `;
        
        // Toggle completed event
        li.querySelector('span').addEventListener('click', () => {
            toggleTask(index);
        });
        
        todoList.appendChild(li);
    });
}

function addTask() {
    const taskText = todoInput.value.trim();
    if (taskText === '') return;
    
    tasks.push({ text: taskText, completed: false });
    todoInput.value = '';
    
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Attached globally so inline onclick can access it
window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Event Listeners
addTodoBtn.addEventListener('click', addTask);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// Initial Render on Page Load
renderTasks();