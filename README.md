#  Pixel Art Creator

A lightweight, browser-based **Pixel Art Creator** built from scratch using vanilla **HTML5, CSS3, and JavaScript (ES6)**—with zero external libraries or frameworks.

## ✨ Features

- **Dynamic Pixel Grid:** Switch seamlessly between `16×16`, `24×24`, `32×32`, `48×48`, and `64×64` canvas dimensions.
- **Smooth Click & Drag Drawing:** Paint individual pixels or hold and drag across the grid to draw continuous strokes.
- **Drawing Tools:**
  - **Pencil:** Apply any selected color to the grid.
  - **Eraser:** Reset individual cells back to blank white.
  - **Clear Canvas:** Wipe the entire board clean in one click.
- **Undo History:** Revert mistakes step-by-step (including accidental clears) powered by a state-snapshot `history` array.
- **Color Selection:** Pick any custom hex color via the color picker or choose from 8 quick-access preset swatches.
- **Grid Lines Toggle:** Show or hide cell borders while sketching.
- **PNG Export:** Render your artwork onto an offscreen HTML5 `<canvas>` (scaled up for crisp resolution) and download it as a `.png` file.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic layout, toolbar controls, and offscreen `<canvas>` export.
- **CSS3:** Responsive Flexbox workspace and dynamic CSS Grid (`repeat(size, 1fr)`) board rendering.
- **JavaScript (Vanilla):** DOM manipulation, mouse event handling (`mousedown`, `mouseenter`, `window` `mouseup`), state management, and `toDataURL()` image export.

---

## 📂 Project Structure

```text
pixel-art-creator/
├── index.html      # Toolbar controls and pixel grid container
├── style.css       # Layout, responsive design, and CSS Grid cell styling
├── script.js       # Grid generation, drawing logic, Undo stack, and PNG export
└── README.md       # Project documentation
