# KrytosAI Pitch Deck

A professional, interactive presentation deck for KrytosAI - an AI-powered cybersecurity platform addressing the global shortage of cybersecurity professionals.

## 🚀 Overview

This project is a fully interactive, web-based pitch deck built with vanilla HTML, CSS, and JavaScript. The presentation showcases KrytosAI's solution to the cybersecurity workforce shortage through AI-powered threat detection and 24/7 monitoring capabilities.

**Latest Updates**: Enhanced title slide with professional background imagery and improved visual presentation. Added background image (`slide3-bkgrd.jpg`) with dark overlay for optimal text readability and professional appearance.

**Status**: ✅ **Production Ready** - All core features implemented with professional logo branding, enhanced visual design with background imagery, updated workforce statistics, and polished presentation layout. Media integration complete and ready for presentation use.

### 🆕 Recent Changes
- **Enhanced Title Slide Visual Design**: Added professional background imagery with dark overlay for improved presentation impact:
  - Background image: `media/slide3-bkgrd.jpg` with full cover positioning
  - Dark overlay (40% opacity) for optimal text contrast and readability
  - Maintained logo integration with proper z-index layering
  - Professional visual hierarchy with enhanced branding presentation
- **Updated Workforce Statistics**: Revised cybersecurity workforce data to reflect current industry landscape:
  - Total demand increased from 5.5M to 10.3M professionals worldwide
  - Current workforce updated to 5.5M professionals (53.4% of total demand)
  - Additional needed workforce remains at 4.8M professionals (46.6% of total demand)
- **Enhanced Data Accuracy**: Improved statistical representation showing current workforce as majority portion rather than small minority
- **Professional Messaging**: Updated segment labels from "Available/Missing" to "Current/Additional Needed" for clearer business communication
- **Maintained Visual Architecture**: Preserved segment-based chart layout with proportional sizing and gradient styling
- **Consistent Animation System**: Retained staggered animations with enhanced timing (0.8s for current workforce, 1.2s for shortage) and smooth scaling effects
- **Professional Color Coding**: Maintained teal (#4fd1c7) for current workforce and red (#ff5459) for additional needed segments

### Key Features

- **Interactive Navigation**: Keyboard controls (arrow keys, Home/End), touch gestures, and navigation buttons
- **Fullscreen Presentation Mode**: F11 key or dedicated button with auto-hide cursor
- **Progress Tracking**: Visual progress bar and slide indicators
- **Responsive Design**: Mobile-first approach with touch/swipe support
- **Smooth Animations**: Staggered content loading and slide transitions
- **Dark/Light Mode Support**: Automatic theme detection with manual override capability
- **Media Support**: Video demos and image galleries for enhanced solution presentation

### Enhanced Interactive Features

#### CSP-Safe Enhancements (csp-safe-enhancements.js)
- **Security-First Architecture**: All enhancements built without external CDN dependencies for Content Security Policy compliance
- **Data Visualizations**: Professional chart components for statistical presentation
  - **Workforce Gap Chart**: Bar chart visualization showing cybersecurity professional shortage with labeled segments
  - **Role Fulfillment Donut Chart**: Circular progress chart with 72% filled vs 28% unfilled breakdown and color-coded legend
  - **Chart Legends**: Professional legends with color indicators for clear data interpretation
- **Animated Counters**: Smooth number animations with intersection observer for performance - triggers when slides enter viewport
  - Workforce shortage: 4.8 million professionals (2-second animation)
  - Market fill rate: 72% of roles filled (1.5-second animation)
  - TAM value: $25.4 billion (2.5-second animation with cubic easing)
  - SAM value: $15 billion (2-second animation)
  - SOM value: $150 million (1.8-second animation)
- **Interactive Particle System**: Canvas-based particle effects using vanilla JavaScript with physics simulation and collision detection
- **Enhanced Card Interactions**: Hover effects with 3D transforms, modal dialogs with backdrop blur, and click-to-expand functionality
- **Progressive Disclosure**: Smart "Read More" functionality with slide-specific targeting (excludes Solution slide for optimal presentation flow)
- **3D Visual Effects**: CSS transform-based 3D hover effects, mouse parallax tracking, and smooth transitions
- **Mouse Parallax**: Background elements respond to mouse movement with physics-based motion
- **Entrance Animations**: Staggered slide content animations with 3D transforms and optimized timing
- **Self-Contained Architecture**: Pure CSS and vanilla JavaScript animations without external libraries
- **Performance Optimized**: RequestAnimationFrame-based animations with intersection observer for efficient resource usage

## 📋 Presentation Content

The deck contains **9 comprehensive slides** covering the complete business case:

1. **Title Slide** - KrytosAI branding and introduction with animated company name
2. **Problem Statement** - Global cybersecurity workforce shortage with animated statistics:
   - Total demand: 10.3 million cybersecurity professionals worldwide
   - Current workforce: 5.5 million professionals (53.4% of demand)
   - Additional needed: 4.8 million professionals (46.6% of demand)
   - Only 72% of available cybersecurity roles filled
3. **Solution Overview** - AI-powered security benefits with media integration:
   - Enhanced threat detection capabilities
   - 24/7 monitoring and scalability
   - Automation of repetitive security tasks
   - Support for demo videos and solution imagery
4. **Market Analysis** - Comprehensive market sizing with animated counters:
   - TAM: $25.4 billion (broader AI in cybersecurity)
   - SAM: $15 billion (sectors ready for AI adoption)
   - SOM: $150-300 million (realistic capture for new entrant)
5. **Competitive Analysis** - Detailed competitor weakness analysis:
   - Human-reliant cybersecurity limitations
   - Limited platform coverage and signature-based security
   - Complex deployment and management challenges
   - KrytosAI's AI-powered advantages
6. **Team Presentation** - Leadership profiles and credentials:
   - Johnathan Rutherford (CEO)
   - Imamu Baraka Frazier (CTO, Founder)
   - Christopher Duncan (Developer)
   - Sachiko Frazier (CFO, Co-Founder)
   - Government, military, and industry experience
7. **Financial Projections** - 5-year financial timeline:
   - Year-by-year growth projections
   - Key assumptions and pricing model ($500/month starting point)
   - Revenue surpassing costs by Year 3, doubling by Year 5
8. **Target Markets & Strategy** - Go-to-market approach:
   - Primary focus on finance sector
   - Strategic approach leveraging industry conferences
   - Regulatory compliance considerations (GDPR, ISO/IEC 27001)
9. **Closing Slide** - Final branding with "The Future of Cybersecurity" tagline

## 🛠 Technology Stack

### Frontend
- **HTML5**: Semantic markup with 9 structured slides and data visualization components
- **CSS3**: Custom design system with CSS variables, responsive grid layouts, advanced animations, and chart styling
- **Vanilla JavaScript**: ES6+ classes for presentation logic and interactivity
- **CSP-Safe Architecture**: No external CDN dependencies, all functionality self-contained
- **Data Visualizations**: Custom HTML/CSS chart components for statistical presentation

### Architecture
- **Single Page Application**: Client-side presentation with no build system required
- **Component-based JavaScript**: Modular classes for clean separation of concerns
- **Progressive Enhancement**: Accessible base experience with enhanced interactions

### JavaScript Classes
- `PitchDeckPresentation`: Main presentation controller with 9-slide navigation, progress tracking, and keyboard/touch controls
- `SlideTransitionManager`: Handles slide transition effects, loading animations, and smooth scrolling behavior
- `PresentationUtils`: Touch/swipe support, fullscreen functionality, and utility methods for enhanced UX
- `CSPSafeEnhancements`: Security-compliant interactive features including:
  - Animated counters with intersection observer (5 different counter configurations)
  - Canvas-based particle system with 30 floating particles and physics simulation
  - Interactive card modals with backdrop blur and detailed information overlays
  - Progressive disclosure with smart slide targeting (excludes Solution slide)
  - 3D visual effects with mouse parallax and hover transforms
  - Enhanced slide entrance animations with staggered timing and 3D effects

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server for development (recommended for video playback)

### Running the Presentation

#### Option 1: Direct File Access (Simplest)
```bash
# Main presentation
open index.html
# or double-click index.html in your file explorer
```

**Note**: Some browsers may restrict video autoplay when opening files directly. Use a local server for full functionality.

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

### CSP-Safe Architecture

The presentation uses a Content Security Policy (CSP) compliant architecture with enhanced interactive features:

```html
<script src="csp-safe-enhancements.js"></script>
```

#### Enhanced Interactive Features

- **Animated Counters**: Real-time number animations triggered by scroll intersection with customizable targets and durations
  - Market statistics: TAM ($25.4B), shortage (4.8M), fill rate (72%)
  - Smooth easing functions and performance-optimized requestAnimationFrame
- **Particle System**: Canvas-based floating particles with physics simulation and collision detection
- **Interactive Cards**: Hover effects with modal dialogs and detailed information overlays
- **Progressive Disclosure**: Expandable content cards with "Read More" functionality (selectively applied - excluded from Solution slide for optimal presentation flow)
- **3D Effects**: CSS transform-based 3D hover effects and mouse parallax tracking
- **Visual Enhancements**: Floating security icons and smooth slide entrance animations with staggered timing

Key benefits of the CSP-safe approach:

1. **Security**: No external CDN dependencies reduce attack surface
2. **Reliability**: All functionality works offline without external resources
3. **Performance**: Lightweight, optimized code without third-party bloat
4. **Compliance**: Meets strict Content Security Policy requirements for enterprise environments
5. **Interactivity**: Rich user experience without compromising security

## 🎬 Media Integration

### Current Media Assets

The presentation includes media assets for branding and potential future enhancements:

**Available Media Assets:**
- `media/krytos-logo.png` - Professional company logo (displayed on title slide via CSS background)
- `media/slide3-bkgrd.jpg` - Professional background image for title slide with full cover positioning
- `media/slide2-bkgrd.jpg` - Additional background asset (available for future slide enhancements)
- `media/solution-demo.mp4` - Video demo asset (available for future integration)
- `media/solution-image-1.png` - Solution dashboard screenshot (available for future integration)

### Enhanced Title Slide Design

The title slide features a layered visual design with professional background imagery and logo integration:

#### Background Image Implementation
```css
.title-slide {
  background-image: url('media/slide3-bkgrd.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.title-slide::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 0;
}
```

#### Logo Integration
```css
.logo-background {
  background-image: url('media/krytos-logo.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  opacity: 0.1;
  z-index: 1;
}
```

### Solution Slide Design Philosophy

The Solution slide (slide 3) has been optimized for focused presentation impact:

- **Content-First Approach**: Emphasizes core value propositions without media distractions
- **Centered Benefits Grid**: Three featured benefit cards in a clean, professional layout
- **Enhanced Descriptions**: Comprehensive explanations of AI capabilities and advantages
- **Presentation Flow**: Streamlined design maintains audience attention on key messages

This design choice prioritizes clear communication of KrytosAI's value proposition while maintaining the option to integrate media assets in future iterations if needed.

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
- **Navigation Buttons**: Previous/Next buttons with disabled states and "Finish" text on final slide
- **Slide Indicators**: Clickable dots for direct slide navigation with visual progress indication
- **Fullscreen Button**: Top-right corner button with fullscreen toggle functionality
- **Interactive Cards**: Hover for 3D tilt effects, click for detailed modal dialogs with backdrop blur and close functionality
- **Progressive Disclosure**: Click "Read More" buttons on description cards (intelligently excludes Solution slide for optimal presentation flow)
- **Particle Interaction**: 30 floating particles respond to mouse movement with physics simulation and edge collision
- **3D Hover Effects**: Cards lift and tilt on mouse hover with parallax tracking and smooth CSS transitions
- **Animated Counters**: Numbers count up smoothly when slides enter viewport using intersection observer
- **Modal Interactions**: Click outside modals or press Escape key to close, with smooth fade animations

### Voice Controls (if supported)
- **Voice Button**: Microphone button in top-right corner
- **Commands**: "next", "previous"/"back", "fullscreen", "slide [number]"
- **Browser Support**: Chrome/Edge with Web Speech API

## 📊 Detailed Slide Breakdown

### Slide-by-Slide Content Overview

#### Slide 1: Title Slide
- **Enhanced Visual Design**: Professional background image (`media/slide3-bkgrd.jpg`) with dark overlay (40% opacity) for optimal text contrast
- **Professional Logo**: KrytosAI logo displayed via CSS background styling (`media/krytos-logo.png`) with proper z-index layering
- **Company Branding**: KrytosAI company name with animated entrance over background imagery
- **Subtitle**: "AI-Powered Cybersecurity Solutions"
- **Visual Hierarchy**: Layered design with background image, dark overlay, and foreground content for professional presentation impact
- **Features**: Smooth loading animation with staggered text appearance, enhanced visual branding, and improved readability

#### Slide 2: Problem Statement
- **Title**: "The Problem"
- **Key Statistics** (with animated counters and data visualizations):
  - Total demand: 10.3 million cybersecurity professionals worldwide
  - Current workforce: 5.5 million professionals (53.4% of total demand)
  - Additional needed: 4.8 million professionals (46.6% of total demand)
  - Only 72% of available cybersecurity roles filled
- **Data Visualizations**:
  - **Workforce Gap Chart**: Segment-based visualization with individual bars for current workforce (5.5M, 53.4%) and additional needed (4.8M, 46.6%) segments
  - **Animation Sequence**: Context text fades in (0.2s), current workforce segment fills (0.8s), additional needed segment fills (1.2s), with color-coded labels
  - **Visual Styling**: Professional teal and red gradients, proportional bar sizing reflecting updated workforce distribution, and enhanced segment labels
  - **Role Fulfillment Donut Chart**: Circular chart displaying 72% filled vs 28% unfilled roles with color-coded legend
- **Visual Design**: Enhanced stat cards with warning icons, updated workforce statistics messaging, animated counters, and fully implemented workforce visualization with professional segment-based architecture

#### Slide 3: Solution Overview
- **Title**: "Our Solution: AI-powered security"
- **Layout**: Centered benefits grid layout for focused presentation impact
- **Benefits Grid**: Three featured benefit cards in a clean, centered layout:
  - **Enhanced Threat Detection**: AI analyzes vast amounts of data faster than humans, identifying potential threats in real-time with unprecedented accuracy and speed
  - **24/7 Monitoring**: Continuous monitoring without breaks, ensuring threats are detected and addressed at any time, providing round-the-clock security coverage
  - **AI Automation**: Handles repetitive tasks like monitoring network traffic, analyzing logs, and identifying known threats, freeing up human analysts for strategic work
- **Design Focus**: Streamlined presentation emphasizing core value propositions without media distractions
- **Typography**: Enhanced readability with detailed benefit descriptions for comprehensive understanding

#### Slide 4: Market Analysis
- **Title**: "AI Security Solutions Market"
- **Market Sizing** (with animated counters):
  - **TAM**: $25.4 billion (broader AI in cybersecurity applications)
  - **SAM**: $15 billion (sectors ready for AI adoption)
  - **SOM**: $150-300 million (realistic capture for new entrant)
- **Visual Design**: Color-coded market cards with smooth number animations

#### Slide 5: Competitive Analysis
- **Title**: "Competitive Analysis"
- **Competitor Weaknesses Grid**: 8 key weakness areas including:
  - Human-Reliant Cybersecurity
  - Limited Platform Coverage
  - Signature-Limited Security
  - Complexity of Deployment and Management
  - No Scaling or Protection
  - Complex, manual and expensive
  - The risk of DevOps collapsing
  - You can only adapt as fast as your black list
- **Our Advantage**: Clear differentiation statement highlighting AI-powered automation, continuous learning, and adaptive threat detection

#### Slide 6: Team Presentation
- **Title**: "Our Team"
- **Team Description**: Comprehensive background covering government, military, and industry experience as Certified Ethical Hackers, Threat Intelligence Analysts, and Security Operations Center managers
- **Leadership Profiles**: 4 team members with initials-based avatars:
  - Johnathan Rutherford (CEO) - JR
  - Imamu Baraka Frazier (CTO, Founder) - IBF
  - Christopher Duncan (Developer) - CD
  - Sachiko Frazier (CFO, Co-Founder) - SF

#### Slide 7: Financial Overview
- **Title**: "Financial Overview"
- **5-Year Timeline**: Detailed year-by-year progression:
  - Year 1: High initial costs with modest revenue as product launches
  - Year 2: Increased investment in scaling operations; revenue begins to grow
  - Year 3: Revenue surpasses costs as market adoption increases
  - Year 4: Continued revenue growth, diversification of product offerings
  - Year 5: Revenue doubles Year 4 figures, establishing market leadership
- **Key Assumptions**: 
  - Initial high R&D investment to refine the AI model
  - Gradual increase in marketing spend to build brand awareness
  - Pricing starts at $500/month per client, scaling up with premium features

#### Slide 8: Target Markets & Strategy
- **Title**: "Target Markets & Strategy"
- **Primary Target**: Finance sector due to high data sensitivity and stringent regulatory requirements
- **Strategic Approach**: 3-point comprehensive strategy:
  - Leverage industry conferences and webinars tailored to these sectors
  - Use success stories from initial deployments to attract additional clients within the same sector
  - Ensure the solution meets industry-specific regulations (e.g., GDPR, ISO/IEC 27001) to ease adoption

#### Slide 9: Closing Slide
- **KrytosAI** branding (matching slide 1 design)
- **Updated Subtitle**: "The Future of Cybersecurity"
- **Purpose**: Strong closing impression for Q&A transition

## 📁 Project Structure

```
krytos-ai-pitch-deck/
├── .kiro/                     # Kiro IDE configuration
│   ├── hooks/                 # Automated workflow hooks
│   └── steering/              # AI assistant guidance files
├── media/                     # Media assets for presentation
│   ├── krytos-logo.png        # Company logo for title slide
│   ├── solution-demo.mp4      # Video demo with autoplay functionality
│   └── solution-image-1.png   # Solution dashboard screenshot
├── index.html                 # Main presentation (9 slides)
├── enhanced-features.html     # Enhanced interactive features demo
├── app.js                     # Core presentation logic and interactivity
├── csp-safe-enhancements.js   # CSP-compliant enhanced features
├── 3d-enhancements.js         # Legacy 3D effects (not loaded by default)
├── interactive-elements.js    # Legacy interactive components (not loaded by default)
├── realtime-data.js           # Legacy real-time features (not loaded by default)
├── style.css                  # Complete design system with CSS variables
├── backup.html                # Backup version of presentation
├── main.py                    # Minimal Python script (placeholder)
├── pitch.md                   # Written pitch script (~3 min delivery)
└── README.md                  # This documentation
```

### Core Files

- **`index.html`**: Complete 9-slide presentation structure with semantic HTML, progress tracking, and CSP-safe script loading
  - Comprehensive slide content from title to closing with all business case elements
  - **Data Visualization Components**: Enhanced Problem slide with workforce gap bar chart and role fulfillment donut chart
  - Media integration prepared for Solution slide (video and image containers ready)
  - Navigation controls and slide indicators
  - Proper accessibility markup and semantic structure
- **`app.js`**: Core presentation functionality with three main classes:
  - `PitchDeckPresentation`: 9-slide navigation, progress tracking, keyboard/touch controls
  - `SlideTransitionManager`: Smooth transitions, loading animations, entrance effects
  - `PresentationUtils`: Touch/swipe support, fullscreen mode, slide indicators
- **`csp-safe-enhancements.js`**: Security-compliant interactive enhancements:
  - 5 animated counters with intersection observer (4.8M shortage, 72% fill rate, $25.4B TAM, $15B SAM, $150M SOM)
  - Canvas-based particle system with 30 particles, physics simulation, and collision detection
  - Interactive card modals with backdrop blur, hover effects, and keyboard navigation
  - Progressive disclosure with smart targeting (excludes Solution slide for optimal UX)
  - 3D visual effects with mouse parallax, hover transforms, and smooth CSS transitions
  - Staggered entrance animations with 3D transforms and optimized performance
- **`style.css`**: Comprehensive design system with CSS custom properties, responsive breakpoints, and dark/light mode support
- **`pitch.md`**: Complete pitch script with delivery notes (420 words, ~3 minutes, structured for optimal pacing)
- **`media/`**: Media assets directory with video demo and solution imagery support

### Legacy Files (Not Loaded by Default)
- **`enhanced-features.html`**: Demo of features requiring external CDN libraries
- **`3d-enhancements.js`**: 3D transition effects with external dependencies
- **`interactive-elements.js`**: Advanced interactive components requiring external libraries
- **`realtime-data.js`**: Real-time data features with external dependencies

## 🎨 Design System

### CSS Custom Properties
The project uses a comprehensive design system with CSS variables for:
- **Colors**: Primary, secondary, text, background, and status colors
- **Typography**: Font families, sizes (14px-32px scale), weights, and line heights (optimized for readability with 1.5 line height for body text)
  - Font Scale: xs(14px), sm(16px), base(18px), lg(20px), xl(24px), 2xl(28px), 3xl(32px)
  - Recent improvements: Benefit cards use xl(24px) headings and base(18px) body text for enhanced readability
- **Spacing**: Consistent spacing scale from 1px to 32px
- **Border Radius**: Standardized corner radius values
- **Shadows**: Layered shadow system for depth
- **Animation**: Duration and easing functions

### Workforce Visualization Architecture
The workforce gap chart features advanced CSS implementation with segment-based architecture for enhanced visual clarity:

```css
.workforce-segments {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  width: 100%;
  max-width: 320px;
}

.workforce-segment {
  display: flex;
  align-items: center;
  gap: var(--space-12);
}

.segment-bar {
  height: 24px;
  border-radius: var(--radius-base);
  position: relative;
  overflow: hidden;
  min-width: 40px;
  animation: scaleIn 1s ease-out forwards;
  transform: scaleX(0);
  transform-origin: left;
}

.workforce-segment.current .segment-bar {
  width: 170px; /* 53.4% of total visual width */
  background: linear-gradient(90deg, #4fd1c7, #81e6d9);
  animation-delay: 0.8s;
}

.workforce-segment.shortage .segment-bar {
  width: 150px; /* 46.6% of total visual width */
  background: linear-gradient(90deg, #ff5459, #ff8a8e);
  animation-delay: 1.2s;
}
```

**Key Architectural Features:**
- **Segment-Based Layout**: Individual workforce segments with dedicated bars and labels for improved clarity
- **Proportional Visualization**: Current workforce (170px, 53.4%) vs additional needed (150px, 46.6%) bars showing accurate relative scale
- **Professional Gradients**: Teal gradient for current workforce, red gradient for additional needed visualization
- **Staggered Animations**: Sequential fill effects with optimized timing delays (0.8s and 1.2s)
- **Enhanced Readability**: Clear segment labels with color-coded text matching bar colors and updated professional messaging
- **Flexible Architecture**: Segment-based design allows for easy expansion and modification of data points

### Enhanced Title Slide Architecture
The title slide implements a sophisticated layered design system combining background imagery, overlay effects, and logo integration:

#### Complete Visual Stack
```css
.title-slide {
  position: relative;
  background-image: url('media/slide3-bkgrd.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.title-slide::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 0;
}

.logo-background {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 400px;
  background-image: url('media/krytos-logo.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  opacity: 0.1;
  z-index: 1;
  pointer-events: none;
}

.title-wrapper {
  position: relative;
  z-index: 2;
}

/* Responsive sizing for mobile */
@media (max-width: 768px) {
  .logo-background {
    width: 250px;
    height: 250px;
  }
}
```

**Key Architectural Features:**
- **Layered Z-Index System**: Background image (base), dark overlay (z-index: 0), logo (z-index: 1), content (z-index: 2)
- **Professional Background**: Full-cover background image with center positioning for optimal visual impact
- **Readability Enhancement**: 40% opacity dark overlay ensures text contrast and professional appearance
- **Logo Integration**: Subtle logo watermark (10% opacity) positioned behind content but above overlay
- **Responsive Design**: Adaptive logo sizing (400px desktop, 250px mobile) for optimal display across devices
- **Non-Interactive Elements**: `pointer-events: none` ensures background elements don't interfere with navigation
- **Professional Visual Hierarchy**: Structured layering creates depth and visual interest while maintaining readability

### Responsive Breakpoints
- **Mobile**: < 480px (single column layouts)
- **Tablet**: 480px - 768px (adapted grid layouts)
- **Desktop**: > 768px (full grid layouts)

### Theme Support
- **Automatic**: Respects system preference (`prefers-color-scheme`)
- **Manual**: Data attributes for explicit theme control
- **Colors**: Optimized contrast ratios for accessibility

## 🔄 Architecture Migration

### From External Dependencies to CSP-Safe

This project has undergone a significant architectural migration to improve security and compliance:

#### Previous Architecture (Legacy)
- External CDN dependencies for Chart.js, Particles.js, and Typed.js
- Complex 3D effects requiring external libraries
- Network-dependent functionality

#### Current Architecture (CSP-Safe)
- Self-contained vanilla JavaScript implementations
- CSS-based animations and transitions
- Zero external dependencies
- Offline-first functionality

## ⚠️ Current Implementation Status

### Completed Features
- ✅ Complete 9-slide HTML structure with all content
- ✅ Core presentation navigation and controls
- ✅ CSP-safe interactive enhancements (animated counters, particles, modals)
- ✅ **Workforce Gap Chart**: Fully implemented with updated statistics (10.3M total demand, 5.5M current, 4.8M additional needed), animated bar fills, professional gradients, and staggered timing
- ✅ Data visualization HTML structure (workforce gap and role fulfillment charts)
- ✅ Responsive design and mobile touch support
- ✅ Fullscreen presentation mode
- ✅ Progress tracking and slide indicators
- ✅ Keyboard and voice navigation support

### Pending Implementation
- ⚠️ **Role Fulfillment Donut Chart Styling**: The donut chart visualization components require CSS styling to be fully functional
  - Role fulfillment donut chart styling (`.role-fulfillment`, `.donut-chart`, `.donut-segment`)
  - Chart legend styling (`.chart-legend`, `.legend-item`, `.legend-color`)
  - Responsive design for donut chart components

### Content Integration Status
- ✅ **Enhanced Title Slide**: Professional background image with dark overlay and layered logo integration for improved visual impact
- ✅ **Logo Integration**: KrytosAI logo displayed on title slide via CSS background styling with proper z-index layering
- ✅ **Benefits Presentation**: Solution slide features centered three-card benefits grid layout
- ✅ **Content Focus**: Streamlined design emphasizes core value propositions without media distractions
- ✅ **Media Assets Available**: Background images integrated, video and additional image assets remain available for future enhancements
- ✅ **Presentation Flow**: Optimized layout maintains audience attention on key business messages with enhanced visual branding

### Implementation Notes
1. **Enhanced Visual Design**: Title slide now features professional background imagery (`slide3-bkgrd.jpg`) with 40% dark overlay for optimal text readability and visual impact
2. **Layered Architecture**: Sophisticated z-index system with background image, overlay, logo watermark, and foreground content for professional presentation appearance
3. **Logo Integration**: Professional KrytosAI logo displayed via CSS background styling with proper layering and responsive sizing
4. **Updated Workforce Statistics**: Problem slide workforce gap chart updated with current industry data (10.3M total demand, 5.5M current workforce, 4.8M additional needed)
5. **Enhanced Data Accuracy**: Workforce visualization now reflects current workforce as majority portion (53.4%) rather than small minority, providing more accurate industry representation
6. **Professional Messaging**: Updated segment labels from "Available/Missing" to "Current/Additional Needed" for clearer business communication and improved presentation flowofessional presentation
5. **Advanced Animation System**: Maintained staggered animation sequence with context fade-in (0.2s), current workforce fill (0.8s), additional needed fill (1.2s), and enhanced label animations
6. **Professional Visual Design**: Segment-based bars with proportional sizing, gradient backgrounds (teal for current, red for additional needed), and updated color-coded labels
7. **Enhanced Data Presentation**: Complete visualization provides accurate understanding of cybersecurity workforce landscape with updated segment representation
8. **Media Assets**: Video demo and solution image assets remain available in media directory for future integration

## 🔒 Security & Architecture

### Content Security Policy (CSP) Compliance
The presentation is built with a security-first approach, ensuring compatibility with strict Content Security Policy environments:

- **No External Dependencies**: All functionality is self-contained without CDN dependencies
- **No Inline Scripts**: All JavaScript is contained in separate files
- **No eval() Usage**: All dynamic functionality uses safe DOM manipulation
- **Secure Asset Loading**: Media assets loaded from local directory structure

### Performance Optimization
- **Intersection Observer**: Efficient animation triggering only when elements are visible
- **RequestAnimationFrame**: Smooth animations with optimal performance
- **CSS Hardware Acceleration**: 3D transforms utilize GPU acceleration
- **Lazy Loading**: Content animations triggered on slide entry

### Browser Compatibility
- **Modern Browsers**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **Mobile Support**: Touch gestures and responsive design
- **Fallback Support**: Graceful degradation for older browsers

## 📈 Project Metrics

### Content Statistics
- **Total Slides**: 9 comprehensive slides covering complete business case
- **Presentation Duration**: ~3 minutes (based on included pitch script)
- **Word Count**: 420 words in pitch script
- **Interactive Elements**: 5 animated counters, particle system, modal dialogs
- **Data Visualizations**: 2 charts (workforce gap, role fulfillment donut)

### Technical Metrics
- **JavaScript Classes**: 4 main classes (PitchDeckPresentation, SlideTransitionManager, PresentationUtils, CSPSafeEnhancements)
- **CSS Variables**: 50+ custom properties for consistent theming
- **Animation Sequences**: 10+ different animation types with staggered timing
- **Responsive Breakpoints**: 3 breakpoints (480px, 768px, 1024px)

### File Structure Summary
```
Total Files: 12
├── Core Presentation: 4 files (index.html, app.js, style.css, csp-safe-enhancements.js)
├── Content: 2 files (krytosai-pitch-script.md, README.md)
├── Media Assets: 1 directory (media/)
├── Backup/Legacy: 5 files (backup.html, main.py, plus legacy JS files)
└── Configuration: 1 directory (.kiro/ with steering rules)
```

## 🚀 Future Enhancements

### Potential Improvements
- **Voice Navigation**: Enhanced voice command support
- **Analytics Integration**: Presentation engagement tracking
- **Export Functionality**: PDF export capability
- **Presenter Notes**: Speaker notes overlay
- **Remote Control**: Mobile device remote control
- **Multi-language Support**: Internationalization capabilities

### Technical Roadmap
- **Progressive Web App**: Offline functionality and app-like experience
- **Advanced Animations**: More sophisticated transition effects
- **Data Integration**: Real-time cybersecurity statistics
- **Accessibility Enhancements**: Enhanced screen reader support
- **Performance Monitoring**: Built-in performance metrics

---

**Last Updated**: December 2024  
**Version**: 2.0 (Production Ready)  
**License**: Proprietary - KrytosAI Pitch Deckure Changes

### Workforce Visualization Architecture Update (Latest)

**Enhanced Positioning System**: Recent architectural update to the Problem slide workforce visualization implements absolute positioning for improved visual precision and future extensibility:

**Updated CSS Architecture:**
```css
.workforce-bar {
  position: relative;  /* Container for absolute positioned segments */
  width: 280px;
  height: 45px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-base);
  overflow: hidden;
}

.workforce-current {
  position: absolute;
  left: 0;           /* Precise positioning from left edge */
  top: 0;
  width: 12.7%;      /* 0.7M out of 5.5M = 12.7% */
  height: 100%;
}

.workforce-shortage {
  position: absolute;
  left: 12.7%;       /* Positioned after current workforce segment */
  top: 0;
  width: 87.3%;      /* 4.8M out of 5.5M = 87.3% */
  height: 100%;
}
```

**Architectural Benefits:**
- **Enhanced Visual Precision**: Absolute positioning provides pixel-perfect alignment and segment positioning
- **Improved Overlay Capabilities**: Foundation for future enhancements like tooltips, labels, and interactive elements
- **Better Responsive Control**: Absolute positioning enables more sophisticated responsive behavior and scaling
- **Maintained Animation Performance**: Preserved smooth scaleX animations with improved positioning accuracy
- **Extensible Design**: Architecture supports future additions like segment borders, hover effects, and detailed breakdownsge: 4.8M</span>
            </div>
        </div>
        <div class="workforce-total">
            Total Needed: 5.5M Professionals
        </div>
    </div>
</div>
```

**Key Improvements:**
- **Clearer Data Breakdown**: Shows current workforce (0.7M) vs shortage (4.8M) with total needed (5.5M)
- **Semantic Class Names**: Updated CSS classes for better maintainability (`workforce-current`, `workforce-shortage`, `workforce-label`)
- **Enhanced Structure**: Separated current workforce and shortage into distinct visual elements
- **Total Context**: Added total needed professionals for complete picture
- **Data Attributes**: Maintained data-value attributes for potential animation integration

**Implementation Status:**
- ✅ HTML structure updated with new workforce visualization components
- ✅ **Complete CSS Implementation**: All workforce visualization styles implemented with animations, gradients, and professional typography
- ✅ **Advanced Animation System**: Staggered fade-in and fill animations with optimized timing (0.2s to 2.5s sequence)
- ✅ **Enhanced Visual Design**: Professional color gradients, improved sizing (280px x 45px), and enhanced typography with semibold weights
- ✅ Data values updated to reflect accurate workforce statistics with proportional representation (12.7% current, 87.3% shortage)
- ✅ Semantic markup maintained for accessibility

### HTML Structure Optimization

**Streamlined Logo Implementation**: Recent architectural improvement moves logo display from HTML markup to CSS background styling:

**Previous Implementation:**
```html
<div class="logo-container">
    <img src="media/krytos-logo.png" alt="KrytosAI Logo" class="company-logo">
</div>
```

**Current Implementation:**
```html
<div class="logo-background"></div>
```

**Benefits of CSS Background Approach:**
- **Cleaner Markup**: Reduces HTML complexity and improves maintainability
- **Better Performance**: CSS background images can be optimized by browsers more efficiently
- **Simplified Styling**: Logo positioning and responsive behavior handled entirely in CSS
- **Reduced DOM Complexity**: Fewer HTML elements improve rendering performance
- **Enhanced Flexibility**: Easy to adjust opacity, positioning, and sizing without HTML changes

### Logo Integration Update (Latest)

**Professional Branding Enhancement**: The title slide now features the official KrytosAI logo with streamlined CSS implementation:
- **Logo Display**: Company logo (`media/krytos-logo.png`) integrated via CSS background for cleaner markup
- **Visual Hierarchy**: Logo background positioned with proper spacing and professional alignment
- **Simplified Structure**: Removed HTML logo container in favor of CSS-based background styling for better maintainability
- **Responsive Design**: Logo scales appropriately across different screen sizes through CSS background properties
- **Brand Consistency**: Maintains visual consistency with company branding standards while improving code structure

### Typography Enhancement Update

**Improved Readability**: Recent updates to the Solution slide benefit cards enhance presentation quality:
- **Heading Font Size**: Increased from 20px (--font-size-lg) to 24px (--font-size-xl) for better visual hierarchy
- **Body Text Size**: Increased from 16px (--font-size-sm) to 18px (--font-size-base) for improved readability
- **Line Height**: Enhanced from 1.4 to 1.5 for optimal text spacing and professional presentation
- **Visual Impact**: Larger, more readable text improves audience engagement during presentations
- **Consistency**: Typography changes align with the overall design system font scale

### Recent Enhancements (Latest Update)

**Video Display Optimization**: The Solution slide video component has been enhanced for better presentation quality:
- **Increased Video Size**: Max-width expanded from 400px to 500px for better visibility during presentations
- **Fixed Aspect Ratio**: Height set to 300px with `object-fit: cover` for consistent display regardless of source video dimensions
- **Professional Presentation**: Larger video size improves audience engagement and detail visibility
- **Responsive Behavior**: Video maintains optimal sizing across different screen sizes while preserving aspect ratio

**Typography and Layout Optimization**: The Solution slide (slide 3) has been enhanced with improved readability and visual hierarchy:
- **Typography Improvements**: Benefit card headings increased to 24px (--font-size-xl) and body text to 18px (--font-size-base) for better readability
- **Enhanced Line Spacing**: Line height improved to 1.5 for optimal text readability and professional presentation
- **Visual Hierarchy**: Larger font sizes create better contrast between headings and body text
- **New Layout**: Media and benefits positioned side-by-side with a 2:1 grid ratio for optimal presentation flow
- **Benefits Sidebar**: Three compact benefit cards positioned alongside media with enhanced typography for better visual balance
- **Streamlined Content**: Removed redundant description cards to focus on key benefits with integrated descriptions
- **Enhanced UX**: Cleaner, more professional layout with improved readability that maintains engagement while presenting technical benefits
- **Responsive Design**: Layout adapts gracefully to different screen sizes while maintaining visual hierarchy and typography consistency

### Complete Presentation Structure

**Complete Presentation Structure**: The latest update implements the full 9-slide presentation structure with comprehensive content covering the entire business case from problem identification through market strategy and financial projections.

**Enhanced Content Organization**: Each slide now contains detailed, structured content:
- Problem slide with animated shortage statistics (4.8M professionals, 72% fill rate)
- Solution slide with media integration and benefit descriptions
- Market analysis with animated TAM/SAM/SOM counters ($25.4B, $15B, $150-300M)
- Competitive analysis with detailed weakness identification
- Team presentation with leadership profiles and experience
- Financial projections with 5-year timeline and key assumptions
- Target market strategy with finance sector focus

**Optimized Interactive Features**: Performance-focused enhancements with intelligent targeting:
- Animated counters trigger on slide entry using intersection observer
- Progressive disclosure excludes Solution slide for optimal presentation flow
- 3D hover effects and mouse parallax for enhanced engagement
- Modal dialogs with backdrop blur and keyboard navigation support

### CSP-Safe Implementation

The presentation has been refactored to use a Content Security Policy (CSP) compliant architecture with rich interactive features:

#### Key Changes
- **Removed External CDN Dependencies**: No longer loads Chart.js, Particles.js, or Typed.js from external sources
- **Enhanced Interactive Features**: Implemented rich animations and effects using vanilla JavaScript:
  - Animated counters with smooth easing and intersection observer
  - Canvas-based particle system with physics simulation
  - Interactive card modals with backdrop blur effects
  - Progressive disclosure with expandable content
  - 3D hover effects and mouse parallax tracking
  - Staggered entrance animations with performance optimization
- **Performance Optimized**: Removed resource-intensive floating elements while maintaining core functionality
- **Self-Contained Enhancements**: All interactive features implemented using vanilla JavaScript and CSS
- **Security-First Approach**: Eliminates potential security vulnerabilities from third-party scripts
- **Enterprise-Ready**: Meets strict CSP requirements for corporate and government environments

#### Migration from External Libraries

The following external dependencies have been replaced with CSP-safe alternatives:

```javascript
// Before: External CDN dependencies
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>

// After: CSP-safe implementation
<script src="csp-safe-enhancements.js"></script>
```

#### Benefits of CSP-Safe Architecture

1. **Enhanced Security**: No external script execution reduces attack surface
2. **Offline Functionality**: Presentation works completely offline
3. **Faster Loading**: No external network requests for dependencies
4. **Optimized Performance**: Streamlined animations and effects for smooth operation
5. **Compliance**: Meets enterprise Content Security Policy requirements
6. **Reliability**: No dependency on external CDN availability

### Legacy Features Demo

The `enhanced-features.html` file remains available as a demonstration of advanced features that require external libraries, but is not part of the main presentation flow.

## 🔧 Customization

### Modifying Content
1. **Slide Content**: Edit HTML directly in `index.html` - all 9 slides are fully structured
2. **Media Assets**: Add videos and images to `media/` directory and update paths in slide 3
   - Update video source from `media/.mp4` to actual filename
   - Replace `media/solution-image.jpg` with actual image paths
3. **Styling**: Modify CSS variables in `style.css` for consistent theming
4. **Core Functionality**: Extend JavaScript classes in `app.js`
5. **Interactive Features**: Customize components in `csp-safe-enhancements.js`

### Adding CSP-Safe Interactive Elements
1. **Animated Counters**: Implement scroll-triggered number animations with intersection observer
   - Configure target values, animation duration, and easing functions
   - Use requestAnimationFrame for smooth performance
   - Example: TAM counter animates from 0 to 25.4 over 2.5 seconds with cubic easing
2. **Interactive Cards**: Build hover effects and modal dialogs using DOM manipulation
3. **Particle Systems**: Create canvas-based visual effects with vanilla JavaScript and physics simulation
4. **Progressive Disclosure**: Add expandable content with "Read More" functionality (with slide-specific targeting for optimal UX)
5. **3D Effects**: Use CSS transforms for hover animations and mouse parallax
6. **Performance-Optimized Animations**: Implement entrance animations with staggered timing while avoiding resource-intensive effects

### Adding Slides
1. Add new slide HTML structure in `index.html` following the pattern `<div class="slide" id="slide-X">`
2. Update `totalSlides` property in `PitchDeckPresentation` class (currently set to 9)
3. Add corresponding styles if needed
4. Update slide numbering in existing slides if inserting between slides
5. Update interactive elements if they reference specific slide content

### Solution Slide CSS Structure

The Solution slide uses an optimized layout with the following key CSS classes:

```css
/* Main container for solution content */
.solution-top-section {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Media takes 2/3, benefits take 1/3 */
  gap: var(--space-24);
  align-items: start;
}

/* Media section with video and image */
.solution-media {
  display: grid;
  grid-template-columns: 1fr 1fr; /* Video and image side by side */
  gap: var(--space-20);
  align-items: center;
}

/* Compact benefits sidebar */
.benefits-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--space-16);
}

.benefit-card.compact {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-lg);
  padding: var(--space-20);
  backdrop-filter: blur(10px);
}
```

### Extending CSP-Safe Features
```javascript
// Add to csp-safe-enhancements.js
class CSPSafeEnhancements {
    constructor() {
        this.initCustomFeatures();
    }
    
    initCustomFeatures() {
        // Implement features using vanilla JavaScript
        // No external dependencies required
        this.setupAnimatedCounters();
    }
    
    // Example: Animated counter implementation
    setupAnimatedCounters() {
        const counters = [
            { id: 'tam-counter', target: 25.4, duration: 2500 },
            { id: 'shortage-counter', target: 4.8, duration: 2000 },
            { id: 'filled-counter', target: 72, duration: 1500 }
        ];
        
        counters.forEach(counter => {
            const element = document.getElementById(counter.id);
            if (element) {
                this.observeAndAnimate(element, counter);
            }
        });
    }
    
    // Example: Slide-specific feature targeting
    setupProgressiveDisclosure() {
        const descriptionCards = document.querySelectorAll('.description-card');
        
        descriptionCards.forEach(card => {
            // Smart targeting - exclude specific slides for optimal UX
            const solutionSlide = document.getElementById('slide-3');
            if (solutionSlide && solutionSlide.contains(card)) {
                return; // Skip adding functionality to maintain presentation flow
            }
            
            // Apply enhancement to other slides
            this.addReadMoreFunctionality(card);
        });
    }
}
```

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
- **Interactive Elements**: Touch-friendly hover effects and modal interactions
- **Voice Navigation**: Mobile browser support varies (primarily Chrome/Edge)

## 🌐 Browser Compatibility

### Core Features (Supported in all modern browsers)
- Slide navigation and transitions
- Responsive design and touch gestures
- CSS animations and transitions
- Intersection Observer API

### CSP-Safe Enhanced Features
- **Custom Animations**: All modern browsers (CSS transitions and vanilla JavaScript)
- **Interactive Elements**: All modern browsers (DOM manipulation)
- **Visual Effects**: All modern browsers (CSS transforms and keyframes)
- **Data Visualization**: All modern browsers (SVG and CSS)

### Fallback Behavior
- CSP-safe enhancements gracefully degrade in older browsers
- All features implemented with progressive enhancement principles
- Core presentation functionality remains intact without JavaScript
- No external dependencies means no network-related failures

## 🔧 Troubleshooting

### Common Issues

#### Video Not Playing
- **Issue**: Video doesn't autoplay or shows as broken
- **Solution**: Use a local web server instead of opening the file directly
- **Alternative**: Check browser autoplay policies (some browsers block autoplay)

#### Interactive Features Not Working
- **Issue**: Animated counters or particle effects not appearing
- **Solution**: Ensure JavaScript is enabled in your browser
- **Check**: Open browser developer tools (F12) to check for JavaScript errors

#### Mobile Touch Navigation Issues
- **Issue**: Swipe gestures not working on mobile
- **Solution**: Ensure you're swiping horizontally across the slide content area
- **Alternative**: Use the Previous/Next buttons at the bottom

#### Fullscreen Mode Problems
- **Issue**: F11 or fullscreen button not working
- **Solution**: Try clicking on the presentation area first to focus it
- **Browser**: Some browsers require user interaction before allowing fullscreen

### Performance Optimization
- **Slow Animations**: Reduce particle count in `csp-safe-enhancements.js` (line ~95)
- **Memory Usage**: Disable particle system by commenting out `this.createParticleSystem()` in CSPSafeEnhancements constructor
- **Mobile Performance**: Interactive features automatically optimize for mobile devices

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard control support
- **Voice Navigation**: Speech recognition for hands-free control (Chrome/Edge)
- **Focus Management**: Visible focus indicators and logical tab order
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Color Contrast**: WCAG compliant color combinations
- **Screen Reader Support**: Descriptive text and proper markup
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced features layer on top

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

### CSP-Safe Deployment
The CSP-safe architecture simplifies deployment:
- No external dependencies to manage or monitor
- Works completely offline without network connectivity
- Meets strict Content Security Policy requirements
- Faster loading times without external resource requests
- Enhanced security posture for enterprise environments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary to KrytosAI. All rights reserved.

## 📞 Contact & Project Information

### About KrytosAI
- **Company**: KrytosAI
- **Mission**: AI-Powered Cybersecurity Solutions
- **Market Focus**: Enterprise cybersecurity with primary focus on finance sector
- **Solution**: Autonomous threat detection and 24/7 monitoring platform
- **Target Market**: $25.4B TAM in AI cybersecurity applications

### Presentation Details
- **Format**: Interactive web-based pitch deck
- **Duration**: ~3 minutes (based on 420-word script)
- **Slides**: 9 comprehensive slides covering full business case
- **Technology**: Vanilla HTML/CSS/JavaScript with CSP-safe architecture
- **Features**: Animated counters, 3D effects, media integration, touch/keyboard navigation

### Development Information
- **Architecture**: Single-page application with no build system required
- **Security**: Content Security Policy compliant with no external dependencies
- **Performance**: Optimized animations with intersection observer and requestAnimationFrame
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Compatibility**: Modern browsers with progressive enhancement for older browsers

---

*Built with ❤️ for the future of cybersecurity*