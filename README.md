# Snake Game

A classic **Snake Game** built using **HTML, CSS, and Vanilla JavaScript**, inspired by retro arcade games. The game features smooth controls, increasing difficulty, score tracking, and a clean pixel-style UI.

---

## Demo & Gameplay

- Press **Space-bar** to start the game
- Use **Arrow Keys** to control the snake
- Eat food to grow longer
- Avoid hitting walls or yourself

---

## Features

- Classic snake movement on a 20×20 grid
- Randomly generated food positions
- Increasing game speed as the snake grows
- Live score & high-score tracking
- Retro-style UI with custom borders and pixel font
- Keyboard-based controls

---

## Tech Stack

- **HTML5** – Structure of the game
- **CSS3** – Styling, layout, and retro UI design
- **JavaScript (Vanilla)** – Game logic and interactions
- **Google Fonts** – VT323 pixel-style font

---

## 📂 Project Structure

```bash
snake-game/
│
├── index.html        # Game layout
├── style.css         # Styling and UI
├── script.js         # Game logic
├── snake_logo.png    # Game logo
└── README.md         # Project documentation
```

---

## How to Run Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/rdebraj825/snake-game.git
   ```

2. **Navigate to the project folder**

   ```bash
   cd snake-game
   ```

3. **Open `index.html` in your browser**

   - Double-click the file
   - OR use Live Server (recommended)

---

## Game Controls

| Key       | Action               |
| --------- | -------------------- |
| Space-bar | Start / Restart game |
| ↑ Arrow   | Move Up              |
| ↓ Arrow   | Move Down            |
| ← Arrow   | Move Left            |
| → Arrow   | Move Right           |

---

## Game Logic Overview

- The snake is represented as an array of grid positions
- Food spawns randomly within the grid
- Collision detection handles:

  - Wall collision
  - Self collision

- Game speed dynamically increases as the score grows
