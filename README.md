# Big Planetarium 🪐

An immersive, educational web-based planetarium showcasing the Milky Way galaxy and our Solar System. Built with modern HTML, CSS, and JavaScript to provide an engaging learning experience about astronomy and space science.

**Location:** Bristol, UK  
**Type:** Educational Interactive Web Application  
**Audience:** Students, astronomy enthusiasts, and learners of all ages

---

## ✨ Features

### Interactive Visualizations
- **Animated Solar System Diagram** - Watch planets orbit the Sun at realistic relative speeds using pure CSS animations
- **3D Planet Cards** - Flip-to-reveal cards with detailed planet information and visual CSS-rendered planet spheres
- **Star Field Background** - Dynamic twinkling star field creating an immersive cosmic atmosphere
- **Smooth Scrolling** - Page transitions and scroll reveals for enhanced user experience

### Educational Content
- **Milky Way Overview** - In-depth information about our home galaxy
- **Planet Explorer** - Detailed data on all eight planets including diameter, distance from Sun, and moon counts
- **Interactive Quiz** - Test your knowledge with astronomy-themed multiple-choice questions
- **Fact Generator** - Random space facts for continuous learning
- **Glossary** - Searchable definitions of astronomical terms and concepts

### User Experience
- **Fully Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Accessible Navigation** - Skip links, ARIA labels, keyboard navigation support
- **Mobile-Friendly Hamburger Menu** - Collapsible navigation for smaller screens
- **Comparison Tool** - Side-by-side planet comparisons with interactive metric visualizations

---

## 📁 File Structure

```
Big Planetarium/
├── index.html          # Milky Way main page (entry point)
├── planets.html        # Detailed planets page with 3D cards
├── explore.html        # Interactive tools: quiz, facts, glossary
├── style.css           # Global styles, animations, responsive design
├── script.js           # Interactive functionality and DOM manipulation
└── README.md          # This file
```

---

## 🎨 Pages & Sections

### **index.html** - Milky Way Overview
- Hero section with welcoming introduction
- Galaxy briefing cards explaining formation, size, and structure
- Video preview with YouTube integration
- **Orbit Dance** - Animated solar system diagram with planets in orbit

### **planets.html** - The Solar System
- Grid of 3D flip cards for each planet
- Planet comparison tool with metric visualizations
- Detailed planet information (diameter, distance, moons, composition)
- Educational descriptions and facts

### **explore.html** - Interactive Learning Tools
- **Quiz Module** - 5 astronomy questions with instant feedback
- **Fact Generator** - Random space facts with generation button
- **Glossary** - Searchable accordion of astronomy terms

---

## 🚀 Getting Started

### Quick Start
1. **Clone or download** the repository files
2. **Open `index.html`** in a modern web browser
3. **No build process required** - works directly from files or any static hosting

---

## 🛠 Technical Details

### Dependencies
- **No external frameworks required** - Pure HTML, CSS, JavaScript
- **Google Fonts** - Orbitron and Inter typefaces
- **YouTube API** - Video embedding (optional, gracefully degrades)

### CSS Features
- **CSS Grid & Flexbox** - Modern responsive layouts
- **CSS Variables** - Theme system with 70+ color tokens
- **CSS Animations** - Keyframe animations for orbital mechanics and effects
- **CSS Gradients** - Complex radial and linear gradients for planet visuals
- **3D Transforms** - `perspective`, `transform-style: preserve-3d` for flip cards

### JavaScript Features
- **DOM Manipulation** - Interactive elements and animations
- **Event Handling** - Button clicks, form submissions, keyboard navigation
- **Data Management** - Planet data and quiz questions stored in objects
- **Accessibility** - ARIA attributes and semantic HTML

### Color System
- **Dark space theme** with navy and black backgrounds
- **Accent colors**: Blue (#00c8ff), Purple (#7b2fff), Warning gold
- **Planet-specific colors** - Realistic color gradients for each celestial body

---

## 📚 Page Data & Objects

### Planet Data (`script.js`)
```javascript
planetData = {
  Mercury: { diameter: 4879, distance: 57.9, moons: 0 },
  Venus: { diameter: 12104, distance: 108.2, moons: 0 },
  Earth: { diameter: 12742, distance: 149.6, moons: 1 },
  Mars: { diameter: 6779, distance: 227.9, moons: 2 },
  Jupiter: { diameter: 139820, distance: 778.5, moons: 95 },
  Saturn: { diameter: 116460, distance: 1434, moons: 274 },
  Uranus: { diameter: 50724, distance: 2871, moons: 28 },
  Neptune: { diameter: 49244, distance: 4495.1, moons: 16 }
}
```

### Quiz Questions
5 astronomy questions covering:
- Galaxy types and structure
- Planetary characteristics
- Astronomical measurements
- Orbital mechanics
- Solar System composition

### Space Facts
11 random space facts on topics including:
- Milky Way composition
- Planetary rotation and orbits
- Planetary moons and rings
- Solar composition and physics
- Black holes and space phenomena

---

## ♿ Accessibility

- **WCAG 2.1 Level AA** compliance target
- **Semantic HTML** - Proper heading hierarchy, article/section tags
- **ARIA Labels** - Descriptions for interactive elements and images
- **Skip Link** - Jump to main content
- **Keyboard Navigation** - All interactive elements accessible via Tab key
- **Color Contrast** - 4.5:1+ contrast ratio for text
- **Focus Indicators** - Clear yellow outline on focused elements
- **Mobile Touch Targets** - 44px minimum height for buttons

---

## 🎓 Educational Value

This site is designed to teach:
- **Astronomy Fundamentals** - Galaxy structure, stellar systems, planetary science
- **Scale & Distance** - Understanding vast cosmic measurements
- **Orbital Mechanics** - Relative planetary speeds and positions
- **Solar System Knowledge** - Detailed planet characteristics and composition
- **Space Exploration** - Historical and contemporary space science concepts

Perfect for:
- 📖 School projects and assignments
- 👨‍🏫 Classroom supplementary material
- 🌌 Self-directed astronomy learning
- 👨‍👩‍👧‍👦 Family learning activities

---

## 📱 Responsive Design

- **Desktop** (1180px+) - Full grid layouts, side-by-side comparisons
- **Tablet** (761px - 980px) - 2-column grids, optimized spacing
- **Mobile** (≤760px) - Single column, hamburger navigation, touch-friendly

---

## 🎯 Animation Details

### Orbital Animations
- **Mercury** - 5 second orbit
- **Venus** - 8 second orbit
- **Earth** - 12 second orbit
- **Mars** - 17 second orbit
- **Jupiter** - 25 second orbit

Speeds reflect relative orbital periods scaled for visual interest.

### Effects
- **Fade-in transitions** - Elements reveal on page load
- **Twinkling stars** - Background star field animation (7-11 second cycle)
- **Hover effects** - Cards scale and transform on interaction
- **Smooth scrolling** - CSS `scroll-behavior: smooth`

---


## 📝 License

This educational project is provided as-is for learning and educational purposes.

---

## 🤝 Contributing

Contributions welcome! Ideas for enhancement:
- Additional planets or moons visualization
- More interactive tools and simulations
- Enhanced 3D graphics or WebGL rendering
- Additional quiz questions and topics
- Translation support for multiple languages
- Dark mode toggle
- Accessibility improvements

---

## 📖 Resources & References

### Astronomical Data Sources
- NASA Solar System Exploration
- Space Telescope Science Institute
- International Astronomical Union

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Layout, animation, and styling
- **Vanilla JavaScript** - Interactivity without frameworks
- **Google Fonts** - Typography

### Design Inspiration
- Modern space visualization tools
- Educational planetarium standards
- Contemporary web design patterns

---

## 📞 Contact & Support

**Big Planetarium**  
Bristol, UK  
🪐 Educational Astronomy Platform

For questions or feedback about this project, feel free to reach out or submit issues.

---

**Last Updated:** May 2, 2026  
**Version:** 1.0  
**Status:** Active & Maintained

Enjoy exploring the cosmos! 🌌✨
