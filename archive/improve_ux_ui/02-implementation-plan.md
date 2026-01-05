# Typography Improvement Implementation Plan

## Overview
This document provides the detailed implementation plan for improving the typography and layout of the documentation site based on the audit findings.

## Implementation Strategy

### Phase 1: Foundation - Typography Scale System
Establish a consistent typography scale based on a modular system.

#### Base Typography Scale
```css
/* Base unit: 16px (1rem) */
--font-size-xs: 0.75rem;    /* 12px */
--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-md: 1.125rem;   /* 18px */
--font-size-lg: 1.25rem;    /* 20px */
--font-size-xl: 1.5rem;     /* 24px */
--font-size-2xl: 2rem;      /* 32px */
--font-size-3xl: 2.25rem;   /* 36px */
--font-size-4xl: 3rem;      /* 48px */
--font-size-5xl: 3.75rem;   /* 60px */
```

#### Font Weight Scale
```css
--font-weight-light: 300;
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-extrabold: 800;
```

#### Line Height Scale
```css
--line-height-tight: 1.1;
--line-height-snug: 1.25;
--line-height-normal: 1.5;
--line-height-relaxed: 1.6;
--line-height-loose: 1.7;
```

### Phase 2: Heading Improvements

#### H1 Main Title
**Current**: 72px, weight 800, line-height 1.2
**New**: 60px (3.75rem), weight 800, line-height 1.15

```css
h1 {
  font-size: var(--font-size-5xl);      /* 60px */
  font-weight: var(--font-weight-extrabold);  /* 800 */
  line-height: 1.15;                     /* Improved breathing room */
  letter-spacing: -0.04em;               /* Slightly less aggressive */
  margin-bottom: 1.5rem;
  color: var(--color-text-primary);
}
```

**Rationale**: Reduces visual tension, improves multi-line readability, maintains authority

#### Subtitle/Lead Text (New)
Create a new class for subtitle/lead text to bridge H1 and body text.

```css
.subtitle,
.lead-text,
.theme-doc-markdown > p:first-of-type {
  font-size: var(--font-size-lg);        /* 20px */
  font-weight: var(--font-weight-medium); /* 500 */
  line-height: 1.5;
  color: var(--color-text-secondary);
  margin-top: -0.5rem;                   /* Pull closer to H1 */
  margin-bottom: 2rem;
}
```

**Rationale**: Creates visual bridge, improves hierarchy, emphasizes introductory content

#### H2 Section Headings
**Current**: 48px, weight 800, line-height 1.2
**New**: 36px (2.25rem), weight 700, improved spacing

```css
h2 {
  font-size: var(--font-size-3xl);      /* 36px */
  font-weight: var(--font-weight-bold);  /* 700 */
  line-height: 1.3;
  letter-spacing: -0.03em;
  margin-top: 4rem;                      /* Reduced from 5rem */
  margin-bottom: 1rem;                   /* Tighter to content below */
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--color-border);
  color: var(--color-text-primary);
}
```

**Rationale**: Better grouping with content, appropriate weight differentiation from H1

#### H3 Subsection Headings
**Current**: 32px, weight 800
**New**: 24px (1.5rem), weight 700

```css
h3 {
  font-size: var(--font-size-xl);       /* 24px */
  font-weight: var(--font-weight-bold);  /* 700 */
  line-height: 1.4;
  letter-spacing: -0.02em;
  margin-top: 2.5rem;
  margin-bottom: 0.75rem;
  color: var(--color-text-primary);
}
```

### Phase 3: Body Text Optimization

#### Standard Body Text
**Current**: 18px, weight 400, line-height 1.75
**New**: Standardize and enhance

```css
p, li, td,
.markdown p,
.markdown li,
.markdown td {
  font-size: var(--font-size-md);       /* 18px */
  font-weight: var(--font-weight-normal); /* 400 */
  line-height: var(--line-height-loose);  /* 1.7 */
  color: var(--color-text-secondary);
  margin-bottom: 1.5rem;
  letter-spacing: 0.01em;
}
```

#### Metadata (Author/Date)
```css
.metadata,
.theme-doc-footer-edit-meta-row {
  font-size: var(--font-size-sm);       /* 14px */
  font-weight: var(--font-weight-medium); /* 500 */
  line-height: 1.5;
  color: var(--color-text-secondary);    /* Darker than tertiary */
  padding: 0.75rem 0;
  border-top: 1px solid var(--color-border-light);
  margin-top: 1rem;
}
```

### Phase 4: Sidebar Navigation Enhancement

#### Category/Top-Level Items
```css
.menu__list-item-collapsible > .menu__link,
.menu__link[class*="category"] {
  font-size: 0.9375rem;                 /* 15px - slightly larger */
  font-weight: var(--font-weight-semibold); /* 600 */
  color: var(--color-text-primary);
  letter-spacing: 0.01em;
  text-transform: uppercase;
  font-size: 0.8125rem;                 /* 13px for uppercase */
}
```

#### Sub-Items/Regular Links
```css
.menu__link {
  font-size: 0.9375rem;                 /* 15px */
  font-weight: var(--font-weight-normal); /* 400 */
  color: var(--color-text-secondary);
  padding: 0.65rem 1.25rem;
  margin: 0.2rem 0;
  border-radius: 0.5rem;
  transition: all var(--transition-fast);
}
```

#### Active State with Left Accent
```css
.menu__link--active {
  font-weight: var(--font-weight-semibold); /* 600 */
  background-color: var(--color-bg-secondary) !important;
  color: var(--ifm-color-primary) !important;
  border-left: 3px solid var(--color-accent);
  padding-left: calc(1.25rem - 3px);    /* Adjust for border */
  box-shadow: var(--shadow-xs);
}
```

### Phase 5: Table of Contents (TOC) Enhancement

#### TOC Container
```css
.table-of-contents {
  font-size: var(--font-size-sm);       /* 14px - increased from 13.6px */
  padding: 1rem 0;
}
```

#### TOC Links
```css
.table-of-contents__link {
  font-size: var(--font-size-sm);       /* 14px */
  font-weight: var(--font-weight-normal); /* 400 */
  color: var(--color-text-secondary);    /* Darker than tertiary */
  line-height: 1.5;
  padding: 0.4rem 0.75rem;
  margin: 0.15rem 0;
  display: block;
  border-radius: 0.375rem;
  transition: all var(--transition-fast);
}

.table-of-contents__link:hover {
  color: var(--color-text-primary);
  background-color: var(--color-bg-secondary);
  text-decoration: none;
  transform: translateX(2px);
}

.table-of-contents__link--active {
  font-weight: var(--font-weight-semibold); /* 600 */
  color: var(--ifm-color-primary);
  background-color: var(--color-bg-secondary);
  border-left: 2px solid var(--color-accent);
  padding-left: calc(0.75rem - 2px);
}
```

### Phase 6: Vertical Rhythm System

#### Spacing Scale (8px base unit)
```css
:root {
  --space-unit: 0.5rem;     /* 8px base */
  --space-xs: 0.5rem;       /* 8px */
  --space-sm: 1rem;         /* 16px */
  --space-md: 1.5rem;       /* 24px */
  --space-lg: 2rem;         /* 32px */
  --space-xl: 3rem;         /* 48px */
  --space-2xl: 4rem;        /* 64px */
  --space-3xl: 6rem;        /* 96px */
}
```

#### Consistent Heading Spacing
```css
/* Heading spacing follows clear progression */
h1 {
  margin-top: 0;
  margin-bottom: var(--space-md);       /* 24px */
}

h2 {
  margin-top: var(--space-2xl);         /* 64px */
  margin-bottom: var(--space-md);       /* 24px */
}

h3 {
  margin-top: var(--space-xl);          /* 48px */
  margin-bottom: var(--space-sm);       /* 16px */
}

h4, h5, h6 {
  margin-top: var(--space-lg);          /* 32px */
  margin-bottom: var(--space-xs);       /* 8px */
}
```

#### Content Spacing
```css
p, ul, ol, blockquote {
  margin-bottom: var(--space-md);       /* 24px */
}

/* Reduce spacing after heading when followed by paragraph */
h1 + p, h2 + p, h3 + p {
  margin-top: 0;
}
```

## Implementation Order

1. **Step 1**: Add typography scale variables to `:root`
2. **Step 2**: Update H1 styling (size, line-height, letter-spacing)
3. **Step 3**: Create and apply subtitle/lead text styles
4. **Step 4**: Update H2 and H3 with new sizes and spacing
5. **Step 5**: Standardize body text line-height and spacing
6. **Step 6**: Enhance sidebar navigation weight contrast
7. **Step 7**: Add left-accent border to active menu items
8. **Step 8**: Improve TOC contrast and add hover states
9. **Step 9**: Update metadata styling with better contrast
10. **Step 10**: Apply consistent vertical rhythm throughout

## Success Criteria

- [ ] H1 feels professional, not overwhelming
- [ ] Clear visual hierarchy from title → subtitle → body
- [ ] Section headings (H2) clearly group content
- [ ] Sidebar navigation easy to scan with clear active state
- [ ] TOC passes WCAG AA contrast standards
- [ ] Consistent vertical rhythm throughout page
- [ ] Improved reading experience with proper line-height
- [ ] Metadata clearly separated and readable

## Testing Checklist

- [ ] Test on multiple pages (home, docs, blog)
- [ ] Verify responsive behavior on mobile/tablet
- [ ] Check dark mode appearance
- [ ] Validate WCAG contrast ratios
- [ ] Test navigation with keyboard
- [ ] Verify print styles
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
