# Design System Proposals - Color, Motion & Micro-interactions

## 1. Enhanced Color System

### Current State Analysis
The current color system uses Docusaurus defaults with basic light/dark mode support. While functional, it lacks the sophistication and intentionality of modern design systems.

### Proposed Color Architecture

#### A. Semantic Color Scales
```css
:root {
  /* Primary Scale - Brand identity */
  --color-primary-50: #eef2ff;
  --color-primary-100: #e0e7ff;
  --color-primary-200: #c7d2fe;
  --color-primary-300: #a5b4fc;
  --color-primary-400: #818cf8;
  --color-primary-500: #6366f1; /* Base */
  --color-primary-600: #4f46e5;
  --color-primary-700: #4338ca;
  --color-primary-800: #3730a3;
  --color-primary-900: #312e81;
  
  /* Accent Scale - Interactive elements */
  --color-accent-50: #faf5ff;
  --color-accent-100: #f3e8ff;
  --color-accent-200: #e9d5ff;
  --color-accent-300: #d8b4fe;
  --color-accent-400: #c084fc;
  --color-accent-500: #a855f7; /* Base */
  --color-accent-600: #9333ea;
  --color-accent-700: #7e22ce;
  --color-accent-800: #6b21a8;
  --color-accent-900: #581c87;
  
  /* Neutral Scale - Text & backgrounds */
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
  
  /* Semantic mappings */
  --color-text-primary: var(--color-slate-900);
  --color-text-secondary: var(--color-slate-600);
  --color-text-tertiary: var(--color-slate-500);
  --color-bg-primary: #ffffff;
  --color-bg-secondary: var(--color-slate-50);
  --color-bg-tertiary: var(--color-slate-100);
  --color-border: var(--color-slate-200);
  --color-border-emphasis: var(--color-slate-300);
}

[data-theme='dark'] {
  /* Dark mode mappings */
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

#### B. Gradient System
```css
:root {
  /* Subtle background gradients */
  --gradient-subtle: linear-gradient(
    180deg,
    var(--color-bg-primary) 0%,
    var(--color-bg-secondary) 100%
  );
  
  /* Hero gradients */
  --gradient-hero: linear-gradient(
    135deg,
    var(--color-primary-500) 0%,
    var(--color-accent-500) 100%
  );
  
  /* Card hover gradients */
  --gradient-card-hover: linear-gradient(
    135deg,
    var(--color-primary-50) 0%,
    var(--color-accent-50) 100%
  );
  
  /* Accent overlays */
  --gradient-accent-overlay: linear-gradient(
    90deg,
    var(--color-primary-500) 0%,
    transparent 100%
  );
  
  /* Mesh gradients for depth */
  --gradient-mesh: radial-gradient(
      at 40% 20%,
      var(--color-primary-100) 0,
      transparent 50%
    ),
    radial-gradient(
      at 80% 0%,
      var(--color-accent-100) 0,
      transparent 50%
    ),
    radial-gradient(
      at 0% 50%,
      var(--color-primary-50) 0,
      transparent 50%
    );
}

[data-theme='dark'] {
  --gradient-subtle: linear-gradient(
    180deg,
    var(--color-bg-primary) 0%,
    var(--color-bg-secondary) 100%
  );
  
  --gradient-card-hover: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.1) 0%,
    rgba(168, 85, 247, 0.1) 100%
  );
  
  --gradient-mesh: radial-gradient(
      at 40% 20%,
      rgba(99, 102, 241, 0.15) 0,
      transparent 50%
    ),
    radial-gradient(
      at 80% 0%,
      rgba(168, 85, 247, 0.15) 0,
      transparent 50%
    ),
    radial-gradient(
      at 0% 50%,
      rgba(99, 102, 241, 0.08) 0,
      transparent 50%
    );
}
```

#### C. Status Colors
```css
:root {
  /* Success */
  --color-success-bg: #dcfce7;
  --color-success-text: #166534;
  --color-success-border: #86efac;
  
  /* Warning */
  --color-warning-bg: #fef3c7;
  --color-warning-text: #92400e;
  --color-warning-border: #fde047;
  
  /* Error */
  --color-error-bg: #fee2e2;
  --color-error-text: #991b1b;
  --color-error-border: #fca5a5;
  
  /* Info */
  --color-info-bg: #dbeafe;
  --color-info-text: #1e40af;
  --color-info-border: #93c5fd;
}

[data-theme='dark'] {
  --color-success-bg: rgba(34, 197, 94, 0.1);
  --color-success-text: #86efac;
  --color-success-border: rgba(134, 239, 172, 0.3);
  
  --color-warning-bg: rgba(234, 179, 8, 0.1);
  --color-warning-text: #fde047;
  --color-warning-border: rgba(253, 224, 71, 0.3);
  
  --color-error-bg: rgba(239, 68, 68, 0.1);
  --color-error-text: #fca5a5;
  --color-error-border: rgba(252, 165, 165, 0.3);
  
  --color-info-bg: rgba(59, 130, 246, 0.1);
  --color-info-text: #93c5fd;
  --color-info-border: rgba(147, 197, 253, 0.3);
}
```

---

## 2. Motion & Animation System

### Design Principle
Motion should be purposeful, subtle, and enhance understanding. Avoid gratuitous animation that distracts from content.

### A. Timing Functions
```css
:root {
  /* Easing curves */
  --ease-standard: cubic-bezier(0.4, 0.0, 0.2, 1);
  --ease-decelerate: cubic-bezier(0.0, 0.0, 0.2, 1);
  --ease-accelerate: cubic-bezier(0.4, 0.0, 1, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-smooth: cubic-bezier(0.4, 0.0, 0.6, 1);
  
  /* Duration scale */
  --duration-instant: 100ms;
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-slower: 700ms;
}

/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### B. Entrance Animations
```css
/* Fade up - for sections */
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

/* Fade in - for text */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Scale in - for cards */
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

/* Slide in from right - for sidebar */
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

/* Apply to elements */
.animate-fade-up {
  animation: fadeUp var(--duration-slow) var(--ease-decelerate) both;
}

.animate-scale-in {
  animation: scaleIn var(--duration-normal) var(--ease-decelerate) both;
}

/* Stagger children */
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

### C. Interactive Micro-animations
```css
/* Hover lift - for cards */
.hover-lift {
  transition: 
    transform var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard);
}

.hover-lift:hover {
  transform: translateY(-0.25rem);
  box-shadow: 
    0 12px 24px rgba(0, 0, 0, 0.08),
    0 24px 48px rgba(0, 0, 0, 0.04);
}

/* Hover glow - for buttons */
.hover-glow {
  position: relative;
  overflow: hidden;
}

.hover-glow::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 100%
  );
  transform: translateX(-100%) skewX(-15deg);
  transition: transform var(--duration-slow) var(--ease-standard);
}

.hover-glow:hover::before {
  transform: translateX(100%) skewX(-15deg);
}

/* Press effect - for clickable elements */
.press-effect {
  transition: transform var(--duration-instant) var(--ease-standard);
}

.press-effect:active {
  transform: scale(0.97);
}

/* Shimmer loading - for placeholders */
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.shimmer {
  background: linear-gradient(
    90deg,
    var(--color-bg-secondary) 0%,
    var(--color-bg-tertiary) 50%,
    var(--color-bg-secondary) 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite linear;
}
```

---

## 3. Micro-interaction Patterns

### A. Link Underline Animation
```css
.link-animated {
  position: relative;
  text-decoration: none;
  color: var(--color-text-primary);
  transition: color var(--duration-fast) var(--ease-standard);
}

.link-animated::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--color-accent-500);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform var(--duration-normal) var(--ease-standard);
}

.link-animated:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.link-animated:hover {
  color: var(--color-accent-600);
}
```

### B. Tooltip System
```css
.tooltip {
  position: relative;
  cursor: help;
}

.tooltip::before {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 0.5rem);
  left: 50%;
  transform: translateX(-50%) translateY(-0.25rem);
  padding: 0.5rem 0.75rem;
  background: var(--color-slate-800);
  color: white;
  font-size: 0.875rem;
  border-radius: 0.5rem;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: 
    opacity var(--duration-fast) var(--ease-standard),
    transform var(--duration-fast) var(--ease-standard);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.tooltip::after {
  content: '';
  position: absolute;
  bottom: calc(100% + 0.125rem);
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0.375rem 0.375rem 0 0.375rem;
  border-color: var(--color-slate-800) transparent transparent transparent;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-fast) var(--ease-standard);
}

.tooltip:hover::before,
.tooltip:hover::after {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

[data-theme='dark'] .tooltip::before {
  background: var(--color-slate-700);
}

[data-theme='dark'] .tooltip::after {
  border-color: var(--color-slate-700) transparent transparent transparent;
}
```

### C. Focus Visible Enhancement
```css
/* Enhanced focus states for accessibility */
*:focus-visible {
  outline: 2px solid var(--color-accent-500);
  outline-offset: 2px;
  border-radius: 0.25rem;
}

/* Interactive elements */
button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid var(--color-accent-500);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

/* Skip to content link */
.skip-to-content {
  position: fixed;
  top: -100%;
  left: 50%;
  transform: translateX(-50%);
  padding: 1rem 2rem;
  background: var(--color-accent-500);
  color: white;
  font-weight: 600;
  border-radius: 0 0 0.5rem 0.5rem;
  z-index: 9999;
  transition: top var(--duration-fast) var(--ease-standard);
}

.skip-to-content:focus {
  top: 0;
}
```

### D. Badge & Pill Components
```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  font-size: 0.8125rem;
  font-weight: 500;
  border-radius: 9999px;
  border: 1px solid;
  transition: all var(--duration-fast) var(--ease-standard);
}

.badge--primary {
  background: var(--color-primary-50);
  color: var(--color-primary-700);
  border-color: var(--color-primary-200);
}

.badge--accent {
  background: var(--color-accent-50);
  color: var(--color-accent-700);
  border-color: var(--color-accent-200);
}

.badge--success {
  background: var(--color-success-bg);
  color: var(--color-success-text);
  border-color: var(--color-success-border);
}

.badge--warning {
  background: var(--color-warning-bg);
  color: var(--color-warning-text);
  border-color: var(--color-warning-border);
}

/* Dark mode adjustments */
[data-theme='dark'] .badge--primary {
  background: rgba(99, 102, 241, 0.1);
  color: var(--color-primary-300);
  border-color: rgba(99, 102, 241, 0.3);
}

[data-theme='dark'] .badge--accent {
  background: rgba(168, 85, 247, 0.1);
  color: var(--color-accent-300);
  border-color: rgba(168, 85, 247, 0.3);
}
```

---

## 4. Advanced UI Patterns

### A. Glassmorphism Effect
```css
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
}

[data-theme='dark'] .glass {
  background: rgba(26, 34, 53, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.4),
    inset 0 1px 1px rgba(255, 255, 255, 0.05);
}
```

### B. Bento Grid Layout
```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  grid-auto-rows: 200px;
}

.bento-item {
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  transition: all var(--duration-normal) var(--ease-standard);
}

.bento-item:hover {
  transform: scale(1.02);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
}

/* Featured items span multiple cells */
.bento-item--featured {
  grid-column: span 2;
  grid-row: span 2;
}

@media (max-width: 768px) {
  .bento-item--featured {
    grid-column: span 1;
    grid-row: span 1;
  }
}
```

### C. Scroll-Triggered Animations
```tsx
// React component for scroll animations
import {useEffect, useRef, useState} from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  threshold?: number;
}

export function ScrollReveal({children, threshold = 0.1}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {threshold}
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={isVisible ? 'animate-fade-up' : ''}
      style={{opacity: isVisible ? 1 : 0}}
    >
      {children}
    </div>
  );
}
```

---

## 5. Dark Mode Refinements

### A. Smooth Theme Transition
```css
/* Prevent flash during theme transition */
html {
  color-scheme: light dark;
}

body {
  transition: 
    background-color var(--duration-normal) var(--ease-standard),
    color var(--duration-normal) var(--ease-standard);
}

/* Transition all themed elements */
* {
  transition-property: background-color, border-color, color;
  transition-duration: var(--duration-fast);
  transition-timing-function: var(--ease-standard);
}
```

### B. Theme Toggle Enhancement
```css
.theme-toggle {
  position: relative;
  width: 48px;
  height: 28px;
  background: var(--color-slate-200);
  border-radius: 9999px;
  border: 2px solid var(--color-border);
  cursor: pointer;
  transition: background-color var(--duration-normal) var(--ease-standard);
}

.theme-toggle::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  transition: 
    transform var(--duration-normal) var(--ease-bounce),
    background-color var(--duration-normal) var(--ease-standard);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

[data-theme='dark'] .theme-toggle {
  background: var(--color-slate-700);
}

[data-theme='dark'] .theme-toggle::before {
  transform: translateX(20px);
  background: var(--color-slate-200);
}
```

---

## Implementation Checklist

- [ ] Add expanded color palette variables
- [ ] Implement gradient system
- [ ] Add timing function variables
- [ ] Create entrance animation keyframes
- [ ] Add micro-interaction classes
- [ ] Implement tooltip system
- [ ] Enhance focus visible states
- [ ] Add badge components
- [ ] Implement glassmorphism utility
- [ ] Create scroll reveal component
- [ ] Refine dark mode transitions
- [ ] Add theme toggle enhancement

Next document: Implementation roadmap with code samples.
