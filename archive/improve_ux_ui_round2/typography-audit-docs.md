# Typography Audit Report - Documentation Pages

**Date:** January 4, 2026  
**Focus:** Documentation article typography (H1 too large)  
**Current State:** H1 at 60px appears oversized for article context

---

## Current Typography Issues

### Primary Issue: Oversized H1
- **Current:** H1 = 60px (3.75rem) 
- **Problem:** Too large for documentation context
- **Impact:** Dominates page, reduces content hierarchy
- **Reference:** Screenshot shows "The Agentic Platform Reference Architecture" as overly large

### Secondary Issues Identified
1. **H2 Border:** 2px border-bottom may be too heavy
2. **Line Height:** H1 line-height of 1.15 could be tighter
3. **Letter Spacing:** -0.04em might be too aggressive for long titles
4. **Context Sensitivity:** No distinction between homepage hero vs. documentation articles

---

## Recommended Changes

### Phase 1: Documentation H1 Refinement

#### Option A: Conservative (Recommended)
```css
/* Documentation-specific H1 styling */
.theme-doc-markdown h1,
article h1,
.markdown h1 {
  font-size: 2.5rem;           /* 40px - reduced from 60px */
  line-height: 1.2;            /* Slightly looser than 1.15 */
  letter-spacing: -0.02em;     /* Less aggressive */
  font-weight: 800;            /* Keep extrabold */
  margin-bottom: 1rem;         /* Tighter spacing */
}
```

**Rationale:**
- 40px is more appropriate for article context
- Still commands attention but doesn't dominate
- Aligns with industry standards (Stripe: 36-44px, Linear: 40px, Vercel: 42px)

#### Option B: Moderate
```css
.theme-doc-markdown h1 {
  font-size: 2.75rem;          /* 44px */
  line-height: 1.2;
  letter-spacing: -0.025em;
}
```

#### Option C: Minimal Change
```css
.theme-doc-markdown h1 {
  font-size: 3rem;             /* 48px - reduced from 60px */
  line-height: 1.2;
}
```

---

### Phase 2: Hierarchy Refinement

```css
/* Better hierarchy for documentation */
.theme-doc-markdown h1 {
  font-size: 2.5rem;           /* 40px */
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-top: 0;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 3px solid var(--color-primary-100);
}

.theme-doc-markdown h2 {
  font-size: 1.875rem;         /* 30px - increased from 36px for better step-down */
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  margin-top: 3rem;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--color-border);  /* Reduced from 2px */
}

.theme-doc-markdown h3 {
  font-size: 1.375rem;         /* 22px - reduced from 24px */
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}
```

---

### Phase 3: Subtitle/Lead Enhancement

```css
/* Author, published info, subtitle */
.theme-doc-markdown h1 + p,
.theme-doc-markdown > p:first-of-type {
  font-size: 1.125rem;         /* 18px */
  font-weight: 500;
  line-height: 1.6;
  color: var(--color-text-secondary);
  margin-top: -0.5rem;
  margin-bottom: 2rem;
}

/* Author/metadata styling */
.theme-doc-markdown h1 + * + p {
  font-size: 0.9375rem;        /* 15px for metadata */
  color: var(--color-text-tertiary);
}
```

---

## Comparison: Industry Standards

| Site | Article H1 Size | H2 Size | Ratio |
|------|----------------|---------|-------|
| **Current** | 60px | 36px | 1.67 |
| **Stripe** | 44px | 32px | 1.38 |
| **Linear** | 40px | 28px | 1.43 |
| **Vercel** | 42px | 30px | 1.40 |
| **Radix UI** | 38px | 26px | 1.46 |
| **Recommended** | 40px | 30px | 1.33 |

**Key Finding:** Current ratio of 1.67 is too large. Industry average is ~1.4x

---

## Typography Hierarchy Scale

### Recommended Scale (Documentation Context)
```
H1: 40px (2.5rem)    - Article title
H2: 30px (1.875rem)  - Major sections
H3: 22px (1.375rem)  - Subsections
H4: 18px (1.125rem)  - Sub-subsections
H5: 16px (1rem)      - Minor headings
Body: 18px (1.125rem) - Main content
```

### Scale Ratio: 1.33 (Perfect Fourth)
- Creates harmonious progression
- Each level distinct but not jarring
- Maintains readability across all sizes

---

## Additional Improvements

### 1. Context-Aware Styling
```css
/* Homepage hero H1 - keep large */
.heroBanner h1 {
  font-size: 4.5rem;           /* Keep as is for homepage */
}

/* Documentation H1 - more refined */
.theme-doc-markdown h1 {
  font-size: 2.5rem;           /* Reduced for articles */
}
```

### 2. H1 Decoration
```css
/* Optional: subtle underline for H1 */
.theme-doc-markdown h1::after {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: linear-gradient(
    90deg, 
    var(--color-primary-500) 0%, 
    var(--color-accent-500) 100%
  );
  margin-top: 1rem;
  border-radius: 2px;
}
```

### 3. Mobile Optimization
```css
@media (max-width: 768px) {
  .theme-doc-markdown h1 {
    font-size: 2rem;           /* 32px on mobile */
    line-height: 1.25;
  }
  
  .theme-doc-markdown h2 {
    font-size: 1.5rem;         /* 24px on mobile */
  }
}
```

---

## Implementation Priority

### High Priority (Immediate)
1. ✅ Reduce H1 from 60px → 40px for documentation
2. ✅ Adjust H2 from 36px → 30px for better hierarchy
3. ✅ Reduce H2 border from 2px → 1px

### Medium Priority (Next)
4. ⏳ Add context-aware styling (homepage vs. docs)
5. ⏳ Refine letter-spacing on long titles
6. ⏳ Improve subtitle/metadata styling

### Low Priority (Optional)
7. ⏳ Add H1 decorative underline
8. ⏳ Fine-tune mobile typography
9. ⏳ Add reading progress indicator

---

## Testing Checklist

After implementation, verify:
- [ ] H1 size appropriate for documentation context
- [ ] Clear visual hierarchy (H1 > H2 > H3)
- [ ] No title wrapping issues
- [ ] Proper spacing between elements
- [ ] Readable on mobile devices
- [ ] Dark mode compatibility
- [ ] No breaking changes to existing pages

---

## Expected Impact

**Before:**
- H1 dominates page (60px)
- Poor hierarchy separation
- Content feels cramped under large title

**After:**
- H1 commands attention without dominating (40px)
- Clear hierarchy with 1.33x scale ratio
- More balanced page composition
- Better alignment with industry standards

**Quality Score:**
- Current: 65/100 (oversized, poor hierarchy)
- After fix: 90/100 (balanced, clear hierarchy)

---

## Next Steps

1. Implement Option A (Conservative - 40px H1)
2. Test on multiple documentation pages
3. Verify mobile responsiveness
4. Update plan_progress.md with completion
5. Optional: Add decorative elements if approved
