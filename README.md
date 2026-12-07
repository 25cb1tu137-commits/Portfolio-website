# Tushar Birla | Personal Portfolio

A responsive, dark-themed portfolio built with plain **HTML, CSS and JavaScript** (no frameworks, no build step).

## Folder structure

```
portfolio/
├── index.html          <- the page content (all sections)
├── css/
│   └── style.css       <- colours, layout, animations
├── js/
│   └── script.js       <- theme toggle, typing effect, menu, resume, form
├── assets/
│   ├── profile.jpg     <- your profile picture (replace to change)
│   └── resume.pdf      <- ADD YOUR RESUME HERE (not included yet)
└── README.md
```

## 1. Run it on your laptop

**Easiest:** double-click `index.html`. It opens in your browser. You need internet once so the icons and font load.

**Better (recommended):** use VS Code with the *Live Server* extension.
1. Install VS Code, then the "Live Server" extension.
2. Open the `portfolio` folder (File > Open Folder).
3. Right-click `index.html` and choose **Open with Live Server**.

The page then refreshes automatically each time you save a file. The resume check also works automatically this way.

## 2. Replace your profile picture

1. Pick a clear, square-ish photo (a face centred in the frame works best). Around 600 x 600 pixels is plenty.
2. Name it `profile.jpg` and put it in the `assets/` folder, replacing the old one.
3. If your file is a `.png` (or has another name), open `index.html`, search for `assets/profile.jpg`, and change the path.

## 3. Add your resume PDF

1. Save your resume as a PDF named exactly **`resume.pdf`**.
2. Put it in the `assets/` folder.
3. If you open the site by double-clicking `index.html` (not Live Server), also open `js/script.js` and change `const RESUME_AVAILABLE = false;` to `true`. Browsers can't check for files on your own computer, so this switch tells the site the PDF exists.
   On Live Server, GitHub Pages or Vercel the site detects the PDF automatically.

Until a PDF exists, the Download and Preview buttons show a friendly "Resume coming soon" message instead of a broken viewer.

## 4. Edit your information

| What | Where |
| --- | --- |
| Text (about, education, skills...) | `index.html`, find the section by its `<!-- comment -->` header |
| Email, typing words, resume path | top of `js/script.js` |
| Colours | the `:root` block at the top of `css/style.css` (`--accent`, `--accent-2`) |
| Projects | the three `<article class="project-card">` blocks in `index.html` |

### Updating a project when it's really finished
1. Change the badge text from "Planned Project" / "Learning Project" to something like "Completed".
2. Change the button's `href` from the profile link to your real repository URL, and its label to "View on GitHub".
3. Adjust the description and tags to match what you actually built.

Only list work you have really done. The project cards and skills are written as a learner's, so keep them honest as you grow.

## 5. Put it online (free)

### Option A: GitHub Pages
1. Create a new public repository on GitHub (for example `portfolio`).
2. Upload all files, keeping the folder structure (`index.html` must be at the top level).
   From a terminal in the `portfolio` folder:
   ```
   git init
   git add .
   git commit -m "Add portfolio website"
   git branch -M main
   git remote add origin https://github.com/25cb1tu137-commits/portfolio.git
   git push -u origin main
   ```
3. On GitHub: **Settings > Pages > Build and deployment**. Set the source to **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://25cb1tu137-commits.github.io/portfolio/`.

### Option B: Vercel
1. Push the project to GitHub (steps above), then sign in at vercel.com with GitHub.
2. Click **Add New > Project**, import the repository, and press **Deploy**. No settings need changing.
3. You'll get a link like `https://your-project.vercel.app`.

Add the live link to your LinkedIn profile (Contact info > Website) and to your GitHub profile.

## 6. How the code works (for beginners)

**index.html** is the skeleton. Each `<section id="...">` is one part of the page. The navbar links such as `href="#about"` jump to the section with `id="about"`.

**style.css**
- *CSS variables* (`--accent`, `--bg`...) hold the colours, so changing one line changes the whole site.
- `[data-theme="light"]` redefines those variables, which is how the dark/light toggle works.
- The *glass* look is `background: rgba(...)` plus `backdrop-filter: blur()`.
- `display: grid` and `@media (max-width: ...)` rules make the layout adapt to phones and tablets.
- `html { scroll-behavior: smooth }` gives smooth scrolling.

**script.js**
- *Theme toggle:* sets `data-theme` on the page and remembers your choice in `localStorage`.
- *Hamburger menu:* adds or removes the `open` class on the menu.
- *Typing effect:* `setTimeout` adds or removes one letter at a time.
- *Scroll reveal:* `IntersectionObserver` notices when a card enters the screen, then adds the `visible` class, which triggers the CSS animation.
- *Active nav link:* on scroll, finds which section you're in and gives its link the `active` class.
- *Resume:* checks whether `assets/resume.pdf` exists, then downloads or previews it, or shows the placeholder.
- *Contact form:* there is no server, so it builds a `mailto:` link that opens your email app with the message ready to send.

## Notes
- Icons come from Font Awesome and the font from Google Fonts (both CDN links). They need an internet connection.
- All content reflects a second-year student's current level. Update it as you learn and build more.
