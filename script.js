
// TASK 1


const fortunes = [
    "True wisdom comes not from knowledge, but from understanding.",
    "The reward of power is not what we receive from it, but in what we become by it.",
    "To stop learning is to start dying.",
    "Accountability is believing that the greatest homage we can pay to the truth is to use it.",
    "Affection is a sacredness which springs forth from a loving and guileless heart.",
    "Faith is the ability to feel like a victor, no matter the defeat.",
    "Doubt diminishes dreams, whereas faith embellishes them.",
    "The only way to do great work is to love what you do.",
    "In the middle of difficulty lies opportunity.",
    "Everything you've ever wanted is on the other side of fear."
];

window.addEventListener('load', function() {
    displayRandomFortune();
    loadTasksFromLocalStorage();
});

function displayRandomFortune() {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const fortuneBox = document.getElementById('fortune-box');
    fortuneBox.textContent = fortunes[randomIndex];
}

const colorStyles = [
    { fontColor: '#FF5733', bgColor: '#FFD700', borderColor: '#FF5733', fontSize: '18px', fontFamily: 'Georgia, serif' },
    { fontColor: '#000000', bgColor: '#87CEEB', borderColor: '#2E86AB', fontSize: '20px', fontFamily: 'Courier New, monospace' },
    { fontColor: '#6A0572', bgColor: '#DDA0DD', borderColor: '#6A0572', fontSize: '17px', fontFamily: 'Verdana, sans-serif' },
    { fontColor: '#145A32', bgColor: '#90EE90', borderColor: '#145A32', fontSize: '19px', fontFamily: 'Times New Roman, serif' }
];

document.getElementById('color-btn1').addEventListener('click', () => applyStyle(0));
document.getElementById('color-btn2').addEventListener('click', () => applyStyle(1));
document.getElementById('color-btn3').addEventListener('click', () => applyStyle(2));
document.getElementById('color-btn4').addEventListener('click', () => applyStyle(3));

function applyStyle(index) {
    const fortuneBox = document.getElementById('fortune-box');
    const style = colorStyles[index];
    fortuneBox.style.color = style.fontColor;
    fortuneBox.style.backgroundColor = style.bgColor;
    fortuneBox.style.borderColor = style.borderColor;
    fortuneBox.style.fontSize = style.fontSize;
    fortuneBox.style.fontFamily = style.fontFamily;
}


// TASK 2: STOPWATCH


let stopwatchTime = 0;
let stopwatchInterval = null;
let isRunning = false;

const stopwatchDisplay = document.getElementById('stopwatch-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

startBtn.addEventListener('click', function() {
    if (!isRunning && stopwatchTime < 30) {
        isRunning = true;
        stopwatchInterval = setInterval(function() {
            stopwatchTime += 3;
            stopwatchDisplay.textContent = stopwatchTime;
            
            if (stopwatchTime >= 30) {
                clearInterval(stopwatchInterval);
                isRunning = false;
                stopwatchTime = 30;
                stopwatchDisplay.textContent = stopwatchTime;
            }}, 1000);
    }
});

stopBtn.addEventListener('click', function() {
    if (isRunning) {
        clearInterval(stopwatchInterval);
        isRunning = false;
    }
});

resetBtn.addEventListener('click', function() {
    clearInterval(stopwatchInterval);
    isRunning = false;
    stopwatchTime = 0;
    stopwatchDisplay.textContent = stopwatchTime;
});


// TASK 3: TO-DO LIST

let tasks = [];

const todoInput = document.getElementById('todo-input');
const addTodoButton = document.getElementById('add-todo');
const todoListElement = document.getElementById('todo-list');

addTodoButton.addEventListener('click', function() {
    addNewTask();
});

todoInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addNewTask();
    }
});

function addNewTask() {
    const taskText = todoInput.value.trim();
    
    if (taskText === '') {
        return;
    }
    
    const newTask = {
        text: taskText,
        completed: false
    };
    
    tasks.push(newTask);
    todoInput.value = '';
    
    displayAllTasks();
    saveTasksToLocalStorage();
}

function displayAllTasks() {
    todoListElement.innerHTML = '';
    
    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        
        const listItem = document.createElement('li');
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', function() {
            tasks[i].completed = checkbox.checked;
            
            if (checkbox.checked) {
                listItem.classList.add('completed');
            } else {
                listItem.classList.remove('completed');
            }
            
            saveTasksToLocalStorage();
        });
        
        const taskTextSpan = document.createElement('span');
        taskTextSpan.textContent = task.text;
        
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';
        deleteButton.addEventListener('click', function() {
            tasks.splice(i, 1);
            displayAllTasks();
            saveTasksToLocalStorage();
        });
        
        listItem.appendChild(checkbox);
        listItem.appendChild(taskTextSpan);
        listItem.appendChild(deleteButton);
        
        if (task.completed) {
            listItem.classList.add('completed');
        }
        
        todoListElement.appendChild(listItem);
    }
}

function saveTasksToLocalStorage() {
    const tasksJSON = JSON.stringify(tasks);
    localStorage.setItem('todoTasks', tasksJSON);
}

function loadTasksFromLocalStorage() {
    const savedTasksJSON = localStorage.getItem('todoTasks');
    
    if (savedTasksJSON !== null) {
        tasks = JSON.parse(savedTasksJSON);
        displayAllTasks();
    }
}
