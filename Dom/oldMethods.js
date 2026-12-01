

// appendChild
// insertBefore
// replaceChild
// removeChild

const ul = document.querySelector(".todo-list")
const newLi = document.createElement("li")
newLi.textContent = "New Todo"

const referLi = document.querySelector(".todo-list li")

// ul.appendChild(newLi)
// ul.insertBefore(newLi ,referLi)
// ul.replaceChild(newLi , referLi)
ul.removeChild(referLi)



