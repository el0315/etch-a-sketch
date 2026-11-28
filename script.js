const SKETCH_GRID_AREA = 400;
const squaresPerSideSlider = document.getElementById("squares-per-side-slider");
const sliderValueOutput = document.getElementById("slider-value");
const gridSquareDimensions = SKETCH_GRID_AREA / sliderValueOutput.textContent;
const numSquaresPerSide = document.getElementById("slider-value").textContent;
const penColor = "#36454F"

const sketchContainer = document.querySelector(".sketch-container");
sketchContainer.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});
sketchContainer.addEventListener("mousedown", (event) => {
    event.preventDefault();
})

const clearButton = document.querySelector(".clear-button");
clearButton.addEventListener("click", () => {
  const gridSquares = document.querySelectorAll(".grid-square");
  gridSquares.forEach(
    (gridSquare) => (gridSquare.style.backgroundColor = ""),
  );
});

function generateGridSquare(gridSquareDimensions) {
  const gridSquare = document.createElement("div");
  gridSquare.classList.add("grid-square");
  gridSquare.style.width = `${gridSquareDimensions}px`;
  gridSquare.style.height = `${gridSquareDimensions}px`;
  return gridSquare;
}

function generateRow(numSquaresPerSide, gridSquareDimensions) {
  const row = document.createElement("div");
  row.classList.add("row");
  for (let i = 1; i <= numSquaresPerSide; i++) {
    row.appendChild(generateGridSquare(gridSquareDimensions));
  }
  return row;
}

function generateSketchGrid(numSquaresPerSide, gridSquareDimensions) {
  //needed to replace existing grid squares, if they exist
  sketchContainer.replaceChildren();

  for (let i = 1; i <= numSquaresPerSide; i++) {
    sketchContainer.append(
      generateRow(numSquaresPerSide, gridSquareDimensions),
    );
  }
}

function colorGridSquares(event) {
  const gridSquare = event.target.closest(".grid-square");
  if ((event.buttons & 1) === 1) {
    if (gridSquare != null) {
      gridSquare.style.backgroundColor = penColor;
    }
  } else if (event.buttons === 2) {
    if (gridSquare != null) {
      gridSquare.style.backgroundColor = "white";
    }
  }
}

//Initial etch-a-sketch creation
generateSketchGrid(
  numSquaresPerSide,
  gridSquareDimensions,
);

//update squares per side by listening to slider
squaresPerSideSlider.addEventListener("input", (event) => {
  sliderValueOutput.textContent = event.target.value;
  const gridSquareDimensions = SKETCH_GRID_AREA / sliderValueOutput.textContent;
  generateSketchGrid(sliderValueOutput.textContent, gridSquareDimensions);
});

//update drawing listening to mouseclick + move
sketchContainer.addEventListener("mousemove", colorGridSquares);
sketchContainer.addEventListener("mousedown", colorGridSquares);
