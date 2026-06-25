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
git clone https://github.com/YOUR_USERNAME/resume-builder.git
cd resume-builder
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and fill in:

```env
REACT_APP_AUTHOR_NAME=Your Full Name
REACT_APP_AUTHOR_EMAIL=your@email.com
```

### 3. Run locally

```bash
npm start
```

Opens at http://localhost:3000

### 4. Build for production

```bash
npm run build
```

## 🌐 Deploy to Vercel (Free)

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B: GitHub + Vercel Dashboard

1. Push to GitHub
2. Go to https://vercel.com → New Project → Import your repo
3. Set environment variables in Vercel dashboard:
   - `REACT_APP_AUTHOR_NAME`
   - `REACT_APP_AUTHOR_EMAIL`
4. Deploy!

## 🔑 Environment Variables

| Variable | Description | Required |
|---|---|---|
| `REACT_APP_AUTHOR_NAME` | Your name shown in footer | Recommended |
| `REACT_APP_AUTHOR_EMAIL` | Your email shown in footer | Recommended |

## 🛠 Tech Stack

- **React 18** — UI framework
- **html2canvas + jsPDF** — PDF generation
- **CSS Variables** — dynamic theming
- **Vercel** — deployment

## 📋 Project Structure

```
src/
├── App.js              # Main app, state management
├── App.css             # Layout styles
├── index.css           # Global variables and resets
└── components/
    ├── Header.js/css   # Top nav, download, share
    ├── Sidebar.js      # Section nav, template/color picker
    ├── ResumeForm.js/css # All form sections with AI buttons
    ├── ResumePreview.js/css # 4 resume templates
    ├── Footer.js/css   # Author info + Digital Heroes button
    └── Toast.js/css    # Notification system
```

## 📄 License

MIT — free to use, modify, and deploy.

---

Built with ❤️ using React
