const inputEl = document.querySelector("#exampleFormControlInput1");
const inputDateEl = document.querySelector("#date");
const addTodoBtnEl = document.querySelector("#add-todo");
const todoListBodyEl = document.querySelector("#todo-list-body");
const filterSelectEl = document.querySelector("#filter");
let todos = [];

function addTodo() {
  const todo = {
    id: new Date().getTime(),
    title: inputEl.value,
    due_date: inputDateEl.value
      ? new Date(inputDateEl.value).toISOString()
      : null,
    is_complated: false,
    is_active: true,
  };
  todos.push(todo);
  renderTodo(todos);
  inputEl.value = "";
}

function deleteTodo(id) {
  const filteredTodos = todos.filter((todo) => todo.id !== id);
  todos = filteredTodos;
  renderTodo(filteredTodos);
}

function filterTodos(value) {
  switch (value) {
    case "complated": {
      const filterTodo = todos.filter((todo) => todo.is_complated);
      renderTodo(filterTodo);
      break;
    }
    case "active": {
      const filterTodo = todos.filter((todo) => todo.is_active);
      renderTodo(filterTodo);
      break;
    }
    case "all": {
      renderTodo(todos);
      break;
    }
    case "due-date": {
      const currentDate = new Date().toISOString();
      const filterTodo = todos.filter((todo) => currentDate > todo.due_date);
      renderTodo(filterTodo);
      break;
    }
  }
}

function setComplatedTodo(event, id) {
  const todo = todos.find((todo) => todo.id === id);
  if (!todo.is_complated) {
    todo.is_complated = true;
    renderTodo(todos);
  } else {
    todo.is_complated = false;
    renderTodo(todos);
  }
}

function renderTodo(todos) {
  todoListBodyEl.innerHTML = "";
  todos.forEach((element) => {
    todoListBodyEl.innerHTML += `<ul
                  class="list-group list-group-horizontal rounded-0 bg-transparent"
                >
                  <li
                    class="list-group-item d-flex align-items-center ps-0 pe-3 py-1 rounded-0 border-0 bg-transparent"
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input me-0"
                        type="checkbox"
                        onchange = setComplatedTodo(event,${element.id})
                        value=""
                        id="flexCheckChecked1"
                        aria-label="..."
                        ${element.is_complated && "checked"}
                      />
                    </div>
                  </li>
                  <li
                    class="list-group-item px-3 py-1 d-flex align-items-center flex-grow-1 border-0 bg-transparent"
                  >
                    <p ${element.is_complated ? "style = text-decoration:line-through" : ""} class="lead fw-normal mb-0">
                      ${element.title}
                    </p>
                  </li>
                  <li
                    class="list-group-item ps-3 pe-0 py-1 rounded-0 border-0 bg-transparent"
                  >
                    <div class="d-flex flex-row justify-content-end mb-1">
                      <a
                        href="#!"
                        class="text-info"
                        data-mdb-tooltip-init
                        title="Edit todo"
                        ><i class="fas fa-pencil-alt me-3"></i
                      ></a>
                      <a
                        href="#!"
                        class="text-danger"
                        onclick = deleteTodo(${element.id})
                        data-mdb-tooltip-init
                        title="Delete todo"
                        ><i class="fas fa-trash-alt"></i
                      ></a>
                    </div>
                    <div class="text-end text-muted">
                      <a
                        href="#!"
                        class="text-muted"
                        data-mdb-tooltip-init
                        title="Created date"
                      >
                        <p class="small mb-0">
                          <i class="fas fa-info-circle me-2"></i>${element.due_date ? new Date(element.due_date).toLocaleDateString() : ""}
                        </p>
                      </a>
                    </div>
                  </li>
                </ul>`;
  });
}

renderTodo(todos);

filterSelectEl.onchange = function (event) {
  const value = event.target.value;
  filterTodos(value);
};

addTodoBtnEl.onclick = function () {
  addTodo();
};

inputEl.onkeydown = function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
};

