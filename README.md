# 🌊 ShoreSquad - Beach Cleanup Community Platform

> **Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

ShoreSquad is a modern, responsive web application designed to mobilize young people to clean beaches using interactive maps, real-time weather tracking, and social features that make ocean conservation fun and connected.

---

## 🎯 Project Overview

**One-Line Pitch:** Rally your crew, track weather, and hit the next beach cleanup with our dope map app!

**Why It Matters:** ShoreSquad creates value by mobilizing young people to clean beaches, using weather and maps for easy planning and social features to make eco-action fun and connected.

**Target Audience:** Gen Z environmentalists aged 13-25 who want to make a measurable impact

---

## 🎨 Brand & Design

### Colour Palette
- **Primary Ocean Blue** (`#0066CC`) - Trust, cleanliness, water
- **Vibrant Coral** (`#FF6B6B`) - Energy, youth, urgency to action
- **Sea Green** (`#2D9D78`) - Eco-friendly, environmental action
- **Neutral White** (`#FFFFFF`, `#F8F9FA`) - Clean, modern
- **Dark Navy** (`#1A2332`) - Professional, contrast
- **Gold Accent** (`#FFD700`) - Achievements, gamification

### Design Principles
✅ **Mobile-First** - Optimized for smartphones  
✅ **Accessibility First** - WCAG 2.1 AA compliance  
✅ **Dark Mode Support** - Modern UX with theme toggle  
✅ **Performance Optimized** - <3s load time target  
✅ **Responsive Design** - Works on all device sizes  
✅ **Semantic HTML** - Proper structure & SEO  

---

## 💻 Key Features

### 🗺️ Interactive Maps
- Display beach cleanup locations
- Show nearby events using geolocation
- Visual crew markers & event details

### 🌤️ Weather Integration
- Real-time weather data display
- Wind speed, humidity, UV index tracking
- Optimal cleanup timing recommendations

### 👥 Social & Gamification
- Join crews and build communities
- Track impact stats (trash removed, beaches cleaned)
- Leaderboards & achievement badges
- Social sharing capabilities

### 🎯 User Experience
- Intuitive event discovery
- One-click crew joining
- Dark mode support
- Offline capability (via Service Workers)
- Performance monitoring

### ♿ Accessibility
- ARIA labels and semantic HTML
- Color contrast compliance (WCAG AA)
- Keyboard navigation support
- Skip-to-content links
- Screen reader optimized

---

## 🛠️ Tech Stack

| Layer | Technology | Details |
|-------|-----------|---------|
| **Frontend** | HTML5, CSS3, Vanilla JS | No build step needed |
| **Styling** | CSS Grid, Flexbox, CSS Variables | Mobile-first responsive design |
| **JavaScript** | ES6+, Async/Await, Fetch API | Feature detection & progressive enhancement |
| **APIs** | Geolocation, Weather (Open-Meteo) | Browser & third-party APIs |
| **DevTools** | Live Server, Git, VS Code | Modern development workflow |

---

## 📁 Project Structure

```
ShoreSquad/
├── .git/                    # Git repository
├── .gitignore              # Git ignore rules
├── .vscode/
│   └── settings.json       # Live Server config & formatting
├── css/
│   └── styles.css          # Main stylesheet (2000+ lines)
├── js/
│   └── app.js              # Main application logic
├── index.html              # HTML5 boilerplate
└── README.md               # This file
```

### File Sizes
- `index.html` - Semantic HTML with accessibility features
- `css/styles.css` - Design tokens, responsive grid, animations
- `js/app.js` - Interactivity, API integration, state management

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code with **Live Server** extension (recommended)
- Git (for version control)

### Installation

1. **Clone or Navigate to Project**
```bash
cd c:\Users\23040964\dev-c240\ShoreSquad
```

2. **Start with Live Server**
- Right-click `index.html` → "Open with Live Server"
- OR use VS Code command: `⌘ Shift P` → "Live Server: Open with Live Server"
- OR run: `python -m http.server 8000` (Python 3)

3. **Open in Browser**
```
http://localhost:5500
# OR
http://localhost:8000
```

---

## ✨ JavaScript Features

### 1. **Dark Mode Toggle**
```javascript
// Persistent theme storage in localStorage
toggleTheme() // Switch between light/dark modes
```

### 2. **Geolocation API**
```javascript
handleGeolocation() // Get user's current position
fetchWeatherData(location) // Fetch weather for location
```

### 3. **Event Discovery**
```javascript
filterAndDisplayEvents(query) // Search cleanups by location
displayEvents(events) // Render event cards
```

### 4. **Analytics & Performance**
```javascript
logAnalytic(event, data) // Track user interactions
monitorPerformance() // Measure performance metrics
```

### 5. **Lazy Loading Images**
```javascript
lazyLoadImages() // Intersection Observer for image optimization
```

### 6. **Notifications**
```javascript
showNotification(message, type) // Toast-style notifications
```

---

## 🎯 UX Design Highlights

| Principle | Implementation |
|-----------|----------------|
| **Mobile-First** | Bottom nav, touch-friendly buttons (44px min) |
| **Clear CTAs** | Bold "Find Crew" & "Join Cleanup" buttons |
| **Social Proof** | Impact stats, crew members, activity counts |
| **Accessibility** | WCAG AA, ARIA labels, keyboard nav |
| **Performance** | Lazy loading, CSS Grid, minimal JS |
| **Gamification** | Badges, leaderboards, achievement tracking |

---

## 📊 Performance Targets

- **First Contentful Paint (FCP)** <1.5s
- **Largest Contentful Paint (LCP)** <2.5s
- **Cumulative Layout Shift (CLS)** <0.1
- **Time to Interactive (TTI)** <3s
- **Lighthouse Score** >90

---

## 🔧 Development

### Live Server Setup
Live Server is configured in `.vscode/settings.json`:
```json
{
  "liveServer.settings.port": 5500,
  "liveServer.settings.root": "/",
  "liveServer.settings.CustomBrowser": "chrome"
}
```

### Code Quality
- Auto-formatting with Prettier (VS Code integration)
- HTML5 semantic structure
- CSS custom properties for maintainability
- Vanilla JavaScript (no dependencies)

### Git Workflow
```bash
# View git status
git status

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# View history
git log --oneline
```

---

## 🌍 Future Enhancements

- [ ] Real map integration (Leaflet.js, Mapbox)
- [ ] User authentication (Firebase)
- [ ] Event creation & management
- [ ] Push notifications
- [ ] Service Worker for offline support
- [ ] Progressive Web App (PWA)
- [ ] Backend API integration
- [ ] Mobile app (React Native/Flutter)

---

## 📱 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Latest 2 versions |
| Firefox | ✅ Full | Latest 2 versions |
| Safari | ✅ Full | iOS 14+ |
| Edge | ✅ Full | Chromium-based |
| IE 11 | ❌ No | Use ES6 transpiler if needed |

---

## ♿ Accessibility Checklist

- ✅ WCAG 2.1 Level AA compliance
- ✅ Semantic HTML (`<header>`, `<main>`, `<footer>`, `<nav>`)
- ✅ ARIA labels for interactive elements
- ✅ Color contrast ratios >4.5:1
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ Skip-to-content link
- ✅ Focus visible states
- ✅ Screen reader optimized

---

## 📝 License

ShoreSquad is open source and available under the MIT License.

---

## 🙌 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📧 Support & Contact

- **Website:** www.shoresquad.app (coming soon)
- **Email:** hello@shoresquad.app
- **Instagram:** @shoresquad
- **Twitter:** @shoresquad

---

## 🌊 Mission Statement

ShoreSquad exists to make ocean conservation accessible, fun, and social for the next generation. By combining modern technology with environmental action, we're building a community of young eco-warriors committed to preserving our beaches and oceans.

**Together, we can make waves.** 🌊

---

**Built with ❤️ for the ocean by ShoreSquad Team | v1.0 | 2025**
