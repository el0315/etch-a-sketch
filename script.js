const SKETCH_GRID_AREA = 400;
const squaresPerSideSlider = document.getElementById("squares-per-side-slider");
const sliderValueOutput = document.getElementById("slider-value");
let rainbowMode = false;

const sketchContainer = document.querySelector(".sketch-container");
sketchContainer.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});
sketchContainer.addEventListener("mousedown", (event) => {
  event.preventDefault();
});

const clearButton = document.querySelector(".clear-button");
clearButton.addEventListener("click", () => {
  const gridSquares = document.querySelectorAll(".grid-square");
  gridSquares.forEach((gridSquare) => (gridSquare.style.backgroundColor = ""));
});

const rainbowModeButton = document.querySelector(".rainbow-mode-button");
rainbowModeButton.addEventListener("click", () => {
  rainbowModeButton.classList.toggle("active");
  if (rainbowMode) {
    rainbowMode = false;
  } else {
    rainbowMode = true;
  }
});

function getPenColor() {
  let penColor;
  if (rainbowMode) {
    let R = Math.floor(Math.random() * 255 + 1);
    let G = Math.floor(Math.random() * 255 + 1);
    let B = Math.floor(Math.random() * 255 + 1);
    penColor = `rgb(${R},${G},${B})`;
  } else {
    penColor = "#36454F";
  }
  return penColor;
}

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

function generateSketchGrid(numSquaresPerSide) {
  const gridSquareDimensions = SKETCH_GRID_AREA / numSquaresPerSide;
  //needed to replace existing grid squares, if they exist
  sketchContainer.replaceChildren();

  for (let i = 0; i < numSquaresPerSide; i++) {
    sketchContainer.append(
      generateRow(numSquaresPerSide, gridSquareDimensions),
    );
  }
}

function colorGridSquares(event) {
  const gridSquare = event.target.closest(".grid-square");
  if ((event.buttons & 1) === 1) {
    if (gridSquare != null) {
      gridSquare.style.backgroundColor = getPenColor();
    }
  } else if (event.buttons === 2) {
    if (gridSquare != null) {
      gridSquare.style.backgroundColor = "white";
    }
  }
}

//Initial etch-a-sketch creation
generateSketchGrid(Number(squaresPerSideSlider.value));

//update squares per side by listening to slider
squaresPerSideSlider.addEventListener("input", (event) => {
  const numSquaresPerSide = Number(event.target.value);
  sliderValueOutput.textContent = numSquaresPerSide;
  generateSketchGrid(numSquaresPerSide);
});

//update drawing listening to mouseclick + move
sketchContainer.addEventListener("mousemove", colorGridSquares);
sketchContainer.addEventListener("mousedown", colorGridSquares);
