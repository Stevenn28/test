(function () {
    'use strict';

    var storageKey = 'betterbuyDashboardTodos';
    var form = document.getElementById('todoForm');
    var input = document.getElementById('todoInput');
    var list = document.getElementById('todoList');
    var empty = document.getElementById('todoEmpty');
    var summary = document.getElementById('todoSummary');
    var clearCompleted = document.getElementById('clearCompleted');

    if (!form || !input || !list || !empty || !summary || !clearCompleted) {
        return;
    }

    var todos = loadTodos();

    function loadTodos() {
        try {
            return JSON.parse(localStorage.getItem(storageKey)) || [];
        } catch (error) {
            return [];
        }
    }

    function saveTodos() {
        localStorage.setItem(storageKey, JSON.stringify(todos));
    }

    function renderTodos() {
        list.innerHTML = '';

        todos.forEach(function (todo) {
            var item = document.createElement('li');
            item.className = 'todo-item' + (todo.completed ? ' is-complete' : '');
            item.setAttribute('data-id', todo.id);

            var checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.setAttribute('aria-label', 'Mark task as complete');

            var title = document.createElement('p');
            title.className = 'todo-title';
            title.textContent = todo.title;

            var remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'btn btn-sm btn-outline-danger';
            remove.textContent = 'Delete';

            item.appendChild(checkbox);
            item.appendChild(title);
            item.appendChild(remove);
            list.appendChild(item);
        });

        var completedCount = todos.filter(function (todo) {
            return todo.completed;
        }).length;

        empty.style.display = todos.length ? 'none' : 'block';
        clearCompleted.disabled = completedCount === 0;
        summary.textContent = todos.length + ' task' + (todos.length === 1 ? '' : 's') + ' / ' + completedCount + ' completed';
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var title = input.value.trim();
        if (!title) {
            return;
        }

        todos.unshift({
            id: Date.now().toString(36),
            title: title,
            completed: false
        });

        input.value = '';
        saveTodos();
        renderTodos();
    });

    list.addEventListener('change', function (event) {
        if (event.target.type !== 'checkbox') {
            return;
        }

        var id = event.target.closest('.todo-item').getAttribute('data-id');
        todos = todos.map(function (todo) {
            if (todo.id === id) {
                return {
                    id: todo.id,
                    title: todo.title,
                    completed: event.target.checked
                };
            }

            return todo;
        });

        saveTodos();
        renderTodos();
    });

    list.addEventListener('click', function (event) {
        if (event.target.tagName !== 'BUTTON') {
            return;
        }

        var id = event.target.closest('.todo-item').getAttribute('data-id');
        todos = todos.filter(function (todo) {
            return todo.id !== id;
        });

        saveTodos();
        renderTodos();
    });

    clearCompleted.addEventListener('click', function () {
        todos = todos.filter(function (todo) {
            return !todo.completed;
        });

        saveTodos();
        renderTodos();
    });

    renderTodos();
})();
