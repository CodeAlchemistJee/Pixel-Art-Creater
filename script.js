// 1. Grab DOM elements
const grid = document.getElementById("grid");
const gridSizeSelect = document.getElementById("gridSize");
const colorPicker = document.getElementById("colorPicker");
const colorValue = document.getElementById("colorValue");
const swatches = document.getElementById("swatches");
const pencilBtn = document.getElementById("pencilBtn");
const eraserBtn = document.getElementById("eraserBtn");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");
const gridLinesToggle = document.getElementById("gridLinesToggle");
const exportBtn = document.getElementById("exportBtn");

// 2. Application State
let gridSize = 16;
let currentColor = "#1e293b";
let currentTool = "pencil"; // "pencil" or "eraser"
let isDrawing = false;
let history = [];
const MAX_HISTORY = 20;
const BLANK_COLOR = "#ffffff";

// 3. Build the Grid Dynamically
function createGrid(size) {
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  const totalCells = size * size;
  for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement("div");
    cell.classList.add("pixel-cell");
    cell.dataset.color = BLANK_COLOR;
    cell.style.backgroundColor = BLANK_COLOR;

    // Start stroke on mouse press
    cell.addEventListener("mousedown", () => {
      saveHistory();
      isDrawing = true;
      paintCell(cell);
    });

    // Continue stroke when dragging across cells
    cell.addEventListener("mouseenter", () => {
      if (isDrawing) {
        paintCell(cell);
      }
    });

    grid.appendChild(cell);
  }
}

// Stop drawing even if mouse is released outside the grid
window.addEventListener("mouseup", () => {
  isDrawing = false;
});

// 4. Paint or Erase a Single Cell
function paintCell(cell) {
  const colorToApply = currentTool === "eraser" ? BLANK_COLOR : currentColor;
  cell.dataset.color = colorToApply;
  cell.style.backgroundColor = colorToApply;
}

// 5. History Snapshot & Undo Logic
function saveHistory() {
  const cells = document.querySelectorAll(".pixel-cell");
  const snapshot = Array.from(cells).map((cell) => cell.dataset.color);
  history.push(snapshot);

  if (history.length > MAX_HISTORY) {
    history.shift(); // Remove oldest snapshot
  }
}

function undoLastAction() {
  if (history.length === 0) return;

  const previousSnapshot = history.pop();
  const cells = document.querySelectorAll(".pixel-cell");

  cells.forEach((cell, index) => {
    const savedColor = previousSnapshot[index];
    cell.dataset.color = savedColor;
    cell.style.backgroundColor = savedColor;
  });
}

// 6. Tool & Color Controls
function setActiveTool(tool) {
  currentTool = tool;
  pencilBtn.classList.toggle("active", tool === "pencil");
  eraserBtn.classList.toggle("active", tool === "eraser");
}

pencilBtn.addEventListener("click", () => setActiveTool("pencil"));
eraserBtn.addEventListener("click", () => setActiveTool("eraser"));

colorPicker.addEventListener("input", (e) => {
  currentColor = e.target.value;
  colorValue.textContent = currentColor;
  setActiveTool("pencil");
});

swatches.addEventListener("click", (e) => {
  if (!e.target.classList.contains("swatch")) return;
  currentColor = e.target.dataset.color;
  colorPicker.value = currentColor;
  colorValue.textContent = currentColor;
  setActiveTool("pencil");
});

undoBtn.addEventListener("click", undoLastAction);

clearBtn.addEventListener("click", () => {
  saveHistory();
  const cells = document.querySelectorAll(".pixel-cell");
  cells.forEach((cell) => {
    cell.dataset.color = BLANK_COLOR;
    cell.style.backgroundColor = BLANK_COLOR;
  });
});

gridSizeSelect.addEventListener("change", (e) => {
  gridSize = Number(e.target.value);
  history = []; // Reset history when dimensions change
  createGrid(gridSize);
});

gridLinesToggle.addEventListener("change", (e) => {
  grid.classList.toggle("show-lines", e.target.checked);
});

// 7. Export Grid as PNG via Offscreen <canvas>
exportBtn.addEventListener("click", () => {
  const scale = 20; // Each pixel becomes 20x20px in the exported PNG
  const canvas = document.createElement("canvas");
  canvas.width = gridSize * scale;
  canvas.height = gridSize * scale;

  const ctx = canvas.getContext("2d");
  const cells = document.querySelectorAll(".pixel-cell");

  cells.forEach((cell, index) => {
    const row = Math.floor(index / gridSize);
    const col = index % gridSize;
    ctx.fillStyle = cell.dataset.color || BLANK_COLOR;
    ctx.fillRect(col * scale, row * scale, scale, scale);
  });

  const link = document.createElement("a");
  link.download = `pixel-art-${gridSize}x${gridSize}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
});

// Initialize default 16x16 grid on page load
createGrid(gridSize);