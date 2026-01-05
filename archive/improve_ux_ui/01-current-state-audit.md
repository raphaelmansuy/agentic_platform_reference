# Current Typography System Audit

## Overview
This document maps the current typography system of the Docusaurus documentation site and identifies specific pain points that need addressing.

## Current Typography System

### Fonts
- **Heading Font**: Plus Jakarta Sans (weights: 400, 500, 600, 700, 800)
- **Body Font**: Inter (weights: 300, 400, 500, 600, 700)
- **Code Font**: JetBrains Mono, Fira Code, Consolas (monospace)

### Current Font Sizes & Weights

| Element | Current Size | Current Weight | Current Line Height | Current Color |
|---------|--------------|----------------|---------------------|---------------|
| H1 | 4.5rem (72px) | 800 | 1.2 | --color-text-primary |
| H2 | 3rem (48px) | 800 | 1.2 | --color-text-primary |
| H3 | 2rem (32px) | 800 | 1.2 | --color-text-primary |
| H4 | 1.5rem (24px) | 800 | 1.2 | --color-text-primary |
| H5 | 1.25rem (20px) | 800 | 1.2 | --color-text-primary |
| H6 | 1rem (16px) | 800 | 1.2 | --color-text-primary |
| Body Text | 1.125rem (18px) | 400 | 1.75 | --color-text-secondary |
| Sidebar Links | 0.9rem (14.4px) | 500 | default | --color-text-secondary |
| Sidebar Active | 0.9rem (14.4px) | 700 | default | --color-text-primary |
| TOC Links | 0.85rem (13.6px) | default | 1.4 | --color-text-tertiary |
| TOC Active | 0.85rem (13.6px) | 700 | 1.4 | --color-text-primary |

### Current Spacing
- H1 margin-bottom: 2rem
- H2 margin-top: 5rem, margin-bottom: 1.75rem
- H3 margin-top: 3.5rem, margin-bottom: 1.5rem
- Paragraph margin-bottom: 1.5rem
- Base line-height: 1.7
- Heading line-height: 1.2

## Identified Pain Points

### 1. H1 Typography Issues
**Problem**: H1 at 72px is too large and has tight line-height of 1.2
- Line height too tight for such a large font size
- Descenders and ascenders nearly touch on multi-line titles
- Feels overwhelming and "loud" rather than professional
- Letter spacing at -0.05em may be too aggressive at this size

**Impact**: Creates visual tension and reduces professionalism

### 2. Subtitle/Lead Text Absence
**Problem**: No dedicated subtitle or lead text styling
- No bridging element between massive H1 and body text
- Subtitle text uses body text sizing (18px) which gets lost
- No weight differentiation for lead paragraphs

**Impact**: Poor visual hierarchy, important introductory text gets lost

### 3. H2 Section Heading Issues
**Problem**: Weight differentiation not sufficient
- H2 uses same weight (800) as H1
- Underline decoration exists but heading lacks prominence
- Spacing above (5rem) is appropriate but spacing below (1.75rem) could be optimized
- No visual grouping with following content

**Impact**: Section headings don't stand out enough from surrounding content

### 4. Vertical Rhythm Inconsistency
**Problem**: Spacing is not consistently applied
- H2 margin-top: 5rem
- H3 margin-top: 3.5rem
- No clear mathematical relationship between spacings
- Paragraph spacing at 1.5rem doesn't follow consistent rhythm

**Impact**: Visual flow is disrupted, content feels unorganized

### 5. Sidebar Navigation Issues
**Problem**: Poor visual hierarchy in navigation
- All menu items use same weight (500)
- Active items only slightly bolder (700)
- Font size very small (0.9rem / 14.4px)
- No visual distinction between top-level and sub-items
- No left-accent border on active items

**Impact**: Difficult to scan, active state not prominent enough

### 6. Table of Contents (TOC) Issues
**Problem**: TOC lacks contrast and hierarchy
- Very light color (--color-text-tertiary)
- Tiny font size (0.85rem / 13.6px)
- No hover state decoration
- Poor accessibility - likely fails WCAG contrast standards
- Active state only changes weight, no background highlight

**Impact**: TOC is hard to use, poor accessibility

### 7. Metadata Styling Issues
**Problem**: Author/date metadata has low contrast
- Uses tertiary color which is too light
- No visual grouping or container
- Floats without clear relationship to title

**Impact**: Metadata feels disconnected and hard to read

### 8. Body Text Line Height
**Problem**: While 1.75 is good, consistency needed
- Some sections may have different line-heights
- Responsive breakpoints alter line-height inconsistently
- No clear system for when to use 1.6 vs 1.7 vs 1.75

**Impact**: Slight inconsistencies in reading rhythm

## Recommended Changes Summary

Based on the spec requirements:

1. **H1**: Reduce from 72px to 60px, increase line-height from 1.2 to 1.15
2. **Subtitle**: Create new style at 20px, weight 500, line-height 1.5
3. **H2**: Keep size but ensure bold (700), improve spacing relationship
4. **Body Text**: Standardize at 18px with line-height 1.7
5. **Sidebar**: Add weight differentiation (600 for categories, 400 for items)
6. **TOC**: Increase contrast, add hover states, improve font size to 14px
7. **Metadata**: Increase contrast, add visual grouping
8. **Vertical Rhythm**: Establish consistent spacing scale (8px base unit)

## Files to Modify
- `/website/src/css/custom.css` - Main stylesheet with all typography rules
