# Personal Homepage Template

<br>

<p align="center">
  <a href="./README.md"><img src="https://img.shields.io/badge/Doc.-English-e2ca8a?style=flat-square&logo=read-the-docs&logoColor=white" alt="English" /></a>
  <a href="./docs/README_CN.md"><img src="https://img.shields.io/badge/文档-简体中文-lightgrey?style=flat-square&logo=read-the-docs&logoColor=white" alt="简体中文" /></a>
</p>

<div align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-4eb1ba" alt="License"></a>
  <img src="https://img.shields.io/badge/Vue-3.5+-4FC08D?style=flat-square&logo=vue.js&logoColor=white" alt="Vue 3">
  <img src="https://img.shields.io/badge/Vite-8.0+-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/TailwindCSS-4.3+-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</div>

<br>

**Personal Homepage Template** is a simple and modern landing page. It features a full-screen 3D city background rendered via Canvas, paired with frosted-glass style animated profile panels to display your links and bio.

<br>

<div align="center">
  <img src="./docs/images/screenshot.png" alt="Screenshot" width="85%" style="border-radius: 8px; border: 1px solid #333; shadow: 0 4px 30px rgba(0,0,0,0.5);" />
  <p align="center">
    <sub>Animated 3D City Background • Interactive Profile Card</sub>
  </p>
</div>

<br>

## 🚀 Core Features

- **Easy Configuration**: All content is managed through JSON files. You don't need to change any Vue code to update your info.
- **Canvas 3D Background**: A procedurally generated city nightscape background rendered with the native Canvas API.
- **Glassmorphism UI**: A clean profile card with simple hover effects and 3D perspective.
- **Lightweight**: Fast loading times thanks to Vite and minimal dependencies.
- **Responsive Fluidity**: Optimized for both desktop and mobile browsers.

## 🏗️ Project Structure

- `src/config/`: Configuration files for site content and metadata.
- `public/`: Static assets such as avatars and icons.
- `dist/`: The final build directory for deployment.

## 📦 Installation

Ensure you have **Node.js (v18+)** installed on your system.

```bash
# Install project dependencies
npm install
```

## ⚙️ Configuration Details

Edit the JSON files in the `src/config/` directory to customize the site content.

### 1. profile.json (Identity)
| Property | Type | Description |
| :--- | :--- | :--- |
| `name` | `String` | Your display name. |
| `avatar` | `String` | Path to your avatar image (e.g., `/avatar.webp`). |
| `bio` | `String` | A short personal introduction. |

### 2. site.json (Settings)
| Property | Type | Description |
| :--- | :--- | :--- |
| `title` | `String` | The title shown in the browser tab. |
| `domain` | `String` | Your domain name shown in the footer. |
| `favicon` | `String` | Path to the website icon. |

### 3. social.json (Links)
| Property | Type | Description |
| :--- | :--- | :--- |
| `platform` | `String` | Name of the platform (e.g., GitHub). |
| `icon` | `String` | Icon identifier (Supports `Github`, `Mail`). |
| `url` | `String` | Your profile or contact link. |
| `target` | `String` | Link target (e.g., `_blank`, `_self`). |

## 💻 Usage Guide

### 1. Local Development
Run the development server to see your changes immediately:
```bash
npm run dev
```

### 2. Production Build
Generate optimized static files for deployment:
```bash
npm run build
```

### 3. Deployment
Upload the contents of the `dist` folder to your web host (e.g., GitHub Pages, Vercel, Netlify).

## 📜 License

This project is licensed under the [MIT License](./LICENSE).

**Personal Homepage Template - A clean and simple personal landing page.**