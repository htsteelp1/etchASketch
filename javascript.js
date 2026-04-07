let grid = document.querySelector(".grid");
let childrenCreated = 0;
let button = document.querySelector("button");
function createGridItem() {
    let gridItem = document.createElement("div");
    gridItem.classList.add("gridItem");
    gridItem.addEventListener("mouseover", onHover);
    grid.appendChild(gridItem);
}
function createGrid(size) {
    for (let i = 0; i<(size**2); i++) {
        createGridItem();

    }
}

function onHover(event) {
    console.log("hovered")
    let gridItem = event.target;
    gridItem.style.backgroundColor = "green";
}

createGrid(16);
