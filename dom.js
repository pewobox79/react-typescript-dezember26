const container = document.createElement("div")
const paragraph = document.createElement("p")
const btn = document.createElement("button")
paragraph.textContent = "hallo"

btn.addEventListener("click", ()=> console.log("btn clicked"))



container.append(paragraph)
document.body.append(container)
console.log("container", container)