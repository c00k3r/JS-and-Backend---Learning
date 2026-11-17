//Problem Statement: Given 5 boxes, Assign a random color and a random
// background to each box using DOM concepts.

let colours=["red","green","blue","Brown","orange","purple"]
let box = document.querySelectorAll(".box");
let size = colours.length;

box.forEach(element => {
    let random = Math.floor(Math.random()*size)
    element.computedStyleMap.color=colors[random];
});
box.forEach(element =>{
    let random = Math.floor(Math.random()*size)
    element.computedStyleMap.backgroundColor=colors[random]
});