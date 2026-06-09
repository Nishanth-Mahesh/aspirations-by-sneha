# Aspirations by Sneha — Website

Premium interior design studio website built for Mysuru, Karnataka.

## Project Structure

```
aspirations-by-sneha/
├── index.html          ← Main website file
├── css/
│   └── style.css       ← All styles (responsive, mobile-first)
├── js/
│   └── main.js         ← Interactions, animations, carousel, form
└── README.md           ← This file
```

## How to Edit

### Open in VS Code
Simply drag the `aspirations-by-sneha` folder into VS Code, or:
```
code aspirations-by-sneha/
```

### Running Locally
Open `index.html` directly in a browser, or use VS Code's Live Server extension for hot reload.

### Key Customizations

**Colors** — Edit `:root` variables at the top of `css/style.css`:
- `--accent: #C4A36A` — Gold accent (change to brand color)
- `--bg: #F9F7F3` — Page background

**Content** — All text is in `index.html`. Search for:
- `+91 98864 65741` — Phone number
- `@as_aspirations` — Instagram handle
- `Mysuru` — Location references

**Images** — Currently using Unsplash URLs. Replace with actual project photos:
```html
<img src="YOUR_IMAGE_PATH.jpg" alt="Description" />
```
For best performance, optimize images to WebP format at 1200px wide.

**Fonts** — Loaded from Google Fonts in `<head>`:
- Headings: Cormorant Garamond
- Body: Inter
- Numbers/Labels: Montserrat

**Portfolio items** — Each `portfolio__item` has a `data-category` attribute:
```html
<div class="portfolio__item" data-category="living"> ... </div>
```
Valid categories: `living`, `kitchen`, `bedroom`, `apartment`, `commercial`

**Form** — Currently shows a success message on submit.
To connect to a real backend, edit the `form.addEventListener('submit', ...)` in `js/main.js`.

Recommended services: Formspree (free), Netlify Forms, or EmailJS.

## Deployment

### Netlify (Recommended — Free)
1. Go to netlify.com → Add new site → Deploy manually
2. Drag the folder into the deploy zone
3. Done — live in seconds

### GitHub Pages
1. Push folder to a GitHub repo
2. Settings → Pages → Deploy from main branch
3. Site will be live at `username.github.io/repo-name`

### Adding a Custom Domain
After deploying, add your domain in the platform's DNS settings and update the `og:url` meta tag in `index.html`.

## SEO
Meta title, description, and keywords are already set for Mysuru/Mysore interior design. Edit in the `<head>` of `index.html`.

## Performance Notes
- All images lazy-load except the hero (loading="eager")
- Fonts are preconnected for faster load
- CSS and JS are single files — no build step needed
- Add images as WebP for best performance

---
© Aspirations by Sneha
