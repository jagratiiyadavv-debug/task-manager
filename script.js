// Login button ka kaam
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Page reload rokta hai
            
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            
            if (email && password) {
                alert('Login successful! Welcome to Task Manager!');
                window.location.href = 'task.html';
            } else {
                alert('Sign Up successful! Please login now.');
                window.location.href = 'index.html';
            }
        });
    }
});
function addTask() {
    const input = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    if (input.value.trim() === '') {
        alert('Please enter a task!');
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span onclick="toggleDone(this)" style="cursor:pointer">${input.value}</span>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(li);
    input.value = '';
}

function deleteTask(btn) {
    btn.parentElement.remove();
}
function toggleDone(span){
    span.style.textDecoration =
        span.style.textDecoration === 'line-through'
        ? 'none'
        : 'line-through';
    span.style.color =
        span.style.color === 'gray'
        ? 'black'
        : 'gray';

}