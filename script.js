const TaskManager = (() => {
    let tasks = [];

    const addTask = () => {
        const input = document.getElementById('taskInput');
        const task = input.value.trim();
        if (task !== '') {
            tasks.push(task);
            input.value = '';
            updateTaskCount();
            renderTasks();
        };
    };

    const clearTasks = () => {
        tasks = [];
        updateTaskCount();
        renderTasks();
    };

    const updateTaskCount = () => {
        document.getElementById('taskCount').innerText = `Total Tasks: ${tasks.length}`;
    };

    const renderTasks = () => {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            
            // Add task text
            const taskText = document.createElement('span');
            taskText.textContent = task;
            taskText.className = 'task-text';

            // Create checkbox for task completion
            const checkBox = document.createElement('input');
            checkBox.type = 'checkbox';
            checkBox.addEventListener('change', () => {
                if (checkBox.checked) {
                    taskText.style.textDecoration = 'line-through';
                }
                else {
                    taskText.style.textDecoration = 'none';
                }
            });
            
            // Create delete button
            const deleteButton = document.createElement('button');
            deleteButton.textContent = '❌';
            deleteButton.addEventListener('click', () => {
                tasks.splice(index, 1);
                updateTaskCount();
                renderTasks();
            });

            // Style the task text
            taskText.style.fontSize = '18px';
            taskText.style.color = '#333';
            taskText.style.marginRight = '10px';
            taskText.style.flexGrow = '1';
            taskText.style.textDecoration = 'none';
            
            // Style the checkbox
            checkBox.style.marginRight = '10px';
            checkBox.style.cursor = 'pointer';
            
            // Style the delete button
            deleteButton.style.backgroundColor = '#ffffffff';
            deleteButton.style.border = 'none';
            deleteButton.style.cursor = 'pointer';
            deleteButton.style.marginLeft = '10px';
            deleteButton.style.textDecoration = 'none';
            deleteButton.style.fontSize = '16px';
            deleteButton.style.display = 'inline-block';
            deleteButton.addEventListener('mouseover', () => {
                deleteButton.style.color = '#000000ff';
            });

            // Append checkbox, task text, and delete button to the list item
            li.appendChild(checkBox);
            li.appendChild(taskText); 
            li.appendChild(deleteButton);
            
            // Append the list item to the task list
            taskList.appendChild(li);
        
        });
    };

    return {
        addTask,
        clearTasks
    };

})();
document.getElementById('addTaskButton').addEventListener('click', TaskManager.addTask);
document.getElementById('taskInput').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        TaskManager.addTask();
    }
});

document.getElementById('clearTasksButton').addEventListener('click', () => {
    TaskManager.clearTasks();
});