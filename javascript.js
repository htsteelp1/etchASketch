let grid = document.querySelector(".grid");
let childrenCreated = 0;
let button = document.querySelector("button");
button.addEventListener("click",newGridButton)
function createGridItem(size) {
    let gridItem = document.createElement("div");
    gridItem.classList.add("gridItem");
    gridItem.addEventListener("mouseover", onHover);
    gridItem.style.width = (100/size).toString() + "%";
    gridItem.style.height = (100/size).toString() + "%";
    grid.appendChild(gridItem);
}
function createGrid(size) {
    for (let i = 0; i<(size**2); i++) {
        createGridItem(size);

    }
}

function onHover(event) {
    console.log("hovered")
    let gridItem = event.target;
    gridItem.style.backgroundColor = "green";
}
function removeAllChildren(node) {
    while (node.firstChild) {
        node.removeChild(node.firstChild);
    }
}
function newGridButton() {
    let size = prompt("What size do you want?");
    removeAllChildren(grid);
    createGrid(size);

}
createGrid(16);
