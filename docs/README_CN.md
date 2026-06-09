# Personal Homepage Template

<br>

<p align="center">
  <a href="../README.md"><img src="https://img.shields.io/badge/Doc.-English-lightgrey?style=flat-square&logo=read-the-docs&logoColor=white" alt="English" /></a>
  <a href="./README_CN.md"><img src="https://img.shields.io/badge/文档-简体中文-e2ca8a?style=flat-square&logo=read-the-docs&logoColor=white" alt="简体中文" /></a>
</p>

<div align="center">
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-4eb1ba" alt="License"></a>
  <img src="https://img.shields.io/badge/Vue-3.5+-4FC08D?style=flat-square&logo=vue.js&logoColor=white" alt="Vue 3">
  <img src="https://img.shields.io/badge/Vite-8.0+-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/TailwindCSS-4.3+-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</div>

<br>

**Personal Homepage Template** 是一个极简、现代的个人主页模板。它通过 Canvas 渲染的全屏 3D 城市背景和毛玻璃风格的动态卡片，用于展示你的个人简介与社交链接。

<br>

<div align="center">
  <img src="./images/screenshot.png" alt="项目截图" width="85%" style="border-radius: 8px; border: 1px solid #333; shadow: 0 4px 30px rgba(0,0,0,0.5);" />
  <p align="center">
    <sub>实时渲染的 3D 城市背景 • 交互式动态信息卡片</sub>
  </p>
</div>

<br>

## 🚀 核心特性

- **简单配置**: 所有的内容都通过 JSON 文件管理。修改信息不需要改动任何 Vue 代码。
- **Canvas 3D 背景**: 使用原生 Canvas 接口编写的程序化城市夜景背景。
- **简洁 UI**: 信息卡片支持 3D 旋转效果和悬停反馈。
- **轻量化**: 依赖极少，构建产物精简，加载速度快。
- **适配移动端**: 遵循移动优先原则，在各种屏幕尺寸下均能正常显示。

## 🏗️ 项目结构

- `src/config/`: **配置中心**。存放所有内容与元数据配置文件。
- `public/`: **静态资源库**。存放头像、网站图标等静态资源。
- `dist/`: **产物目录**。打包生成的最终网页文件，可直接部署。

## 📦 安装

请确保您的环境中已安装 **Node.js (v18+)**。

```bash
# 安装项目依赖
npm install
```

## ⚙️ 配置详解

项目遵循“配置优于代码”的原则。所有的个性化设置均在 `src/config/` 目录下完成。

### 1. profile.json (个人资料)
| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| `name` | `String` | 你的姓名或昵称。 |
| `avatar` | `String` | 头像的文件路径（如 `/avatar.webp`）。 |
| `bio` | `String` | 一段简单的个人介绍。 |

### 2. site.json (站点设置)
| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| `title` | `String` | 浏览器标签页上显示的标题。 |
| `domain` | `String` | 你的域名（用于显示在页脚版权栏）。 |
| `favicon` | `String` | 网站图标的路径。 |

### 3. social.json (社交链接)
| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| `platform` | `String` | 平台名称（如 GitHub）。 |
| `icon` | `String` | 图标标识符（目前支持 `Github`, `Mail`）。 |
| `url` | `String` | 你的个人主页链接。 |
| `target` | `String` | 链接打开方式（如 `_blank`, `_self`）。 |

## 💻 运行与部署

### 1. 本地开发预览
启动支持热更新的开发服务器：
```bash
npm run dev
```

### 2. 打包构建
生成用于发布的静态文件：
```bash
npm run build
```

### 3. 部署方案
1. 运行构建命令生成 `dist` 文件夹。
2. 将 `dist` 目录下的所有内容上传至托管服务商。
3. 推荐服务：GitHub Pages, Vercel, Netlify 或自定义服务器。

## 📜 许可协议

本项目基于 [MIT License](./LICENSE) 协议开源。

**Personal Homepage Template - 一个简洁现代的个人主页模板。**