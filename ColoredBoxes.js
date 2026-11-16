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