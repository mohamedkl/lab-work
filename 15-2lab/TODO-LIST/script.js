
        const taskInput = document.getElementById('taskInput');
        const addBtn = document.getElementById('addBtn');
        const taskList = document.getElementById('taskList');
        const counterDiv = document.getElementById('counter');

        let taskCount = 0;

        function updateCounter() {
            counterDiv.textContent = `Total tasks: ${taskCount}`;
        }

        function addTask() {
            const taskText = taskInput.value;

            if (taskText.trim() === '') {
                alert("Please enter a task!");
                return;
            }

            const li = document.createElement('li');
            li.textContent = taskText;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';

            // Add click event listener to delete button
            deleteBtn.onclick = function() {
                taskList.removeChild(li); 
                taskCount--;              
                updateCounter();          
            };

            li.appendChild(deleteBtn);

            taskList.appendChild(li);

            taskInput.value = '';

            taskCount++;
            updateCounter();
        }

        addBtn.addEventListener('click', addTask);

        taskInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addTask();
            }
        });
