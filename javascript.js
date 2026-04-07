let grid = document.querySelector(".grid");
let childrenCreated = 0;
function createGridItem() {
    let gridItem = document.createElement("div");
    gridItem.classList.add("gridItem");
    gridItem.addEventListener("mouseover", onHover);
    grid.appendChild(gridItem);
}
for (let i = 0; i<(16*16); i++) {
    createGridItem();
    childrenCreated++;

}
function onHover(event) {
    console.log("hovered")
    let gridItem = event.target;
    gridItem.style.backgroundColor = "green";
}
console.log(childrenCreated)