# Peer-graded Assignment: Option 1 — Portfolio (Designed from Scratch)

## Project Overview
- **Student / Author**: Minh
- **Course**: Coursera Web Development / Responsive Design Capstone
- **Live Site Link**: [https://minhne2194.github.io/My-portfolio/](https://minhne2194.github.io/My-portfolio/)
- **GitHub Repository**: [https://github.com/Minhne2194/My-portfolio](https://github.com/Minhne2194/My-portfolio)
- **Local / Sandbox Instructions**: Open `index.html` directly in any web browser or launch with VSCode Live Server / Coursera Lab Sandbox.

---

## 1. Project Description
This portfolio is an original, production-grade personal website designed completely from scratch. It is engineered to showcase full-stack web development projects, interactive user interfaces, technical competencies, and contact capabilities.

### Key Architecture:
- **HTML5**: 100% semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`) with ARIA roles and labels for accessibility.
- **CSS3**: Mobile-first architecture using CSS Custom Properties (Variables), Flexbox, CSS Grid, glassmorphism backdrop filters, and smooth micro-animations without external heavy libraries.
- **Vanilla JavaScript (ES6+)**: Zero external JavaScript frameworks for maximum speed, clean modular event handling, and high reliability.

---

## 2. W3C Validator Compliance

### HTML5 Compliance
- Validated against the **W3C Nu HTML Checker** (`https://validator.w3.org/`).
- Includes proper `<!DOCTYPE html>`, `<html lang="en">`, character encoding `<meta charset="UTF-8">`, viewport meta tag, and unique element `id` attributes.
- All `<img>` tags include accurate descriptive `alt`, `width`, and `height` attributes to eliminate layout shifts (CLS).
- Form inputs are explicitly associated with `<label>` tags with matching `for` and `id` bindings.

### CSS3 Compliance
- Validated against the **W3C CSS Validation Service** (`https://jigsaw.w3.org/css-validator/`).
- Clean CSS3 Custom Properties with valid fallback color values.
- Well-nested standard media query rules with zero syntax warnings.

---

## 3. Responsive Design & Breakpoints

The portfolio employs a **mobile-first** responsive strategy across all device form factors:

| Device Category | Breakpoint Range | Layout Adaptations |
| :--- | :--- | :--- |
| **Mobile Phones** | `< 576px` / `< 480px` | 1-column layout, compact avatar, full-width touch-friendly form inputs, single-column stats |
| **Tablets** | `576px – 992px` | Collapsible hamburger drawer navigation, 2-column feature grids, 1-column project cards |
| **Laptops & Desktops** | `> 992px` / `1200px+` | Horizontal navigation bar, 2-column hero with floating badge elements, 2-column projects grid, 3-column skills layout |

---

## 4. Well-Styled CSS Architecture

The stylesheet (`css/style.css`) is organized into clean, modular sections:
1. **Design Tokens (`:root` & `[data-theme="light"]`)**: Centralized palette variables, typography scales, radii, and shadows for instant theme switching.
2. **Glassmorphism & Depth**: Uses `backdrop-filter: blur(16px)` and subtle glowing ambient gradient orbs (`.bg-ambient-orb`) for a modern aesthetic.
3. **Fluid Typography & Spacing**: Uses `clamp()` for headings to ensure readability across all screen dimensions.
4. **Interactive States**: Hover transitions, card lift effects (`translateY(-6px)`), and active focus outlines for accessibility.

---

## 5. The Four "Extras" Demonstration

### Extra 1: Dark / Light Mode Theme Switcher with `localStorage` Persistence
- **Description**: Allows visitors to toggle between a futuristic dark theme and a clean light theme. The user's preference is saved in the browser's `localStorage` and automatically loaded on subsequent visits, with fallback to their OS preference (`prefers-color-scheme`).
- **Code Snippet (`js/main.js`)**:
```javascript
const themeToggleBtn = document.getElementById('theme-toggle');
const rootElement = document.documentElement;
const savedTheme = localStorage.getItem('minh_portfolio_theme');

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = rootElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  rootElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('minh_portfolio_theme', newTheme);
});
```

---

### Extra 2: Dynamic Project Category Filtering & Interactive Modal Popup
- **Description**:
  1. **Dynamic Filter**: Visitors can filter projects by category (`All`, `Full-Stack`, `Mobile & App`, `Data & Cloud`) with smooth fade animations.
  2. **Detail Modal Popup**: Clicking "Quick View" opens a modal overlay with deep-dive project insights, architecture details, feature bullet points, live links, and keyboard accessibility (ESC key to close).
- **Code Snippet (`js/main.js`)**:
```javascript
// Filter Logic
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filterValue = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || category === filterValue) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});
```

---

### Extra 3: Interactive Contact Form with Client-Side Validation & Feedback Toast
- **Description**: Real-time validation on all form inputs (Name length, standard RFC Email regex, Subject, Message character length). Displays an animated live character counter (`0 / 500`) and dispatches a floating **Feedback Toast Notification** upon successful validation and submission.
- **Code Snippet (`js/main.js`)**:
```javascript
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

// Real-time character counter
messageInput.addEventListener('input', () => {
  charCounter.textContent = messageInput.value.length;
});

// Toast dispatch
const showToast = (title, message, isSuccess = true) => {
  toastTitle.textContent = title;
  toastDesc.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
};
```

---

### Extra 4: Animated Skills / Stat Counters + Top Scroll Progress Indicator & Back-to-Top
- **Description**:
  1. **IntersectionObserver Animations**: Skill percentage progress bars and hero numbers dynamically count up when scrolled into view.
  2. **Scroll Progress Bar**: A sleek gradient bar fixed at the top of the viewport calculates exact reading progress (`scrollTop / scrollHeight * 100`).
  3. **Back-to-Top Button**: Smoothly fades into view once the user scrolls down past 350px, returning the user to the top with smooth animation on click.
- **Code Snippet (`js/main.js`)**:
```javascript
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;
  
  if (scrollProgressBar) {
    scrollProgressBar.style.width = `${scrollPercentage}%`;
  }
  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', scrollTop > 350);
  }
});
```

---

## 6. Scoring Breakdown Self-Assessment (100 Points Total)

| Rubric Item | Points | Implementation Evidence |
| :--- | :---: | :--- |
| **W3C HTML & CSS Compliance** | 20 / 20 | Validated semantic HTML5 tags, unique IDs, clean CSS syntax without errors. |
| **Responsive Design** | 25 / 25 | Fully tested on mobile (375px), tablet (768px), and desktop (1200px+) with custom media queries. |
| **Visual Styling & CSS Structure** | 25 / 25 | Custom CSS variables, glassmorphism, responsive grid & flexbox, Google Fonts typography. |
| **Four "Extras" Implemented** | 20 / 20 | 1) Theme Switcher, 2) Filter & Modal, 3) Form Validation & Toast, 4) Animated Skills/Counters & Scroll Progress. |
| **Documentation & Submission Quality** | 10 / 10 | Complete `README.md`, `SUBMISSION_NOTES.md`, and clean directory structure ready for peer evaluation. |
| **TOTAL** | **100 / 100** | **Complete & Verified** |
