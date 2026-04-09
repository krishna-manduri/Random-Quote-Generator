# Quotum — Random Quote Generator

A clean, minimal random quote generator built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools, no dependencies — just open `index.html` and it works.

![Preview](https://img.shields.io/badge/status-live-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue) ![HTML](https://img.shields.io/badge/HTML-5-orange) ![CSS](https://img.shields.io/badge/CSS-3-blue) ![JavaScript](https://img.shields.io/badge/JS-ES6+-yellow)

---

## ✨ Features

- **35+ curated quotes** across 5 categories
- **Category filtering** — Motivation, Wisdom, Creativity, Life, Courage
- **Copy to clipboard** — one click copies the formatted quote + author
- **Share on X (Twitter)** — opens a pre-filled tweet
- **Keyboard shortcut** — press `Space` to load a new quote
- **Smooth animations** — fade transitions between quotes
- **Fully responsive** — works on mobile, tablet, and desktop
- **Zero dependencies** — pure vanilla JS, no build step required

---

## 🚀 Quick Start

### Option 1: Open directly
```bash
git clone https://github.com/YOUR_USERNAME/random-quote-generator.git
cd random-quote-generator
open index.html   # macOS
# or double-click index.html on Windows/Linux
```

### Option 2: Local server (recommended)
```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .

# Then visit http://localhost:8080
```

---

## 📁 Project Structure

```
random-quote-generator/
├── index.html      # Main HTML structure
├── style.css       # All styling & animations
├── quotes.js       # Quote data (35+ quotes, 5 categories)
├── app.js          # App logic (filter, render, copy, share)
└── README.md       # This file
```

---

## 🎨 Customization

### Add your own quotes
Open `quotes.js` and add entries to the `QUOTES` array:

```js
{ text: "Your quote here.", author: "Author Name", category: "Wisdom" }
```

Available categories: `Motivation`, `Wisdom`, `Creativity`, `Life`, `Courage`

To add a **new category**, add your quotes with the new category name and add a chip in `index.html`:

```html
<button class="chip" data-category="Science">Science</button>
```

### Change the color theme
All colors are CSS variables in `style.css`:

```css
:root {
  --bg:     #0e0c09;    /* Page background */
  --accent: #c9a96e;    /* Gold accent color */
  --text:   #f0ebe0;    /* Main text */
}
```

---

## ⌨️ Keyboard Shortcut

| Key     | Action         |
|---------|----------------|
| `Space` | New quote      |

---

## 🌐 Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)`
4. Your site will be live at `https://YOUR_USERNAME.github.io/random-quote-generator`

---

## 📄 License

MIT — free to use, modify, and distribute. See [LICENSE](LICENSE) for details.

---

## 🙏 Credits

Built with [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [DM Mono](https://fonts.google.com/specimen/DM+Mono) from Google Fonts.
