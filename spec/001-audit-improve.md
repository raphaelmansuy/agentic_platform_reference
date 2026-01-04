# Execution Prompt: Modern & Slick Docusaurus Website OODA Improvement Loop

---

## Configuration

```yaml
# Audit Configuration - Docusaurus Modern UX/UI Improvement
# Generated for 30+ iteration OODA loop

sut:
  root_path: "${REPO_ROOT}"  # Set before execution
  target_module: "website/"
  build_commands:
    - "cd website && npm install"
    - "cd website && npm run build"
  serve_command: "cd website && npm run serve"
  dev_command: "cd website && npm run start"
  audit_commands:
    lighthouse: "npx lighthouse"
    wave: "npx @wave/cli"  # or browser extension
    pa11y: "npx pa11y"
    axe: "npx @axe-core/cli"
  version_ref: "main"
  runtime_env:
    os: "macOS/Linux"
    node: ">=18.x"
    browser: "Chrome 120+ headless"
  framework: "Docusaurus 3.x"

pipeline:
  stages: ["observe", "orient", "decide", "act"]
  min_iterations: 30
  max_iterations: 50
  continue_until: "all_thresholds_met OR max_iterations_reached"
  
  determinism_rules:
    viewports:
      - { name: "mobile-small", width: 320, height: 568 }
      - { name: "mobile", width: 375, height: 667 }
      - { name: "tablet", width: 768, height: 1024 }
      - { name: "desktop", width: 1280, height: 800 }
      - { name: "desktop-large", width: 1920, height: 1080 }
    network_conditions:
      - { name: "baseline", throttle: "none" }
      - { name: "slow-3g", throttle: "slow-3g" }
      - { name: "fast-3g", throttle: "fast-3g" }
    browser: "chrome-headless"
    locale: "en-US"

workspace:
  root: "audit_modern_slick/"
  structure: "see Section C"

success:
  # Quantitative thresholds - ALL must be met
  lighthouse:
    performance: ">= 90"
    accessibility: ">= 98"
    best_practices: ">= 95"
    seo: ">= 95"
  
  accessibility:
    wave_critical_errors: "== 0"
    wave_contrast_errors: "== 0"
    pa11y_errors: "== 0"
    axe_violations: "== 0"
  
  performance:
    first_contentful_paint: "<= 1.5s"
    largest_contentful_paint: "<= 2.5s"
    cumulative_layout_shift: "<= 0.1"
    total_blocking_time: "<= 200ms"
  
  # Qualitative checks - ALL must pass
  qualitative:
    - "All pages keyboard navigable (Tab, Enter, Escape, Arrow keys)"
    - "Skip-to-content link present and functional"
    - "Focus indicators visible on all interactive elements"
    - "No horizontal scroll on any viewport"
    - "Touch targets >= 44x44px on mobile"
    - "Color contrast ratio >= 4.5:1 for text, >= 3:1 for UI"
    - "Screen reader announces all content meaningfully"
    - "Animations respect prefers-reduced-motion"
    - "Typography scale is consistent (base 16px, modular scale)"
    - "Whitespace rhythm is consistent (8px grid)"
    - "Navigation is intuitive (3-click rule)"
    - "Visual hierarchy guides eye flow"
    - "Loading states provide feedback"
    - "Error states are clear and actionable"

  non_goals:
    - "IE11 or legacy browser support"
    - "Print stylesheet optimization"
    - "Offline/PWA functionality"
    - "Complex animations or micro-interactions"
    - "Custom illustration or imagery creation"

quality_standard: "Modern Slick UX/UI"
quality_definition: |
  A Modern Slick interface exhibits:
  - Visual Clarity: Clean lines, ample whitespace, clear hierarchy
  - Responsiveness: Seamless adaptation across all device sizes
  - Performance: Instant feedback, no perceptible lag
  - Accessibility: Usable by everyone, regardless of ability
  - Consistency: Unified design language throughout
  - Professionalism: Polished, refined, attention to detail
```

---

## Mission

You are executing a **30+ iteration OODA improvement loop** to transform a Docusaurus website into a **Modern Slick** standard.

### Primary Objectives

1. **Audit** the website against modern UX/UI standards using automated tools and manual inspection
2. **Identify** every deviation from the quality standard with artifact-backed evidence
3. **Remediate** issues systematically, one focused change per iteration
4. **Verify** each fix meets acceptance criteria before proceeding
5. **Harden** with regression tests to prevent quality degradation

### Termination Conditions

- ✅ **Success**: All quantitative thresholds met AND all qualitative checks pass
- ⏹️ **Max iterations**: 50 iterations reached (document remaining gaps)
- 🚨 **Blocker**: Unresolvable issue requiring human intervention

### Iteration Commitment

You **must** complete a minimum of **30 full OODA cycles**. Each cycle must produce:
- Measurable observation data
- At least one implemented change (code, config, or content)
- Verification that the change improved the target metric
- Updated documentation

---

## Operating Constraints

### Evidence Requirements

```
RULE: No claim without artifact
RULE: No change without measurement before AND after
RULE: No "fixed" status without passing test
```

Every observation must include:
- Tool name and version
- Exact command executed
- Timestamp (ISO 8601)
- Output file with checksum
- Reproducibility command

### Change Philosophy

```
PRIORITY ORDER:
1. docusaurus.config.ts changes (highest leverage)
2. Theme configuration (src/css/custom.css)
3. Component swizzling (minimal, targeted)
4. Custom components (only if necessary)
5. Plugin additions (evaluate carefully)
```

- **One focused change per iteration** (no bundled fixes)
- **Smallest possible diff** that achieves the goal
- **Configuration over code** whenever possible
- **Swizzle only what you modify** (use --wrap when possible)

### Test-First Protocol

```
BEFORE implementing any fix:
1. Write a test/check that FAILS in current state
2. Document expected post-fix behavior
3. Implement the minimal fix
4. Verify test now PASSES
5. Run full regression suite
```

### Completeness Standard

```
ISSUE LIFECYCLE:
  identified → reproduced → hypothesized → planned → implemented → verified → guarded

An issue is NOT resolved until it reaches "guarded" status.
```

---

## Workspace Structure

Create this structure at `audit_modern_slick/`:

```
audit_modern_slick/
├── 00_manifest.md                    # Executive summary, updated each iteration
├── 00_iteration_log.md               # Quick reference: what changed each iteration
├── config.yaml                       # Frozen copy of this configuration
│
├── 01_observe/
│   ├── environment.json              # Node version, OS, dependencies snapshot
│   ├── baseline/                     # Initial state before any changes
│   │   ├── lighthouse/
│   │   ├── screenshots/
│   │   └── accessibility/
│   ├── iteration_{nn}/               # Per-iteration observations
│   │   ├── lighthouse_report.json
│   │   ├── lighthouse_report.html
│   │   ├── pa11y_results.json
│   │   ├── axe_results.json
│   │   ├── screenshots/
│   │   │   ├── {page}_{viewport}.png
│   │   │   └── ...
│   │   ├── manual_checks.md
│   │   └── checksums.sha256
│   └── audit_cases.json              # Test case definitions
│
├── 02_orient/
│   ├── issue_catalog.md              # Master issue registry
│   ├── issue_by_category/
│   │   ├── navigation.md
│   │   ├── typography.md
│   │   ├── spacing.md
│   │   ├── color.md
│   │   ├── accessibility.md
│   │   ├── performance.md
│   │   ├── responsive.md
│   │   └── seo.md
│   ├── root_causes.md                # Clustered by underlying cause
│   ├── priority_matrix.md            # Impact × Effort scoring
│   └── iteration_{nn}_analysis.md    # Per-iteration triage
│
├── 03_decide/
│   ├── fix_queue.md                  # Prioritized backlog
│   ├── iteration_{nn}_plan.md        # What we're fixing this iteration
│   └── deferred.md                   # Items punted with rationale
│
├── 04_act/
│   ├── iteration_{nn}/
│   │   ├── target_issue.md           # Which issue(s) this addresses
│   │   ├── changes.diff              # Exact diff applied
│   │   ├── files_modified.txt        # List of files touched
│   │   ├── before_metrics.json       # Relevant metrics pre-change
│   │   ├── after_metrics.json        # Relevant metrics post-change
│   │   ├── verification.md           # Pass/fail analysis
│   │   └── regression_check.md       # Did we break anything?
│   └── cumulative_changes.md         # Running list of all changes
│
├── 05_regression/
│   ├── golden/                       # Baseline artifacts for comparison
│   │   ├── screenshots/
│   │   └── metrics.json
│   ├── tests/
│   │   ├── accessibility.spec.js     # Automated a11y checks
│   │   ├── performance.spec.js       # Performance budgets
│   │   ├── visual.spec.js            # Screenshot comparisons
│   │   └── navigation.spec.js        # Keyboard/interaction tests
│   ├── run_all.sh                    # One-command full suite
│   └── config.json                   # Test configuration
│
└── 06_reports/
    ├── iteration_{nn}_summary.md     # Per-iteration report
    ├── progress_chart.md             # Metrics over time (ASCII/Mermaid)
    └── final_report.md               # Comprehensive final analysis
```

---

## Audit Cases

Create `01_observe/audit_cases.json`:

```json
{
  "metadata": {
    "created": "{ISO_TIMESTAMP}",
    "standard": "Modern Slick UX/UI",
    "framework": "Docusaurus 3.x"
  },
  "pages": [
    { "id": "home", "path": "/", "priority": "critical" },
    { "id": "docs-landing", "path": "/docs", "priority": "critical" },
    { "id": "docs-page", "path": "/docs/intro", "priority": "high" },
    { "id": "blog-landing", "path": "/blog", "priority": "high" },
    { "id": "blog-post", "path": "/blog/{latest}", "priority": "high" },
    { "id": "search", "path": "/?search=test", "priority": "medium" },
    { "id": "404", "path": "/nonexistent-page", "priority": "medium" }
  ],
  "cases": [
    {
      "id": "perf-baseline",
      "title": "Performance - Desktop Baseline",
      "category": "performance",
      "pages": ["home", "docs-landing", "docs-page"],
      "viewport": "desktop",
      "network": "baseline",
      "tools": ["lighthouse"],
      "expected": {
        "lighthouse_performance": ">= 90",
        "lcp": "<= 2.5s",
        "fcp": "<= 1.5s",
        "cls": "<= 0.1",
        "tbt": "<= 200ms"
      }
    },
    {
      "id": "perf-mobile-slow",
      "title": "Performance - Mobile on Slow 3G",
      "category": "performance",
      "pages": ["home", "docs-page"],
      "viewport": "mobile",
      "network": "slow-3g",
      "tools": ["lighthouse"],
      "expected": {
        "lighthouse_performance": ">= 70",
        "lcp": "<= 4s"
      }
    },
    {
      "id": "a11y-automated",
      "title": "Accessibility - Automated Scan",
      "category": "accessibility",
      "pages": ["home", "docs-landing", "docs-page", "blog-landing"],
      "viewport": "desktop",
      "tools": ["pa11y", "axe"],
      "expected": {
        "pa11y_errors": "== 0",
        "axe_violations": "== 0"
      }
    },
    {
      "id": "a11y-keyboard",
      "title": "Accessibility - Keyboard Navigation",
      "category": "accessibility",
      "pages": ["home", "docs-page"],
      "type": "manual",
      "checklist": [
        "Tab through all interactive elements",
        "Verify visible focus indicator on each",
        "Test Enter/Space activation",
        "Test Escape to close modals/dropdowns",
        "Test arrow keys in menus",
        "Verify skip-to-content link"
      ],
      "expected": {
        "all_checks_pass": true
      }
    },
    {
      "id": "a11y-screenreader",
      "title": "Accessibility - Screen Reader",
      "category": "accessibility",
      "pages": ["home", "docs-page"],
      "type": "manual",
      "checklist": [
        "All images have meaningful alt text",
        "Headings announce correctly (h1-h6 hierarchy)",
        "Links announce destination",
        "Form labels announce correctly",
        "Dynamic content changes announced",
        "No content traps"
      ],
      "expected": {
        "all_checks_pass": true
      }
    },
    {
      "id": "responsive-breakpoints",
      "title": "Responsive - All Breakpoints",
      "category": "responsive",
      "pages": ["home", "docs-page", "blog-post"],
      "viewports": ["mobile-small", "mobile", "tablet", "desktop", "desktop-large"],
      "tools": ["screenshots"],
      "expected": {
        "no_horizontal_scroll": true,
        "no_text_overflow": true,
        "no_overlapping_elements": true,
        "touch_targets_44px": true
      }
    },
    {
      "id": "visual-typography",
      "title": "Visual - Typography Consistency",
      "category": "typography",
      "pages": ["home", "docs-page", "blog-post"],
      "type": "manual",
      "checklist": [
        "Base font size is 16px or larger",
        "Heading scale is consistent (modular)",
        "Line height is 1.5+ for body text",
        "Paragraph max-width ~65-75 characters",
        "Font weights are limited (2-3 max)",
        "Font families are consistent"
      ]
    },
    {
      "id": "visual-spacing",
      "title": "Visual - Spacing Rhythm",
      "category": "spacing",
      "pages": ["home", "docs-page"],
      "type": "manual",
      "checklist": [
        "Consistent spacing unit (8px grid recommended)",
        "Adequate padding in containers",
        "Consistent margins between sections",
        "Whitespace creates clear groupings",
        "No cramped or cluttered areas"
      ]
    },
    {
      "id": "visual-color",
      "title": "Visual - Color & Contrast",
      "category": "color",
      "pages": ["home", "docs-page"],
      "tools": ["wave", "axe"],
      "type": "hybrid",
      "checklist": [
        "Text contrast >= 4.5:1",
        "UI element contrast >= 3:1",
        "Color not sole indicator of state",
        "Dark mode (if present) has proper contrast",
        "Brand colors used consistently"
      ]
    },
    {
      "id": "nav-structure",
      "title": "Navigation - Structure & Usability",
      "category": "navigation",
      "pages": ["home", "docs-landing", "docs-page"],
      "type": "manual",
      "checklist": [
        "Primary nav is immediately visible",
        "Current page/section is indicated",
        "Breadcrumbs present (docs)",
        "Sidebar navigation is clear (docs)",
        "Mobile nav is accessible",
        "Search is prominent and functional",
        "3-click rule: key content reachable"
      ]
    },
    {
      "id": "seo-meta",
      "title": "SEO - Meta Tags & Structure",
      "category": "seo",
      "pages": ["home", "docs-page", "blog-post"],
      "tools": ["lighthouse"],
      "checklist": [
        "Unique, descriptive title per page",
        "Meta description present and relevant",
        "Canonical URL set",
        "OG tags for social sharing",
        "Proper heading hierarchy (single h1)",
        "Semantic HTML structure"
      ]
    }
  ]
}
```

---

## OODA Loop Execution Protocol

### Pre-Loop Setup (Iteration 0)

Before starting the OODA loop:

```bash
# 1. Create workspace
mkdir -p audit_modern_slick/{01_observe,02_orient,03_decide,04_act,05_regression,06_reports}
mkdir -p audit_modern_slick/01_observe/baseline/{lighthouse,screenshots,accessibility}

# 2. Capture environment
cd ${REPO_ROOT}/website
node --version > ../audit_modern_slick/01_observe/environment.json
npm --version >> ../audit_modern_slick/01_observe/environment.json
cat package.json | jq '.dependencies, .devDependencies' >> ../audit_modern_slick/01_observe/environment.json

# 3. Build the site
npm install
npm run build

# 4. Capture baseline (before any changes)
npm run serve &
SERVER_PID=$!
sleep 5

# Lighthouse baseline
npx lighthouse http://localhost:3000 --output=json --output=html \
  --output-path=../audit_modern_slick/01_observe/baseline/lighthouse/home \
  --chrome-flags="--headless"

# Screenshot baseline (all viewports)
# Use your preferred screenshot tool (Playwright, Puppeteer, etc.)

# Accessibility baseline
npx pa11y http://localhost:3000 --reporter json > ../audit_modern_slick/01_observe/baseline/accessibility/pa11y_home.json
npx @axe-core/cli http://localhost:3000 --save ../audit_modern_slick/01_observe/baseline/accessibility/axe_home.json

kill $SERVER_PID

# 5. Initialize issue catalog
touch audit_modern_slick/02_orient/issue_catalog.md
```

---

### OODA Cycle Template (Iterations 1-30+)

For each iteration, execute the following:

---

#### OBSERVE (Iteration {NN})

**Objective**: Collect current state metrics and evidence

**Commands**:
```bash
ITER=01  # Pad with zero: 01, 02, ... 30
mkdir -p audit_modern_slick/01_observe/iteration_${ITER}/{lighthouse,screenshots,accessibility}

cd ${REPO_ROOT}/website
npm run build
npm run serve &
SERVER_PID=$!
sleep 5

# Performance audit
npx lighthouse http://localhost:3000 \
  --output=json --output=html \
  --output-path=../audit_modern_slick/01_observe/iteration_${ITER}/lighthouse/home \
  --chrome-flags="--headless" \
  --preset=desktop

npx lighthouse http://localhost:3000/docs \
  --output=json --output=html \
  --output-path=../audit_modern_slick/01_observe/iteration_${ITER}/lighthouse/docs \
  --chrome-flags="--headless" \
  --preset=desktop

# Accessibility audit
npx pa11y http://localhost:3000 --reporter json \
  > ../audit_modern_slick/01_observe/iteration_${ITER}/accessibility/pa11y_home.json

npx @axe-core/cli http://localhost:3000 \
  --save ../audit_modern_slick/01_observe/iteration_${ITER}/accessibility/axe_home.json

# Screenshots (example using Playwright)
# npx playwright screenshot http://localhost:3000 \
#   --viewport-size=1280,800 \
#   ../audit_modern_slick/01_observe/iteration_${ITER}/screenshots/home_desktop.png

kill $SERVER_PID

# Generate checksums
cd ../audit_modern_slick/01_observe/iteration_${ITER}
find . -type f -exec sha256sum {} \; > checksums.sha256
```

**Manual Checks** (record in `manual_checks.md`):
```markdown
## Iteration {NN} Manual Checks - {DATE}

### Keyboard Navigation
- [ ] Tab order is logical
- [ ] Focus visible on all elements
- [ ] No keyboard traps
- [ ] Skip link works

### Visual Inspection
- [ ] Typography is consistent
- [ ] Spacing follows rhythm
- [ ] Colors are harmonious
- [ ] Hierarchy is clear

### Responsive Behavior
- [ ] Mobile nav works
- [ ] No horizontal scroll
- [ ] Touch targets adequate
- [ ] Content readable at all sizes

### Notes:
{observations}
```

**Output**: 
- `01_observe/iteration_{NN}/` populated with all audit artifacts
- Checksums generated for integrity

---

#### ORIENT (Iteration {NN})

**Objective**: Analyze observations, identify issues, prioritize

**Process**:

1. **Parse Lighthouse Results**:
```bash
# Extract scores
cat 01_observe/iteration_${ITER}/lighthouse/home.report.json | jq '{
  performance: .categories.performance.score * 100,
  accessibility: .categories.accessibility.score * 100,
  bestPractices: .categories["best-practices"].score * 100,
  seo: .categories.seo.score * 100
}'
```

2. **Parse Accessibility Results**:
```bash
# Count issues
cat 01_observe/iteration_${ITER}/accessibility/pa11y_home.json | jq 'length'
cat 01_observe/iteration_${ITER}/accessibility/axe_home.json | jq '.violations | length'
```

3. **Update Issue Catalog** (`02_orient/issue_catalog.md`):

```markdown
# Issue Catalog

## Summary
| Category | Critical | Major | Minor | Fixed |
|----------|----------|-------|-------|-------|
| Performance | 0 | 2 | 3 | 0 |
| Accessibility | 1 | 4 | 2 | 0 |
| Typography | 0 | 2 | 1 | 0 |
| ... | ... | ... | ... | ... |

---

## Issues

### ISSUE-001: Missing skip-to-content link
**Status**: open
**Severity**: major
**Category**: accessibility

**Symptom**:
No skip-to-content link present. Keyboard users must tab through entire header.

**Evidence**:
- Manual check: Iteration 01, keyboard navigation
- axe-core: "bypass" rule violation

**Scope**:
- All pages

**Root Cause**:
Default Docusaurus theme doesn't include skip link by default.

**Proposed Fix**:
Swizzle `Layout` component, add skip link as first focusable element.

**Acceptance Criteria**:
- Skip link is first focusable element
- Activating it moves focus to main content
- axe-core "bypass" rule passes

---

### ISSUE-002: Low color contrast on secondary text
**Status**: open
**Severity**: major
**Category**: accessibility, color

**Symptom**:
Secondary text (descriptions, captions) has contrast ratio of 3.2:1, below WCAG AA (4.5:1).

**Evidence**:
- Lighthouse accessibility: "Background and foreground colors do not have a sufficient contrast ratio"
- WAVE: 3 contrast errors

**Scope**:
- Homepage hero subtitle
- Doc page descriptions
- Footer text

**Root Cause**:
`--ifm-color-emphasis-700` too light against white background.

**Proposed Fix**:
Adjust CSS custom property in `src/css/custom.css`:
`--ifm-color-emphasis-700: #4a5568;` (currently #718096)

**Acceptance Criteria**:
- All text meets 4.5:1 contrast ratio
- WAVE contrast errors = 0

---

### ISSUE-003: ...
```

4. **Create Iteration Analysis** (`02_orient/iteration_{NN}_analysis.md`):

```markdown
# Iteration {NN} Analysis

## Metrics Summary
| Metric | Baseline | Previous | Current | Target | Status |
|--------|----------|----------|---------|--------|--------|
| Lighthouse Perf | 72 | 72 | 72 | 90 | 🔴 |
| Lighthouse A11y | 85 | 85 | 85 | 98 | 🔴 |
| pa11y errors | 12 | 12 | 12 | 0 | 🔴 |
| axe violations | 8 | 8 | 8 | 0 | 🔴 |

## New Issues Found
- None (or list)

## Issues Ready for Fix
1. ISSUE-002 (contrast) - Effort: Low, Impact: High
2. ISSUE-001 (skip link) - Effort: Medium, Impact: High
3. ...

## Blocked Issues
- None (or list with reason)

## Recommendation for This Iteration
Fix ISSUE-002 (color contrast) - highest impact/effort ratio.
```

**Output**:
- Updated `02_orient/issue_catalog.md`
- `02_orient/iteration_{NN}_analysis.md`
- Updated `02_orient/priority_matrix.md`

---

#### DECIDE (Iteration {NN})

**Objective**: Select one focused fix, plan implementation

**Create** `03_decide/iteration_{NN}_plan.md`:

```markdown
# Iteration {NN} Fix Plan

## Target Issue
**ISSUE-002**: Low color contrast on secondary text

## Rationale for Selection
- Highest impact/effort ratio
- Affects accessibility score (major category)
- Simple CSS change, low risk
- No dependencies on other fixes

## Implementation Plan

### Change Description
Update `--ifm-color-emphasis-700` to meet WCAG AA contrast ratio.

### Files to Modify
1. `src/css/custom.css`

### Exact Change
```css
/* Before */
--ifm-color-emphasis-700: #718096;

/* After */
--ifm-color-emphasis-700: #4a5568;
```

### Pre-Implementation Test
```bash
# Run WAVE/axe, expect contrast errors
npx @axe-core/cli http://localhost:3000 | grep -i contrast
# Expected: violations found
```

### Post-Implementation Test
```bash
# Run WAVE/axe, expect NO contrast errors
npx @axe-core/cli http://localhost:3000 | grep -i contrast
# Expected: no violations
```

### Rollback Plan
```bash
git checkout src/css/custom.css
```

### Risk Assessment
- Risk Level: Low
- Potential Side Effects: Slightly darker secondary text
- Mitigation: Visual review after change

## Acceptance Criteria
- [ ] WAVE contrast errors = 0
- [ ] axe-core contrast violations = 0
- [ ] Visual review: text remains readable and aesthetically pleasing
```

**Output**:
- `03_decide/iteration_{NN}_plan.md`
- Updated `03_decide/fix_queue.md`

---

#### ACT (Iteration {NN})

**Objective**: Implement, verify, document

**Create** `04_act/iteration_{NN}/`:

```bash
mkdir -p audit_modern_slick/04_act/iteration_${ITER}
```

**Step 1: Capture Before Metrics**
```bash
# Record specific metrics relevant to this fix
cat > 04_act/iteration_${ITER}/before_metrics.json << EOF
{
  "timestamp": "$(date -Iseconds)",
  "lighthouse_accessibility": 85,
  "axe_contrast_violations": 3,
  "wave_contrast_errors": 3
}
EOF
```

**Step 2: Run Pre-Fix Test (Must Fail)**
```bash
# This should report violations
npx @axe-core/cli http://localhost:3000 --tags wcag2aa | tee 04_act/iteration_${ITER}/pre_fix_test.log
# Verify: "3 violations found" or similar
```

**Step 3: Implement the Change**
```bash
# Make the change
# Record the diff
git diff src/css/custom.css > 04_act/iteration_${ITER}/changes.diff

# List modified files
echo "src/css/custom.css" > 04_act/iteration_${ITER}/files_modified.txt
```

**Step 4: Rebuild and Verify**
```bash
npm run build
npm run serve &
SERVER_PID=$!
sleep 5

# Run post-fix test (Must Pass)
npx @axe-core/cli http://localhost:3000 --tags wcag2aa | tee 04_act/iteration_${ITER}/post_fix_test.log
# Verify: "0 violations found"

# Capture after metrics
cat > 04_act/iteration_${ITER}/after_metrics.json << EOF
{
  "timestamp": "$(date -Iseconds)",
  "lighthouse_accessibility": 89,
  "axe_contrast_violations": 0,
  "wave_contrast_errors": 0
}
EOF

kill $SERVER_PID
```

**Step 5: Regression Check**
```bash
# Run full audit suite to check for regressions
# Compare key metrics against previous iteration
```

**Step 6: Document Results** (`04_act/iteration_{NN}/verification.md`):

```markdown
# Iteration {NN} Verification Report

## Target Issue
ISSUE-002: Low color contrast on secondary text

## Change Applied
```diff
- --ifm-color-emphasis-700: #718096;
+ --ifm-color-emphasis-700: #4a5568;
```

## Test Results
| Test | Expected | Actual | Status |
|------|----------|--------|--------|
| Pre-fix axe contrast | Violations > 0 | 3 violations | ✅ |
| Post-fix axe contrast | Violations = 0 | 0 violations | ✅ |
| Post-fix WAVE contrast | Errors = 0 | 0 errors | ✅ |
| Visual review | Text readable | Confirmed | ✅ |
| Regression: Lighthouse perf | >= 72 | 73 | ✅ |

## Metrics Change
| Metric | Before | After | Delta |
|--------|--------|-------|-------|
| Lighthouse A11y | 85 | 89 | +4 |
| axe violations | 3 | 0 | -3 |

## Issue Status Update
ISSUE-002: open → **fixed**

## Regression Test Added
```javascript
// tests/accessibility.spec.js
test('contrast ratio meets WCAG AA', async () => {
  const results = await axe(page);
  const contrastViolations = results.violations.filter(v => v.id === 'color-contrast');
  expect(contrastViolations).toHaveLength(0);
});
```

## Commit
```bash
git add src/css/custom.css
git commit -m "fix(a11y): improve secondary text contrast to meet WCAG AA

- Update --ifm-color-emphasis-700 from #718096 to #4a5568
- Fixes contrast ratio from 3.2:1 to 5.1:1
- Resolves ISSUE-002

Tested: axe-core, WAVE, visual inspection
"
```
```

**Output**:
- `04_act/iteration_{NN}/` fully populated
- Issue status updated in catalog
- Code committed (or ready to commit)
- Regression test added to `05_regression/tests/`

---

### Progress Tracking

Update after each iteration:

**`00_iteration_log.md`**:
```markdown
# Iteration Log

| Iter | Date | Issue Fixed | Key Metric Change | Status |
|------|------|-------------|-------------------|--------|
| 01 | 2024-01-15 | ISSUE-002 (contrast) | A11y: 85→89 | ✅ |
| 02 | 2024-01-15 | ISSUE-001 (skip link) | A11y: 89→92 | ✅ |
| 03 | 2024-01-15 | ISSUE-005 (image alt) | A11y: 92→94 | ✅ |
| ... | ... | ... | ... | ... |
| 30 | 2024-01-17 | ISSUE-028 (CLS) | Perf: 88→91 | ✅ |
```

**`06_reports/progress_chart.md`**:
```markdown
# Progress Over Iterations

## Lighthouse Scores
```
Performance:    ████████░░ 72 → 91
Accessibility:  █████████░ 85 → 98
Best Practices: █████████░ 88 → 95
SEO:            █████████░ 90 → 96
```

## Issues
```
Found:    ████████████████████ 45
Fixed:    ██████████████████░░ 42
Deferred: ██░░░░░░░░░░░░░░░░░░ 3
```
```

---

## Improvement Categories & Typical Fixes

Use this reference to guide your fixes:

### Performance
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Large images | Add `loading="lazy"`, use WebP, resize | Low |
| Unoptimized fonts | Subset fonts, use `font-display: swap` | Low |
| Render-blocking CSS | Inline critical CSS, defer non-critical | Medium |
| Large JS bundles | Code split, tree shake, lazy load | Medium |
| No caching headers | Configure `docusaurus.config.ts` headers | Low |
| CLS from images | Add explicit width/height | Low |
| CLS from fonts | Font preload, `font-display: optional` | Low |

### Accessibility
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Missing skip link | Swizzle Layout, add skip link | Medium |
| Low contrast | Adjust CSS custom properties | Low |
| Missing alt text | Add alt to all images | Low |
| Missing form labels | Add `<label>` elements | Low |
| Missing ARIA | Add appropriate ARIA attributes | Medium |
| Focus not visible | Add `:focus-visible` styles | Low |
| Keyboard traps | Fix event handlers | Medium |

### Typography
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Inconsistent scale | Define modular scale in CSS | Low |
| Poor line height | Set `line-height: 1.5+` | Low |
| Too wide paragraphs | Set `max-width: 65ch` | Low |
| Inconsistent weights | Limit to 2-3 weights | Low |

### Spacing
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Inconsistent spacing | Establish 8px grid system | Medium |
| Cramped layout | Increase padding/margins | Low |
| Poor grouping | Use whitespace to group related items | Low |

### Navigation
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Current page not indicated | Add active state styling | Low |
| Poor mobile nav | Improve hamburger menu UX | Medium |
| Missing breadcrumbs | Enable in docusaurus.config.ts | Low |
| Search not prominent | Restyle search component | Medium |

### Responsive
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Horizontal scroll | Fix overflow, use responsive units | Medium |
| Small touch targets | Increase button/link size | Low |
| Text too small on mobile | Use responsive font sizes | Low |
| Layout breaks | Adjust media query breakpoints | Medium |

### SEO
| Issue | Typical Fix | Effort |
|-------|-------------|--------|
| Missing meta description | Add to frontmatter/config | Low |
| Duplicate titles | Ensure unique titles per page | Low |
| Missing OG tags | Configure in docusaurus.config.ts | Low |
| Poor heading hierarchy | Fix heading structure | Low |

---

## Minimum 30 Iteration Requirement

You **must** complete at least 30 iterations. If you run out of obvious issues before iteration 30, focus on:

1. **Polish and refinement**: Micro-improvements to spacing, alignment, typography
2. **Edge cases**: Test more devices, network conditions, browsers
3. **Content quality**: Improve error messages, loading states, empty states
4. **Performance optimization**: Even if >90, push higher
5. **Documentation**: Improve code comments, add design system documentation
6. **Testing**: Add more comprehensive regression tests
7. **Future-proofing**: Add safeguards against potential issues

Each iteration must still follow the full OODA protocol and produce artifacts.

---

## Final Deliverable

After completing 30+ iterations, create `06_reports/final_report.md`:

```markdown
# Modern Slick Audit - Final Report

## Executive Summary
- **Total Iterations**: {N}
- **Issues Found**: {X}
- **Issues Fixed**: {Y}
- **Issues Deferred**: {Z}
- **Final Status**: {PASS/PARTIAL/FAIL}

## Final Metrics
| Metric | Baseline | Final | Target | Status |
|--------|----------|-------|--------|--------|
| Lighthouse Performance | 72 | 92 | 90 | ✅ |
| Lighthouse Accessibility | 85 | 98 | 98 | ✅ |
| Lighthouse Best Practices | 88 | 96 | 95 | ✅ |
| Lighthouse SEO | 90 | 97 | 95 | ✅ |
| pa11y errors | 12 | 0 | 0 | ✅ |
| axe violations | 8 | 0 | 0 | ✅ |

## Key Improvements Made
1. **Accessibility**: Added skip link, fixed all contrast issues, improved keyboard navigation
2. **Performance**: Optimized images, reduced CLS, improved LCP
3. **Typography**: Established consistent modular scale
4. **Spacing**: Implemented 8px grid system
5. **Navigation**: Improved mobile menu, added active states
6. ...

## Deferred Items
| Issue | Reason | Recommendation |
|-------|--------|----------------|
| ISSUE-042 | Requires backend changes | Track in backlog |

## Regression Suite
```bash
# Run all tests
cd audit_modern_slick/05_regression
./run_all.sh

# Expected output: All tests pass
```

## Maintenance Recommendations
1. Run Lighthouse on every PR (add to CI)
2. Run axe-core on every PR (add to CI)
3. Review accessibility quarterly
4. Update baseline screenshots after intentional design changes

## Files Modified (Cumulative)
- `docusaurus.config.ts`
- `src/css/custom.css`
- `src/components/HomepageFeatures/index.tsx`
- ...

## Appendix: All Iteration Summaries
[Link to 00_iteration_log.md]
```

---

## Quick Reference Commands

```bash
# Start fresh audit
mkdir -p audit_modern_slick && cd audit_modern_slick

# Build site
cd ${REPO_ROOT}/website && npm run build

# Serve site
npm run serve

# Lighthouse (desktop)
npx lighthouse http://localhost:3000 --output=json --output=html --preset=desktop

# Lighthouse (mobile)
npx lighthouse http://localhost:3000 --output=json --output=html --preset=perf

# pa11y
npx pa11y http://localhost:3000 --reporter json

# axe-core
npx @axe-core/cli http://localhost:3000

# Screenshot (Playwright)
npx playwright screenshot http://localhost:3000 --viewport-size=1280,800 screenshot.png

# Check contrast (CLI)
npx color-contrast-checker "#4a5568" "#ffffff"
```

---

**BEGIN ITERATION 01 NOW.**