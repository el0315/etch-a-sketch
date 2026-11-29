const DEFAULT_PEN_COLOR = "rgb(255, 255, 255, 0.8)";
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

function generateGridSquare() {
  const gridSquare = document.createElement("div");
  gridSquare.classList.add("grid-square");
  gridSquare.addEventListener("mouseenter", (event) =>
    colorGridSquares(event, gridSquare),
  );
  gridSquare.addEventListener("mousedown", (event) =>
    colorGridSquares(event, gridSquare),
  );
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
  updateGridlines();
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

function getPenColor(gridSquare) {
  let penColor;
  let R = Math.floor(Math.random() * 256);
  let G = Math.floor(Math.random() * 256);
  let B = Math.floor(Math.random() * 256);
  let A = 0.9;
  const currentGridSquareBackgroundColor = gridSquare.style.backgroundColor;

  if (!rainbowMode && currentGridSquareBackgroundColor === "") {
    penColor = DEFAULT_PEN_COLOR;
  } else if (rainbowMode && currentGridSquareBackgroundColor === "") {
    penColor = `rgba(${R},${G},${B},${A})`;
  } else if(Number(currentGridSquareBackgroundColor.at(-2)) > 0) {
    //update the alpha value of the background color string :)
    penColor =
      currentGridSquareBackgroundColor.slice(0, -2) +
      `${Number(currentGridSquareBackgroundColor.at(-2)) - 1}`;
  }
  return penColor;
}

function colorGridSquares(event, gridSquare) {
  if (event.buttons & 1) {
    if (gridSquare != null) {
      // console.log(gridSquare.style.backgroundColor);
      gridSquare.style.backgroundColor = getPenColor(gridSquare);
      // console.log(gridSquare.style.backgroundColor);
    }
  } else if (event.buttons === 2) {
    if (gridSquare != null) {
      gridSquare.style.backgroundColor = "";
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
