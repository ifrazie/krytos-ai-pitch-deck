# KrytosAI Pitch Deck

A professional, interactive presentation deck for KrytosAI - an AI-powered cybersecurity platform addressing the global shortage of cybersecurity professionals.

## 🚀 Overview

This project is a fully interactive, web-based pitch deck built with vanilla HTML, CSS, and JavaScript. The presentation showcases KrytosAI's solution to the cybersecurity workforce shortage through AI-powered threat detection and 24/7 monitoring capabilities.

### Key Features

- **Interactive Navigation**: Keyboard controls (arrow keys, Home/End), touch gestures, and navigation buttons
- **Fullscreen Presentation Mode**: F11 key or dedicated button with auto-hide cursor
- **Progress Tracking**: Visual progress bar and slide indicators
- **Responsive Design**: Mobile-first approach with touch/swipe support
- **Smooth Animations**: Staggered content loading and slide transitions
- **Dark/Light Mode Support**: Automatic theme detection with manual override capability

## 📋 Presentation Content

The deck contains **9 slides** covering:

1. **Title Slide** - KrytosAI branding and introduction
2. **Problem** - Global cybersecurity workforce shortage (4.8M professionals)
3. **Solution** - AI-powered security benefits and capabilities
4. **Market Analysis** - TAM ($25.4B), SAM ($15B), SOM ($150-300M)
5. **Competitive Analysis** - Competitor weaknesses vs. our advantages
6. **Team** - Leadership profiles and experience
7. **Financial Overview** - 5-year projections and key assumptions
8. **Target Markets** - Finance sector focus and go-to-market strategy
9. **Closing** - Final branding slide

## 🛠 Technology Stack

### Frontend
- **HTML5**: Semantic markup with 9 structured slides
- **CSS3**: Custom design system with CSS variables, responsive grid layouts
- **Vanilla JavaScript**: ES6+ classes for presentation logic and interactivity

### Architecture
- **Single Page Application**: Client-side presentation with no build system required
- **Component-based JavaScript**: Modular classes for clean separation of concerns
- **Progressive Enhancement**: Accessible base experience with enhanced interactions

### JavaScript Classes
- `PitchDeckPresentation`: Main presentation controller and navigation
- `SlideTransitionManager`: Handles slide transition effects and animations
- `PresentationUtils`: Touch support, fullscreen functionality, and utilities

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server for development

### Running the Presentation

#### Option 1: Direct File Access
```bash
# Simply open the file in your browser
open index.html
# or double-click index.html in your file explorer
```

#### Option 2: Local Development Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have http-server installed)
npx http-server

# PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## 🎮 Controls & Navigation

### Keyboard Controls
- **Arrow Keys**: Navigate between slides (Left/Right or Up/Down)
- **Home**: Jump to first slide
- **End**: Jump to last slide
- **F11**: Toggle fullscreen mode

### Touch Controls (Mobile)
- **Swipe Left**: Next slide
- **Swipe Right**: Previous slide

### Mouse Controls
- **Navigation Buttons**: Previous/Next buttons at bottom
- **Slide Indicators**: Click dots to jump to specific slides
- **Fullscreen Button**: Top-right corner button

## 📁 Project Structure

```
krytos-ai-pitch-deck/
├── .kiro/                  # Kiro IDE configuration
│   ├── hooks/              # Automated workflow hooks
│   └── steering/           # AI assistant guidance files
├── index.html             # Main presentation (9 slides)
├── app.js                 # Presentation logic and interactivity
├── style.css              # Complete design system with CSS variables
├── backup.html            # Backup version of presentation
├── main.py                # Minimal Python script (placeholder)
├── pitch.md               # Written pitch script (~3 min delivery)
└── README.md              # This documentation
```

### Core Files

- **`index.html`**: Contains all slide content and structure
- **`app.js`**: Modular JavaScript with presentation functionality
- **`style.css`**: Comprehensive design system with dark/light mode support
- **`pitch.md`**: Written pitch script with timing notes (420 words, ~3 minutes)

## 🎨 Design System

### CSS Custom Properties
The project uses a comprehensive design system with CSS variables for:
- **Colors**: Primary, secondary, text, background, and status colors
- **Typography**: Font families, sizes, weights, and line heights
- **Spacing**: Consistent spacing scale from 1px to 32px
- **Border Radius**: Standardized corner radius values
- **Shadows**: Layered shadow system for depth
- **Animation**: Duration and easing functions

### Responsive Breakpoints
- **Mobile**: < 480px (single column layouts)
- **Tablet**: 480px - 768px (adapted grid layouts)
- **Desktop**: > 768px (full grid layouts)

### Theme Support
- **Automatic**: Respects system preference (`prefers-color-scheme`)
- **Manual**: Data attributes for explicit theme control
- **Colors**: Optimized contrast ratios for accessibility

## 🔧 Customization

### Modifying Content
1. **Slide Content**: Edit HTML directly in `index.html`
2. **Styling**: Modify CSS variables in `style.css` for consistent theming
3. **Functionality**: Extend JavaScript classes in `app.js`

### Adding Slides
1. Add new slide HTML structure in `index.html`
2. Update `totalSlides` property in `PitchDeckPresentation` class
3. Add corresponding styles if needed

### Changing Themes
```css
:root {
  --color-primary: #your-color;
  --color-background: #your-background;
  /* Modify other CSS variables as needed */
}
```

## 📱 Mobile Optimization

- **Touch Gestures**: Swipe navigation with threshold detection
- **Responsive Typography**: Scales appropriately across devices
- **Optimized Layouts**: Grid systems collapse to single columns
- **Performance**: Minimal JavaScript and optimized animations

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard control support
- **Focus Management**: Visible focus indicators and logical tab order
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Color Contrast**: WCAG compliant color combinations
- **Screen Reader Support**: Descriptive text and proper markup

## 🚀 Deployment

### Static Hosting
Deploy to any static hosting service:
- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Enable in repository settings
- **AWS S3**: Upload files to S3 bucket with static hosting

### CDN Integration
For production use, consider:
- Optimizing images and assets
- Enabling gzip compression
- Setting appropriate cache headers
- Using a CDN for global distribution

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary to KrytosAI. All rights reserved.

## 📞 Contact

For questions about this presentation or KrytosAI:
- **Company**: KrytosAI
- **Focus**: AI-Powered Cybersecurity Solutions
- **Market**: Enterprise cybersecurity with focus on finance sector

---

*Built with ❤️ for the future of cybersecurity*