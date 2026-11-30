# 🖥️ Windows Desktop Portfolio

An interactive, OS-inspired personal portfolio website designed to replicate a Windows desktop environment. Built to showcase my background, projects, social links, and contact information through draggable, interactive application windows.

![Project Preview](./preview.png)

<!-- Replace ./preview.png with an actual screenshot or GIF of your desktop portfolio -->

---

## ✨ Features

- **Interactive Window Manager:** Open, close, minimize, maximize, and drag-and-drop application windows freely across the desktop workspace.
- **Dynamic Focus & Z-Index Stacking:** Clicking any window brings it to the foreground, mimicking native desktop multitasking.
- **Desktop Shortcuts & Start Menu:** Launch applications directly from desktop icons or via the Start Menu on the bottom taskbar.
- **Live Taskbar & System Clock:** Track open and minimized applications in real time alongside a live digital clock.
- **Built-in Portfolio Apps:**
  - `About.exe` — Personal bio, skills, education, and background.
  - `Projects.exe` — Curated showcase of featured projects with tech stacks, live demos, and source code links.
  - `Socials.exe` — Quick access to GitHub, LinkedIn, Instagram, and one-click email copy.
  - `Contact.exe` — Built-in contact form for direct inquiries.
- **Responsive Layout:** Adapts automatically for smaller viewports so windows remain readable and accessible on mobile devices.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Window Dragging:** `react-draggable` (or custom pointer event handlers)
- **Deployment:** [Vercel / Netlify / GitHub Pages]

---

## 📂 Project Structure

```text
├── public/
│   └── preview.png
├── src/
│   ├── components/
│   │   ├── apps/
│   │   │   ├── AboutApp.jsx
│   │   │   ├── ProjectsApp.jsx
│   │   │   ├── SocialsApp.jsx
│   │   │   └── ContactApp.jsx
│   │   ├── DesktopIcon.jsx
│   │   ├── StartMenu.jsx
│   │   ├── Taskbar.jsx
│   │   └── Window.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```
