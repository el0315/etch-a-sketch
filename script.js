const squaresPerSideSlider = document.getElementById("squares-per-side-slider");
const sliderValueOutput = document.getElementById("slider-value");
let rainbowMode = false;
let showingGridlines = false;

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
  updateGridlines();
});

const toggleGridlinesButton = document.querySelector(
  ".toggle-gridlines-button",
);

toggleGridlinesButton.addEventListener("click", () => {
  const gridlineDetail = document.querySelector(".gridline-detail");
  if (showingGridlines) {
    showingGridlines = false;
    gridlineDetail.textContent = "off";
  } else {
    showingGridlines = true;
    gridlineDetail.textContent = "on";
  }
  updateGridlines();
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
    let R = Math.floor(Math.random() * 256);
    let G = Math.floor(Math.random() * 256);
    let B = Math.floor(Math.random() * 256);
    penColor = `rgb(${R},${G},${B})`;
  } else {
    penColor = "#36454F";
  }
  return penColor;
}

function generateGridSquare() {
  const gridSquare = document.createElement("div");
  gridSquare.classList.add("grid-square");
  return gridSquare;
}

function generateRow(numSquaresPerSide) {
  const row = document.createElement("div");
  row.classList.add("row");
  for (let i = 1; i <= numSquaresPerSide; i++) {
    row.appendChild(generateGridSquare());
  }
  return row;
}

function generateSketchGrid(numSquaresPerSide) {
  const rows = [];
  for (let i = 0; i < numSquaresPerSide; i++) {
    rows.push(generateRow(numSquaresPerSide));
  }
  //needed to replace existing grid squares, if they exist
  sketchContainer.replaceChildren(...rows);
  updateGridlines()
}

function updateGridlines() {
  const gridSquares = document.querySelectorAll(".grid-square");
  if (showingGridlines) {
    gridSquares.forEach((gridSquare) =>
      gridSquare.classList.add("show-gridlines"),
    );
  } else {
    gridSquares.forEach((gridSquare) =>
      gridSquare.classList.remove("show-gridlines"),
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
