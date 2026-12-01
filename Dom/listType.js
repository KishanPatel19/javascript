// static list 
// Live list 

// querySelectorAll --> NodeList --> Static list 
// getElementsBySomthing --> HTMLCollection --> Live list 


// const listItems = document.querySelectorAll(".todo-list li") missing 6th elemet

const ul = document.querySelector(".todo-list") // include 6th elemnt 
const listItems = ul.getElementsByTagName("li")
const sixthLi = document.createElement("li")
sixthLi.textContent = "item 6"


ul.append(sixthLi)

console.log(listItems)