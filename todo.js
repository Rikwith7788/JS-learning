let todoList = [];

function renderTodoList() {
  const listElement = document.querySelector('.js-todo-list');
  listElement.innerHTML = '';
  todoList.forEach((todo, index) => {
    const li = document.createElement('li');
    
    let display = `<span><strong>${todo.name}</strong>`;
    if (todo.date && todo.time) {
      display += ` | <span style='color:#888;'>${todo.date}</span> | <span style='color:#888;'>${todo.time}</span>`;
    } else if (todo.date) {
      display += ` | <span style='color:#888;'>${todo.date}</span>`;
    } else if (todo.time) {
      display += ` | <span style='color:#888;'>${todo.time}</span>`;
    }
    display += '</span>';
    li.innerHTML = display + ' ';
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = function() {
      deleteTodo(index);
    };
    li.appendChild(delBtn);
    listElement.appendChild(li);
  });
}

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const dateElement = document.querySelector('.js-date-input');
  const timeElement = document.querySelector('.js-time-input');
  const name = inputElement.value.trim();
  const date = dateElement.value;
  const time = timeElement.value;
  if (name) {
    todoList.push({ name, date, time });
    renderTodoList();
    inputElement.value = '';
    dateElement.value = '';
    timeElement.value = '';
  }
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  renderTodoList();
}

renderTodoList();