// getBoundingClientRect ---> use to determin dimensions of the element 

const sectionTodo = document.querySelector(".section-todo")

const info = sectionTodo.getBoundingClientRect()

console.log(info)