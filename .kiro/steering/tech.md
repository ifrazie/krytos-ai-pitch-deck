# Technology Stack

## Frontend
- **HTML5**: Semantic markup for presentation slides with 9 total slides
- **CSS3**: Custom CSS with CSS variables for theming, responsive design, and animations
- **Vanilla JavaScript**: ES6+ classes and modern JavaScript features for interactive presentation functionality

## Architecture
- **Single Page Application**: Client-side presentation deck with slide navigation
- **Component-based JavaScript**: Modular classes for presentation logic, transitions, and utilities
- **Responsive Design**: Mobile-first approach with touch gesture support

## Key Features
- Keyboard navigation (arrow keys, Home/End, F11 for fullscreen)
- Touch/swipe support for mobile devices
- Fullscreen presentation mode with auto-hide cursor
- Progress tracking and slide indicators (dots)
- Smooth transitions and animations with staggered content loading
- Auto-hide cursor in presentation mode after 3 seconds of inactivity

## JavaScript Classes
- `PitchDeckPresentation`: Main presentation controller
- `SlideTransitionManager`: Handles slide transition effects
- `PresentationUtils`: Utility functions for touch support and fullscreen

## Development Approach
- No build system or bundlers - direct file serving
- Modern CSS features (CSS Grid, Flexbox, CSS variables)
- Progressive enhancement for accessibility
- Cross-browser compatibility
- Dark/light mode support with CSS custom properties

## Common Commands
Since this is a static presentation, no build commands are required:
- Open `index.html` in a web browser to view the presentation
- Use a local server for development: `python -m http.server 8000` or similar
- For deployment, serve static files from any web server

## File Structure
- `index.html` - Main presentation markup with 9 slides
- `style.css` - Comprehensive styling with design system and responsive design
- `app.js` - Presentation logic and interactivity with multiple classes
- `backup.html` - Backup version of presentation
- `pitch.md` - Written pitch script with delivery notes and timing