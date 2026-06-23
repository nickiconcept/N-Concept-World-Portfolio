# N Concept World Portfolio

Welcome to the official standard MVP portfolio website for **N Concept World**. 

This portfolio showcases expertise in **Web Application Engineering** and **Creative Graphic Design**. It is built from scratch using pure vanilla technologies (HTML5, CSS3, and JavaScript), making it highly lightweight, extremely fast, and perfect for direct hosting via GitHub Pages.

---

## 🎨 Design & Aesthetic System
- **Theme:** Ultra-modern futuristic dark aesthetic (`#08090f` base).
- **Accents:** Neon glows utilizing custom CSS properties for Cyan (`#00f0ff`), Indigo (`#6366f1`), and Magenta (`#ff007f`).
- **Typography:** Google Fonts Outfit (headings), Space Grotesk (code/tech badges), and Inter (body copy).
- **Aesthetic Accents:** Floating 3D-like glass sphere, rotating orbits, and smooth hover micro-animations.

---

## ⚡ Core Features
1. **Interactive Showcase Filters:** Seamless transitions between "Web Applications" and "Graphic Design" project tabs.
2. **Dynamic Greeting Engine:** Local-time calculated greetings (e.g. *"Good morning," "Good afternoon," "Good evening"*) depending on the visitor's clock.
3. **Studio Time Zone Tracking:** Displays the current time in N Concept World's timezone (GMT+1) in the footer.
4. **Interactive Contact Form:** Premium client-side validation and animated glassmorphic inputs.
5. **Toast Notifications:** A custom JavaScript toast alert engine for success, error, and informational feedback.
6. **Back to Top FAB:** Smooth scroll-to-top button activated after scrolling down the page.

---

## 🔐 Local-First Admin Panel (CRUD Module)
To support dynamic content management without requiring a backend server or database, a client-side admin portal is built directly into the site.

### How to Access the Admin Portal:
1. Scroll down to the website footer.
2. Click the **Admin Portal** link (accompanied by a key icon).
3. Enter the administrator password: `admin123`
4. Click **Verify Password** to access the console.

### Admin Capabilities:
- **Add New Projects:** Provide a title, category, links (demo & repository), choose a FontAwesome icon, configure custom gradient colors, and write details.
- **Edit Existing Projects:** Modify any project detail inline.
- **Delete Projects:** Instantly remove projects from view.
- **Local Persistence:** All updates are automatically saved directly to the browser's `localStorage` and will persist across page refreshes.
- **JSON Exporter (Source Syncing):**
  - Because `localStorage` is local to the visitor's browser, you can make your changes permanent in the Git repository by clicking **Generate Export Array** in the admin panel.
  - Copy the generated Javascript array.
  - Paste it into `app.js` under the `DEFAULT_PROJECTS` constant definition.
  - Commit and push to GitHub!

---

## 📁 Repository Structure
```text
N-Concept-World-Portfolio/
├── index.html   # Main HTML5 Document (Markup, Overlays, and Admin Modals)
├── style.css    # Responsive CSS Styling (Design tokens, Grid, Glassmorphic rules)
├── app.js       # Application & Admin Panel Logic (CRUD, Local Storage, Interactions)
└── README.md    # Documentation and usage guide (this file)
```

---

## 🚀 Quick Start & Development

To view the website locally:
1. Clone the repository or download the files.
2. Double-click `index.html` to open it directly in any modern browser, or use a local dev server (e.g., Live Server in VS Code, or python server: `python -m http.server`).

To host the site for free using **GitHub Pages**:
1. Push this folder to your GitHub repository: `https://github.com/nickiconcept/N-Concept-World-Portfolio`
2. Go to your repository settings page.
3. Scroll down to **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Set the branch to `main` and directory to `/ (root)`.
6. Click **Save**. Your site will be live at `https://<your-username>.github.io/N-Concept-World-Portfolio/` in a few minutes!
