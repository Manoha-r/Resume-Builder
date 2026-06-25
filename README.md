# ⚡ Resume Builder

A stunning resume builder with real-time preview, 4 templates, 6 color schemes, and clean, responsive layout.

## ✨ Features

- **Real-time preview** — see changes instantly as you type
- **4 professional templates** — Modern, Classic, Minimal, Bold
- **6 color schemes** — customize accent colors
- **PDF export** — download a pixel-perfect PDF resume
- **Share via link** — encode and share your resume as a URL
- **ATS-optimized** — clean structure for applicant tracking systems
- **Fully responsive** — works on mobile and desktop

## 🚀 Quick Start

### 1. Clone and install

```bash
git clone https://github.com/Manoha-r/Resume-Builder.git
cd resume-builder
npm install
```

### 2. Run locally

```bash
npm start
```

Opens at http://localhost:3000

### 3. Build for production

```bash
npm run build
```

## 🛠 Tech Stack

- **React 18** — UI framework
- **html2canvas + jsPDF** — PDF generation
- **CSS Variables** — dynamic theming

## 📋 Project Structure

```
src/
├── App.js              # Main app, state management
├── App.css             # Layout styles
├── index.css           # Global variables and resets
└── components/
    ├── Header.js/css   # Top nav, download, share
    ├── Sidebar.js      # Section nav, template/color picker
    ├── ResumeForm.js/css # All form sections
    ├── ResumePreview.js/css # 4 resume templates
    ├── Footer.js/css   # Author info
    └── Toast.js/css    # Notification system
```

## 📄 License

MIT — free to use, modify, and deploy.

---

Built with ❤️ using React
