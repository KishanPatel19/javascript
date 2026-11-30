// document.createElement
// append
// prepend
// remove 
// after
// before 

const newTodo = document.createElement("li")
console.log(newTodo)
// const newTodoText = document.createTextNode("New Todo From CreateElemet")
// newTodo.append(newTodoText)
newTodo.textContent = "new totdo from createELement"
const todoList = document.querySelector(".todo-list")
todoList.append(newTodo) 
// todoList.prepend(newTodo)

const todo1 = document.querySelector(".todo-list li")
// todo1.remove()


// todoList.before(newTodo)
// todoList.after(newTodo)