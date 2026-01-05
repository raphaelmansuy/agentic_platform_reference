# Implementation Roadmap & Code Samples

## Overview
This document provides a phased implementation approach with ready-to-use code samples for transforming the Agentic Platform Reference documentation into a modern, elegant interface.

---

## Phase 1: Foundation (Quick Wins - 1-2 hours)

### 1.1 Enhanced Color System

**File:** `website/src/css/custom.css`

Add after existing color variables:

```css
/**
 * Extended Color Palette
 */
:root {
  /* Primary Scale - Indigo */
  --color-primary-50: #eef2ff;
  --color-primary-100: #e0e7ff;
  --color-primary-200: #c7d2fe;
  --color-primary-300: #a5b4fc;
  --color-primary-400: #818cf8;
  --color-primary-500: #6366f1;
  --color-primary-600: #4f46e5;
  --color-primary-700: #4338ca;
  --color-primary-800: #3730a3;
  --color-primary-900: #312e81;
  
  /* Accent Scale - Purple */
  --color-accent-50: #faf5ff;
  --color-accent-100: #f3e8ff;
  --color-accent-200: #e9d5ff;
  --color-accent-300: #d8b4fe;
  --color-accent-400: #c084fc;
  --color-accent-500: #a855f7;
  --color-accent-600: #9333ea;
  --color-accent-700: #7e22ce;
  --color-accent-800: #6b21a8;
  --color-accent-900: #581c87;
  
  /* Neutral Scale - Slate */
  --color-slate-50: #f8fafc;
  --color-slate-100: #f1f5f9;
  --color-slate-200: #e2e8f0;
  --color-slate-300: #cbd5e1;
  --color-slate-400: #94a3b8;
  --color-slate-500: #64748b;
  --color-slate-600: #475569;
  --color-slate-700: #334155;
  --color-slate-800: #1e293b;
  --color-slate-900: #0f172a;
  
  /* Semantic Colors */
  --color-text-primary: var(--color-slate-900);
  --color-text-secondary: var(--color-slate-600);
  --color-text-tertiary: var(--color-slate-500);
  --color-bg-primary: #ffffff;
  --color-bg-secondary: var(--color-slate-50);
  --color-bg-tertiary: var(--color-slate-100);
  --color-border: var(--color-slate-200);
  --color-border-emphasis: var(--color-slate-300);
  
  /* Update Docusaurus variables to use new palette */
  --ifm-color-primary: var(--color-primary-500);
  --ifm-color-primary-dark: var(--color-primary-600);
  --ifm-color-primary-darker: var(--color-primary-700);
  --ifm-color-primary-darkest: var(--color-primary-800);
  --ifm-color-primary-light: var(--color-primary-400);
  --ifm-color-primary-lighter: var(--color-primary-300);
  --ifm-color-primary-lightest: var(--color-primary-200);
}

[data-theme='dark'] {
  --color-text-primary: var(--color-slate-50);
  --color-text-secondary: var(--color-slate-400);
  --color-text-tertiary: var(--color-slate-500);
  --color-bg-primary: #0a0f1e;
  --color-bg-secondary: #12192b;
  --color-bg-tertiary: #1a2235;
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-emphasis: rgba(255, 255, 255, 0.12);
}
```

### 1.2 Animation System

Add to `custom.css`:

```css
/**
 * Motion System
 */
:root {
  /* Timing Functions */
  --ease-standard: cubic-bezier(0.4, 0.0, 0.2, 1);
  --ease-decelerate: cubic-bezier(0.0, 0.0, 0.2, 1);
  --ease-accelerate: cubic-bezier(0.4, 0.0, 1, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-smooth: cubic-bezier(0.4, 0.0, 0.6, 1);
  
  /* Duration Scale */
  --duration-instant: 100ms;
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-slower: 700ms;
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Entrance Animations */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(2rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(2rem);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Utility Classes */
.animate-fade-up {
  animation: fadeUp var(--duration-slow) var(--ease-decelerate) both;
}

.animate-scale-in {
  animation: scaleIn var(--duration-normal) var(--ease-decelerate) both;
}

.animate-slide-in-right {
  animation: slideInRight var(--duration-slow) var(--ease-decelerate) both;
}

/* Stagger Children */
.stagger-children > * {
  animation: fadeUp var(--duration-slow) var(--ease-decelerate) both;
}

.stagger-children > *:nth-child(1) { animation-delay: 0ms; }
.stagger-children > *:nth-child(2) { animation-delay: 100ms; }
.stagger-children > *:nth-child(3) { animation-delay: 200ms; }
.stagger-children > *:nth-child(4) { animation-delay: 300ms; }
.stagger-children > *:nth-child(5) { animation-delay: 400ms; }
.stagger-children > *:nth-child(6) { animation-delay: 500ms; }
```

### 1.3 Enhanced Button System

Add/update in `custom.css`:

```css
/**
 * Enhanced Button System
 */
.button {
  font-weight: 600;
  border-radius: 0.75rem;
  transition: all var(--duration-fast) var(--ease-standard);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  overflow: hidden;
}

/* Primary Button */
.button--primary {
  background: var(--color-primary-500);
  color: white;
  border: 2px solid var(--color-primary-500);
  box-shadow: 
    0 1px 3px rgba(0, 0, 0, 0.1),
    0 4px 12px rgba(99, 102, 241, 0.2);
}

.button--primary:hover {
  background: var(--color-primary-600);
  border-color: var(--color-primary-600);
  transform: translateY(-2px);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.15),
    0 8px 24px rgba(99, 102, 241, 0.3);
  color: white;
}

.button--primary:active {
  transform: translateY(0);
}

/* Secondary Button */
.button--secondary {
  background: transparent;
  color: var(--color-text-secondary);
  border: 1.5px solid var(--color-border-emphasis);
}

.button--secondary:hover {
  border-color: var(--color-primary-500);
  color: var(--color-primary-500);
  background: var(--color-primary-50);
}

[data-theme='dark'] .button--secondary:hover {
  background: rgba(99, 102, 241, 0.1);
}

/* Button Glow Effect */
.button--primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 100%
  );
  transform: translateX(-100%) skewX(-15deg);
  transition: transform var(--duration-slow) var(--ease-standard);
}

.button--primary:hover::before {
  transform: translateX(100%) skewX(-15deg);
}

/* Button Sizes */
.button--sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.button--lg {
  padding: 1rem 2rem;
  font-size: 1.125rem;
}
```

---

## Phase 2: Hero Section Transformation (2-3 hours)

### 2.1 Updated Hero Component

**File:** `website/src/pages/index.module.css`

Replace `.heroBanner` section:

```css
.heroBanner {
  padding: 8rem 0 10rem;
  position: relative;
  overflow: hidden;
  background: var(--color-bg-primary);
}

/* Animated gradient orbs */
.heroBanner::before {
  content: '';
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(99, 102, 241, 0.15) 0%,
    transparent 70%
  );
  top: -300px;
  right: -300px;
  animation: float 20s ease-in-out infinite;
  pointer-events: none;
}

.heroBanner::after {
  content: '';
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(168, 85, 247, 0.12) 0%,
    transparent 70%
  );
  bottom: -250px;
  left: -250px;
  animation: float 25s ease-in-out infinite reverse;
  pointer-events: none;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -30px) scale(1.05);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.95);
  }
}

[data-theme='dark'] .heroBanner::before {
  background: radial-gradient(
    circle,
    rgba(99, 102, 241, 0.08) 0%,
    transparent 70%
  );
}

[data-theme='dark'] .heroBanner::after {
  background: radial-gradient(
    circle,
    rgba(168, 85, 247, 0.06) 0%,
    transparent 70%
  );
}
```

Update `.heroTitle`:

```css
.heroTitle {
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  margin-bottom: 1.5rem;
  background: linear-gradient(
    135deg,
    var(--color-text-primary) 0%,
    var(--color-primary-600) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@supports not (background-clip: text) {
  .heroTitle {
    color: var(--color-text-primary);
  }
}

@media screen and (max-width: 996px) {
  .heroTitle {
    font-size: 3rem;
  }
}

@media screen and (max-width: 768px) {
  .heroTitle {
    font-size: 2.5rem;
  }
}
```

Update `.heroSubtitle`:

```css
.heroSubtitle {
  font-size: 1.5rem;
  color: var(--color-text-secondary);
  max-width: 42rem;
  margin: 0 auto 3rem;
  line-height: 1.6;
}

@media screen and (max-width: 996px) {
  .heroSubtitle {
    font-size: 1.25rem;
  }
}
```

### 2.2 Add Visual Code Preview

**File:** `website/src/pages/index.tsx`

Add after subtitle, before buttons:

```tsx
<div className={styles.heroVisual}>
  <div className={styles.heroCard}>
    <div className={styles.codeSnippet}>
      <div className={styles.codeHeader}>
        <span className={styles.codeDot} style={{background: '#ff5f56'}}></span>
        <span className={styles.codeDot} style={{background: '#ffbd2e'}}></span>
        <span className={styles.codeDot} style={{background: '#27c93f'}}></span>
      </div>
      <pre className={styles.codeContent}>
        <code>{`// Build autonomous AI agents with confidence
const platform = new AgenticPlatform({
  reliability: "guaranteed",
  security: "architectural",
  governance: "compliant",
  intelligence: "reasoning-powered"
});

await platform.deploy();`}</code>
      </pre>
    </div>
  </div>
</div>
```

**File:** `website/src/pages/index.module.css`

Add styles:

```css
.heroVisual {
  margin: 3rem auto;
  max-width: 600px;
  perspective: 1000px;
}

.heroCard {
  transform: rotateX(2deg) rotateY(-2deg);
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.heroCard:hover {
  transform: rotateX(0deg) rotateY(0deg) scale(1.02);
}

.codeSnippet {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.12),
    0 2px 8px rgba(0, 0, 0, 0.04);
}

.codeHeader {
  padding: 0.875rem 1rem;
  background: var(--color-bg-tertiary);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  gap: 0.5rem;
}

.codeDot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.codeContent {
  padding: 1.5rem;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
  font-family: var(--ifm-code-font-family);
  margin: 0;
}

.codeContent code {
  background: none;
  padding: 0;
  border: none;
  color: inherit;
}

@media screen and (max-width: 768px) {
  .heroVisual {
    margin: 2rem auto;
  }
  
  .codeContent {
    padding: 1rem;
    font-size: 0.8125rem;
  }
}
```

---

## Phase 3: Feature Cards Enhancement (2-3 hours)

### 3.1 Updated Feature Card Styles

**File:** `website/src/components/HomepageFeatures/styles.module.css`

Replace existing styles:

```css
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 4rem 0;
}

@media screen and (max-width: 996px) {
  .features {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }
}

@media screen and (max-width: 768px) {
  .features {
    grid-template-columns: 1fr;
  }
}

.featureCard {
  background: var(--color-bg-primary);
  border-radius: 1.25rem;
  padding: 2.5rem;
  border: 1px solid var(--color-border);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 
    0 1px 3px rgba(0, 0, 0, 0.05),
    0 4px 12px rgba(0, 0, 0, 0.03);
}

/* Staggered elevation */
.featureCard:nth-child(even) {
  transform: translateY(-0.5rem);
}

.featureCard:hover {
  transform: translateY(-1rem) scale(1.02);
  box-shadow: 
    0 12px 24px rgba(0, 0, 0, 0.08),
    0 24px 48px rgba(0, 0, 0, 0.04);
  border-color: var(--color-primary-300);
}

[data-theme='dark'] .featureCard:hover {
  border-color: var(--color-primary-600);
}

/* Top accent gradient (reveals on hover) */
.featureCard::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(
    90deg,
    var(--color-primary-500) 0%,
    var(--color-accent-500) 100%
  );
  border-radius: 1.25rem 1.25rem 0 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.featureCard:hover::before {
  opacity: 1;
}

.featureIcon {
  width: 64px;
  height: 64px;
  border-radius: 1rem;
  background: linear-gradient(
    135deg,
    var(--color-bg-secondary) 0%,
    var(--color-bg-tertiary) 100%
  );
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: var(--color-primary-600);
  font-size: 1.75rem;
}

.featureCard:hover .featureIcon {
  transform: scale(1.1) rotate(-5deg);
  background: var(--color-primary-500);
  color: white;
  border-color: transparent;
  box-shadow: 0 8px 16px rgba(99, 102, 241, 0.3);
}

[data-theme='dark'] .featureCard:hover .featureIcon {
  box-shadow: 0 8px 16px rgba(99, 102, 241, 0.5);
}

.featureTitle {
  font-size: 1.375rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--color-text-primary);
}

.featureDescription {
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 0;
  flex-grow: 1;
}

/* Learn more link */
.featureLink {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-primary-600);
  font-weight: 500;
  font-size: 0.9375rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
  text-decoration: none;
  transition: all 0.2s ease;
  opacity: 0;
  transform: translateX(-0.5rem);
}

.featureCard:hover .featureLink {
  opacity: 1;
  transform: translateX(0);
}

.featureLink:hover {
  gap: 0.75rem;
  color: var(--color-primary-700);
}

.featureLink svg {
  transition: transform 0.2s ease;
}

.featureLink:hover svg {
  transform: translateX(2px);
}

@media screen and (max-width: 768px) {
  .featureCard {
    padding: 2rem;
  }
  
  .featureCard:nth-child(even) {
    transform: translateY(0);
  }
  
  .featureIcon {
    width: 56px;
    height: 56px;
  }
}
```

### 3.2 Add Learn More Links

**File:** `website/src/components/HomepageFeatures/index.tsx`

Update Feature component:

```tsx
function Feature({title, icon, description, link}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <div className={styles.featureIcon}>{icon}</div>
        <Heading as="h3" className={styles.featureTitle}>
          {title}
        </Heading>
        <p className={styles.featureDescription}>{description}</p>
        <Link to={link} className={styles.featureLink}>
          Learn more
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path 
              d="M6 12l4-4-4-4" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
```

Update FeatureList array to include links:

```tsx
const FeatureList: FeatureItem[] = [
  {
    title: 'Operational Reliability',
    icon: '⚡',
    description: 'Ensure consistent agent performance with systematic monitoring, error handling, and recovery mechanisms.',
    link: '/docs/needs/operational-reliability',
  },
  {
    title: 'Security & Trust',
    icon: '🔒',
    description: 'Build secure AI systems with comprehensive authentication, authorization, and data protection.',
    link: '/docs/needs/security-trust',
  },
  // ... update remaining features
];
```

---

## Phase 4: Navigation & Polish (1-2 hours)

### 4.1 Reading Progress Bar

**File:** `website/src/theme/DocItem/Layout/index.tsx`

Create custom component:

```tsx
import React, {useEffect, useState} from 'react';
import Layout from '@theme-original/DocItem/Layout';
import type LayoutType from '@theme/DocItem/Layout';
import type {WrapperProps} from '@docusaurus/types';

import './styles.css';

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = (scrollTop / docHeight) * 100;
      setProgress(scrollProgress);
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress();

    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="reading-progress">
      <div
        className="reading-progress-bar"
        style={{width: `${progress}%`}}
      />
    </div>
  );
}

type Props = WrapperProps<typeof LayoutType>;

export default function LayoutWrapper(props: Props): JSX.Element {
  return (
    <>
      <ReadingProgress />
      <Layout {...props} />
    </>
  );
}
```

**File:** `website/src/theme/DocItem/Layout/styles.css`

```css
.reading-progress {
  position: fixed;
  top: var(--ifm-navbar-height);
  left: 0;
  right: 0;
  height: 3px;
  background: var(--color-bg-secondary);
  z-index: 100;
}

.reading-progress-bar {
  height: 100%;
  background: linear-gradient(
    90deg,
    var(--color-primary-500) 0%,
    var(--color-accent-500) 100%
  );
  transition: width 0.1s ease-out;
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
}

[data-theme='dark'] .reading-progress-bar {
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.7);
}
```

### 4.2 Enhanced Focus States

**File:** `website/src/css/custom.css`

Add accessibility enhancements:

```css
/**
 * Accessibility - Enhanced Focus States
 */
*:focus {
  outline: none;
}

*:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
  border-radius: 0.25rem;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

[data-theme='dark'] button:focus-visible,
[data-theme='dark'] a:focus-visible,
[data-theme='dark'] input:focus-visible,
[data-theme='dark'] textarea:focus-visible,
[data-theme='dark'] select:focus-visible {
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2);
}

/* Skip to content link for keyboard navigation */
.skip-to-content {
  position: fixed;
  top: -100%;
  left: 50%;
  transform: translateX(-50%);
  padding: 1rem 2rem;
  background: var(--color-primary-500);
  color: white;
  font-weight: 600;
  border-radius: 0 0 0.5rem 0.5rem;
  z-index: 9999;
  text-decoration: none;
  transition: top 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.skip-to-content:focus {
  top: 0;
}
```

---

## Phase 5: Testing & Refinement (1 hour)

### 5.1 Testing Checklist

```markdown
## Visual Testing
- [ ] Hero section renders correctly on desktop (1920x1080)
- [ ] Hero section renders correctly on tablet (768x1024)
- [ ] Hero section renders correctly on mobile (375x667)
- [ ] Feature cards maintain aspect ratio across breakpoints
- [ ] Animations respect prefers-reduced-motion
- [ ] Dark mode transitions smoothly
- [ ] No layout shift during theme toggle

## Interaction Testing
- [ ] Buttons have visible hover states
- [ ] Buttons have visible focus states (keyboard navigation)
- [ ] Feature cards animate smoothly on hover
- [ ] Learn more links appear on card hover
- [ ] Reading progress bar updates on scroll
- [ ] All interactive elements work with keyboard
- [ ] Skip to content link appears on Tab key

## Performance Testing
- [ ] No jank during scroll animations
- [ ] Smooth 60fps animations
- [ ] No repaints on hover
- [ ] Build completes without warnings
- [ ] Lighthouse score > 90 for Performance

## Accessibility Testing
- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible and clear
- [ ] Color contrast meets WCAG AA (4.5:1 for text)
- [ ] Screen reader announces elements correctly
- [ ] Skip to content link functional
```

### 5.2 Build & Deploy Commands

```bash
# Development server
npm run start

# Production build
npm run build

# Serve production build locally
npm run serve

# Check for build warnings
npm run build 2>&1 | grep -i warning

# Lighthouse audit (requires build)
npm run build
npm run serve &
SERVER_PID=$!
sleep 5
npx lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html
kill $SERVER_PID
```

---

## Next Steps

After implementing these phases:

1. **Gather Feedback** - Share with stakeholders for visual approval
2. **Performance Audit** - Run Lighthouse, check bundle size
3. **Accessibility Audit** - Test with screen readers, keyboard navigation
4. **Documentation** - Create style guide for future contributors
5. **Maintenance Plan** - Schedule quarterly design reviews

---

## Quick Reference: Files Modified

```
website/
├── src/
│   ├── css/
│   │   └── custom.css                           [MODIFIED - Colors, animations, buttons]
│   ├── pages/
│   │   ├── index.tsx                            [MODIFIED - Hero structure]
│   │   └── index.module.css                     [MODIFIED - Hero styling]
│   ├── components/
│   │   └── HomepageFeatures/
│   │       ├── index.tsx                        [MODIFIED - Feature cards]
│   │       └── styles.module.css                [MODIFIED - Card styling]
│   └── theme/
│       └── DocItem/
│           └── Layout/
│               ├── index.tsx                    [NEW - Reading progress]
│               └── styles.css                   [NEW - Progress bar styles]
```

## Estimated Total Time

- Phase 1 (Foundation): 1-2 hours
- Phase 2 (Hero): 2-3 hours
- Phase 3 (Cards): 2-3 hours
- Phase 4 (Navigation): 1-2 hours
- Phase 5 (Testing): 1 hour

**Total: 7-11 hours**

Quick wins can be achieved in Phase 1 & 2 (3-5 hours) for immediate visual impact.
