# Stack Data Structure Visualizer

An interactive web-based visualization tool for learning the **Stack** data structure in **C language**, demonstrating both Array and Linked List implementations with live animations.

---

## 👥 Group Members

| Roll Number   | Name                    |
|---------------|-------------------------|
| 3542511039    | Purab Jitendra Sengar   |
| 3542511040    | Palak                   |
| 3542511041    | Uday Sanjay Gambhire    |

---

## 📚 Topic

**Data Structures — Stack (C Language)**

Covers:
- Stack using **Array** (static memory, fixed size)
- Stack using **Linked List** (dynamic memory, heap allocation)
- Operations: **Push**, **Pop**, **Peek**, **Reset**
- Live memory layout and step-by-step code explanation

---

## 📁 Project Files

```
stack-visualizer/
├── index.html   — Main page structure and layout
├── style.css    — Styling, animations, dark theme
├── app.js       — Stack logic, rendering, and interactivity
└── README.md    — This file
```

---

## 🚀 How to Run

No server, no installation required.

1. Download or clone all four files into the **same folder**
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge)
3. The visualizer loads instantly

> ✅ Works completely offline — no internet needed after the page loads (Google Fonts loads from CDN on first open).

---

## 🎮 How to Use

### Switching Modes
Use the **📦 Array Stack** and **🔗 Linked List Stack** buttons in the top bar to switch between the two implementations.

### Operations
| Button | Action |
|--------|--------|
| **PUSH ⬆** | Type a number (0–99) in the input box and click PUSH to add it to the top of the stack |
| **POP ⬇** | Removes and returns the top element from the stack |
| **PEEK 👁** | Shows the top element without removing it |
| **RESET ↺** | Clears the entire stack back to its initial state |

### Reading the Visualizer
- The **left panel** shows the animated stack and a memory layout diagram that updates in real time
- The **right panel** shows the actual C code — click the tabs (Struct / Push / Pop / Peek / Full Code) to see each function
- The **step-by-step box** at the bottom explains exactly what the C code is doing for each operation

### Tips
- Try pushing values until the Array stack is **full** to see Stack Overflow handling
- Try popping from an **empty** stack to see Stack Underflow handling
- Compare how the Linked List stack grows with no size limit vs the fixed Array stack

---

## 🛠️ Technologies Used

- **HTML5** — Page structure
- **CSS3** — Animations, transitions, dark theme with neon accents
- **Vanilla JavaScript** — Stack logic and DOM rendering
- **Google Fonts** — Syne, Space Mono, Fira Code