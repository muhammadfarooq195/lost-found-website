# 🔍 CityWide Lost & Found

**A Smart City-Wide Lost & Found System — Connecting Communities Through Technology.**

A modern, responsive web landing page designed to bridge the gap between item owners and verified finders. Built for smart cities, institutions, and local communities, the platform emphasizes speed, trust, geolocation reporting, and social responsibility. *(Currently in the frontend landing page phase, with full backend functionality planned for future updates.)*

---

## ✨ Key Features & Sections

* **Interactive Hero Carousel:** Multi-slide full-viewport hero section powered by **Flickity**, featuring custom zoom animations and dynamic pagination indicators.
* **Responsive Navigation Header:** Fixed navigation bar with smooth mobile menu toggling, keyboard `Escape` key support, and outside-click dismissal.
* **About System Showcase:** Split-column overview paired with an interactive **Flickity** image gallery.
* **Animated Progress Counters:** Scroll-triggered statistics (**Total Cases**, **Covered Cases**, **Pending Cases**) driven by the **IntersectionObserver API**.
* **City-Wide System Services:** Radial two-column feature layout highlighting *Lost Item Reporting*, *Found Item Submission*, *Location Tracking*, *Real-Time Notifications*, *Secure & Verified Reports*, *Cloud Storage*, *Mobile-Friendly Access*, and *Community Support*.
* **Testimonials Autoplay Slider:** **Flickity**-powered testimonial carousel with custom navigation arrows, pagination dots, and automatic 5-second slide rotation.
* **Mobile App Preview & Community Reviews:** Dedicated showcase for the upcoming mobile application alongside an interactive community feedback form.
* **Smooth Accordion FAQ:** Native HTML `<details>`/`<summary>` FAQ section enhanced with smooth CSS grid-row transitions.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure and accessible ARIA attributes.
* **CSS3:** Custom properties (CSS variables), Flexbox, CSS Grid, and responsive media queries (`600px`, `768px`, `1024px`).
* **Vanilla JavaScript (ES6+):** DOM manipulation, `IntersectionObserver` counters, and responsive navigation logic.
* **Flickity:** Touch-enabled responsive carousels for Hero, About, and Testimonials sections.
* **AOS (Animate On Scroll):** Scroll-triggered entrance animations with custom desktop positioning logic.

---

## 📂 Project Structure

```text
lost-found-website/
├── images/
│   ├── about/            # System preview gallery images
│   ├── faq/              # FAQ section illustration
│   ├── features/         # Center radial feature graphic
│   ├── hero/             # Hero carousel background slides
│   ├── logo/             # Website brand logo
│   ├── mobile-app/       # Mobile application preview mockup
│   ├── reviews/          # Community review section image
│   └── testimonials/     # Client avatar images
├── index.html            # Main landing page markup
├── style.css             # Custom stylesheet and responsive rules
├── script.js             # Animations, sliders, counters, and menu logic
└── README.md             # Project documentation
```

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Open the project:**
   Navigate into the project folder and open `index.html` in any modern web browser (or run via VS Code **Live Server**).

---

## 🌐 Live Demo

👉 **[CityWide Lost & Found Live](https://muhammadfarooq195.github.io/lost-found-website/)

---

## 🚧 Roadmap

- [x] Responsive landing page UI & layout
- [x] Flickity sliders & AOS scroll animations
- [x] Animated progress counters & accessible mobile menu
- [ ] User authentication (Login / Sign Up modals & backend)
- [ ] Functional Report Lost & Submit Found item forms
- [ ] Dynamic database integration for live case counters and community reviews
