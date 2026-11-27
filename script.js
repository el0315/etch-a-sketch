const squaresPerSideSlider = document.getElementById("squares-per-side-slider");
const sliderValueOutput = document.getElementById("slider-value")


squaresPerSideSlider.addEventListener("input", (event) => {
    sliderValueOutput.textContent = event.target.value
})

function generateGridSquare() {
  const gridSquare = document.createElement("div");
  gridSquare.classList.add("grid-square");
//   gridSquare.textContent = "*";
  return gridSquare;
}

function generateRow(numSquaresPerSide) {
  const row = document.createElement("div");
  row.classList.add("row");
//   row.textContent = "row";
  for (let i = 1; i <= numSquaresPerSide; i++) {
    row.appendChild(generateGridSquare());
  }
  return row;
}

function generateSketchGrid(numSquaresPerSide) {
  const sketchContainer = document.querySelector(".sketch-container");
  for (let i = 1; i <= numSquaresPerSide; i++) {
    sketchContainer.append(generateRow(numSquaresPerSide));
  }
}

generateSketchGrid(16)
