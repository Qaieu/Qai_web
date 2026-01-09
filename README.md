# QAi - Multi-Agent AI Solutions Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.5.7-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.16-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/license-Private-red?style=flat-square)

**A modern, performant website showcasing cutting-edge multi-agent AI solutions for cybersecurity, logistics, and enterprise automation.**

[Live Demo](#) • [Documentation](#documentation) • [Contact](#contact)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development](#development)
  - [Production Build](#production-build)
  - [Docker Deployment](#docker-deployment)
- [Project Structure](#project-structure)
- [Core Components](#core-components)
- [Configuration](#configuration)
- [Performance Optimizations](#performance-optimizations)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## 🎯 Overview

**QAi** is a next-generation platform delivering advanced multi-agent AI solutions designed for organizations requiring high security, scalability, and automation. Our platform specializes in:

- **Multi-Agent AI Systems**: Autonomous agents working collaboratively to solve complex problems in dynamic environments
- **GPU Acceleration**: Massive computing power for real-time operations and data processing
- **On-Premise Solutions**: Locally installed systems providing full control over data and infrastructure
- **NeuralHub Platform**: Advanced AI platform supporting deep learning, NLP, and computer vision applications

This website serves as the digital presence for QAi, built with modern web technologies to deliver an exceptional user experience with smooth animations, responsive design, and optimal performance.

---

## ✨ Key Features

### User Experience
- 🎨 **Modern UI/UX**: Clean, professional design with smooth animations
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- 🎭 **Advanced Animations**: GSAP-powered scroll animations and transitions
- 🧭 **Smart Navigation**: Auto-hiding navbar with scroll detection
- 📍 **Section Indicators**: Visual progress dots for page sections
- 🍪 **GDPR Compliance**: Cookie consent banner with preferences

### Technical Features
- ⚡ **Optimized Performance**: Dynamic imports, code splitting, and lazy loading
- 🔍 **SEO Optimized**: Meta tags, structured data, and semantic HTML
- 🎯 **Type Safety**: Full TypeScript implementation
- 🎬 **Smooth Scrolling**: IntersectionObserver-based section tracking
- 🌐 **Internationalization Ready**: Structured for multi-language support
- 📊 **Analytics Integration**: Microsoft Clarity for user behavior insights
- 🐳 **Containerized**: Docker support with multi-stage builds

### Content Sections
- 🏠 **Hero Section**: Eye-catching gradient background with animated text
- 💼 **Services Showcase**: Interactive cards for each service offering
- 📜 **Scrolling Banner**: Animated company logos and partnerships
- ❓ **FAQ Section**: Collapsible accordion for common questions
- 📧 **Contact Footer**: Complete contact information and links
- 🔒 **Privacy Policy**: Dedicated page for GDPR compliance

---

## 🛠 Tech Stack

### Core Framework
- **[Next.js 15.5.7](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library with latest features
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type-safe development

### Styling & UI
- **[Tailwind CSS 3.4.16](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Tailwind Animate](https://github.com/jamiebuilds/tailwindcss-animate)** - Animation utilities
- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[Lucide React](https://lucide.dev/)** - Beautiful, consistent icons
- **[Class Variance Authority](https://cva.style/)** - Component variant management

### Animation Libraries
- **[GSAP 3.12.5](https://greensock.com/gsap/)** - Professional-grade animation
- **[@gsap/react](https://greensock.com/react/)** - React integration for GSAP
- **[Framer Motion 11.14.4](https://www.framer.com/motion/)** - Production-ready animation library

### Development Tools
- **[React Use](https://github.com/streamich/react-use)** - Essential React hooks
- **[PostCSS](https://postcss.org/)** - CSS transformation tool
- **[Autoprefixer](https://github.com/postcss/autoprefixer)** - Vendor prefix automation

### Deployment
- **[Docker](https://www.docker.com/)** - Containerization with Rocky Linux 9
- **[Vercel](https://vercel.com/)** - Optimized Next.js hosting (optional)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your system:

```bash
Node.js >= 20.x
npm >= 10.x (or yarn/pnpm/bun)
Docker >= 20.x (optional, for containerized deployment)
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (if needed)
   ```bash
   cp .env.example .env.local
   ```

### Development

Start the development server with Turbopack for faster builds:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

**Development Features:**
- 🔥 Hot Module Replacement (HMR)
- ⚡ Turbopack for faster builds
- 🔍 TypeScript type checking
- 🎨 Tailwind CSS JIT compilation

### Production Build

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

**Production Optimizations:**
- Minified JavaScript and CSS
- Image optimization with Next.js Image component
- Automatic code splitting
- Static page generation where applicable

### Docker Deployment

#### Build Docker Image

```bash
docker build -t qai-website .
```

#### Run Container

```bash
docker run -p 3000:3000 qai-website
```

**Docker Features:**
- Multi-stage build for optimized image size
- Rocky Linux 9 base image
- Non-root user for security
- Production-ready Node.js environment

---

## 📁 Project Structure

```
project/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home page
│   ├── privacypolicy/           # Privacy policy page
│   ├── sitemap.xml              # SEO sitemap
│   └── globals.css              # Global styles
│
├── components/                   # React components
│   ├── section/                 # Page sections
│   │   ├── Header/              # Hero header component
│   │   ├── Footer/              # Footer with contact info
│   │   ├── WhatWeDo.tsx         # Services section
│   │   ├── ScrollBanner.tsx     # Animated banner
│   │   ├── PercelBox.tsx        # FAQ section
│   │   └── Text.tsx             # Text components
│   │
│   └── ui/                      # Reusable UI components
│       ├── navbar/              # Navigation components
│       │   ├── NavBar.tsx       # Main navigation bar
│       │   └── NavBarItems.tsx  # Nav menu items
│       ├── background-gradient-animation.tsx
│       ├── background-gradient-animation_text.tsx
│       ├── Pinned.tsx           # Section indicator dots
│       ├── ScrollPinned.tsx     # Scroll-based pinning
│       ├── CookieBanner.tsx     # GDPR cookie banner
│       ├── HamburgerMenu.tsx    # Mobile menu toggle
│       ├── Button.tsx           # Reusable button
│       ├── WhatWeDoBox.tsx      # Service cards
│       ├── TypingText.tsx       # Typing animation
│       ├── GlitchAnimation.tsx  # Glitch effect
│       ├── accordion.tsx        # Radix UI accordion
│       └── ...                  # Other UI components
│
├── context/                      # React Context providers
│   └── MenuContext.tsx          # Mobile menu state management
│
├── lib/                          # Utility functions
│   └── utils.ts                 # Helper functions
│
├── public/                       # Static assets
│   └── assets/                  # Images, videos, icons
│       ├── img/                 # Image files
│       └── video/               # Video files
│
├── dockerfile                    # Docker configuration
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Project dependencies
```

---

## 🧩 Core Components

### Layout Components

#### `app/layout.tsx`
Root layout providing global structure, font loading (Righteous), metadata, and context providers.

**Features:**
- SEO metadata configuration
- Google Analytics/Clarity integration
- MenuProvider for state management
- Global navigation and footer

#### `components/ui/navbar/NavBar.tsx`
Intelligent navigation bar with scroll-based visibility.

**Features:**
- Auto-hide on scroll down
- Floating style on scroll
- Smooth GSAP animations
- Mobile hamburger menu
- Section-based navigation

#### `components/section/Footer/Footer.tsx`
Footer component with contact information and legal links.

**Includes:**
- Company logo
- Phone and email links
- Physical address
- Privacy policy link
- Copyright notice

### Section Components

#### `components/section/WhatWeDo.tsx`
Showcase of core services with GSAP scroll animations.

**Services:**
- Multi-Agent AI
- GPU Computing
- On-Premise Solutions
- NeuralHub Platform

**Animation Features:**
- Staggered box animations
- Scroll-triggered reveals
- Custom easing functions

#### `components/ui/Pinned.tsx`
Section progress indicator using IntersectionObserver API.

**Features:**
- Visual dots for each section
- Active state indication
- URL hash updates
- Smooth scroll navigation

#### `components/ui/CookieBanner.tsx`
GDPR-compliant cookie consent banner.

**Features:**
- localStorage persistence
- Accept/reject functionality
- Animated entrance
- Minimal, non-intrusive design

### Animation Components

#### `components/ui/background-gradient-animation.tsx`
Animated gradient background using CSS animations.

**Technical Details:**
- Five animated blobs
- Custom CSS keyframes
- Blur and opacity effects
- Responsive positioning

#### `components/ui/TypingText.tsx`
Typewriter animation effect for text content.

**Features:**
- Character-by-character reveal
- Configurable speed
- Cursor effect (optional)
- React hooks integration

---

## ⚙️ Configuration

### Next.js Configuration (`next.config.js`)

```javascript
module.exports = {
  reactStrictMode: true,
  images: {
    domains: ["example.com"],
  },
};
```

**Key Settings:**
- React Strict Mode enabled for development warnings
- Image optimization domains configured
- Ready for custom domain configuration

### Tailwind Configuration (`tailwind.config.ts`)

**Custom Theme Extensions:**
- **Colors**: `gray-box`, `gray-text`
- **Fonts**: Azeret font family
- **Max Width**: `8xl` for ultra-wide containers
- **Background Images**: Shadow gradients for overlays
- **Animations**: Custom keyframes for smooth transitions

**Custom Animations:**
```typescript
{
  first: 'moveVertical 30s ease infinite',
  second: 'moveInCircle 20s reverse infinite',
  third: 'moveInCircle 40s linear infinite',
  fourth: 'moveHorizontal 40s ease infinite',
  fifth: 'moveInCircle 20s ease infinite',
}
```

### TypeScript Configuration (`tsconfig.json`)

Optimized for Next.js App Router with path aliases:
- `@/*` - Maps to root directory for clean imports
- Strict type checking enabled
- ES2017 library support

---

## 🚄 Performance Optimizations

### Code Splitting
- **Dynamic Imports**: Major components lazy-loaded
- **Route-based Splitting**: Automatic with Next.js App Router
- **Component-level Splitting**: Strategic use of `next/dynamic`

### Image Optimization
- **Next.js Image Component**: Automatic optimization and lazy loading
- **WebP Format**: Modern image formats with fallbacks
- **Responsive Images**: Multiple sizes for different viewports

### Animation Performance
- **GSAP Optimization**: Hardware-accelerated transforms
- **ScrollTrigger**: Efficient scroll event handling
- **will-change**: CSS property for animation optimization

### Build Optimizations
- **Turbopack**: Faster development builds
- **Tree Shaking**: Unused code elimination
- **Minification**: JavaScript and CSS compression
- **Static Generation**: Pre-rendered pages where possible

---

## 🌐 Browser Support

### Supported Browsers
- ✅ Chrome/Edge (last 2 versions)
- ✅ Firefox (last 2 versions)
- ✅ Safari (last 2 versions)
- ✅ iOS Safari (last 2 versions)
- ✅ Chrome for Android (last 2 versions)

### Polyfills
Modern JavaScript features are transpiled by Next.js for broader compatibility.

### Progressive Enhancement
The site is built with progressive enhancement principles:
- Core functionality works without JavaScript
- Enhanced experience with JavaScript enabled
- Graceful degradation for older browsers

---

## 🤝 Contributing

We appreciate contributions to improve the QAi platform. Please follow these guidelines:

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
   - Follow the existing code style
   - Write meaningful commit messages
   - Update documentation as needed
4. **Test your changes**
   ```bash
   npm run lint
   npm run build
   ```
5. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to your branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Code Style Guidelines

- **TypeScript**: Use strict typing, avoid `any`
- **Components**: Functional components with hooks
- **Naming**: PascalCase for components, camelCase for functions
- **Files**: Descriptive names, one component per file
- **Comments**: Document complex logic and business rules

### Commit Message Convention

```
type(scope): subject

body (optional)
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

**Example:**
```
feat(navbar): add mobile menu animation
fix(footer): correct contact email link
docs(readme): update installation instructions
```

---

## 📄 License

This project is **private and proprietary**. All rights reserved by QAi.

Unauthorized copying, modification, distribution, or use of this software is strictly prohibited without explicit written permission from QAi.

---

## 📞 Contact

### QAi

**Website:** [https://qai.eus](https://qai.eus)
**Email:** [hello@qai.eus](mailto:hello@qai.eus)
**Phone:** [+48 799 220 330](tel:+48799220330)
**Address:** ul. Michała Kajki 10/12, 10-547 Olsztyn, Poland

### Support

For technical support, bug reports, or feature requests:
- Email: [hello@qai.eus](mailto:hello@qai.eus)
- Subject line: `[Website Support] Your Issue`

### Business Inquiries

For partnership or business opportunities:
- Email: [hello@qai.eus](mailto:hello@qai.eus)
- Phone: [+48 799 220 330](tel:+48799220330)

---

## 📚 Documentation

### Useful Resources

- **[Next.js Documentation](https://nextjs.org/docs)** - Learn about Next.js features and API
- **[React Documentation](https://react.dev/)** - React 19 features and hooks
- **[Tailwind CSS](https://tailwindcss.com/docs)** - Utility-first CSS framework
- **[GSAP Documentation](https://greensock.com/docs/)** - Animation library guide
- **[Framer Motion](https://www.framer.com/motion/)** - React animation library
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)** - TypeScript language guide

### Internal Documentation

For internal development guidelines and architecture decisions, please refer to the team wiki (internal access only).

---

## 🙏 Acknowledgments

Built with modern web technologies and powered by:
- [Vercel](https://vercel.com) - Hosting and deployment platform
- [GSAP](https://greensock.com) - Professional animation library
- [Radix UI](https://www.radix-ui.com/) - Accessible component primitives
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework

---

<div align="center">

**Made with ❤️ by the QAi Team**

© 2025 QAi. All rights reserved.

</div>
