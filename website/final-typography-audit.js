const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function finalVisualAudit() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  
  // Pages to audit
  const pages = [
    'http://localhost:3000/agentic_platform_reference/',
    'http://localhost:3000/agentic_platform_reference/docs/intro',
    'http://localhost:3000/agentic_platform_reference/docs/needs/overview',
    'http://localhost:3000/agentic_platform_reference/docs/concepts/what-is-agentic-platform',
    'http://localhost:3000/agentic_platform_reference/docs/implementation/data-first-approach'
  ];
  
  // Viewports to test
  const viewports = [
    { width: 375, height: 667, name: 'mobile-small' },    // iPhone SE
    { width: 414, height: 896, name: 'mobile-large' },    // iPhone 11 Pro
    { width: 768, height: 1024, name: 'tablet' },        // iPad
    { width: 1024, height: 768, name: 'desktop' },       // Standard desktop
    { width: 1440, height: 900, name: 'desktop-large' }  // Large desktop
  ];
  
  const screenshots = [];
  
  console.log('Starting final visual audit for typography improvements...');
  console.log('Pages to audit:', pages.length);
  console.log('Viewports to test:', viewports.length);
  
  for (let i = 0; i < pages.length; i++) {
    const pageUrl = pages[i];
    const pageName = pageUrl.split('/').pop() || 'home';
    
    for (let j = 0; j < viewports.length; j++) {
      const viewport = viewports[j];
      
      try {
        const page = await context.newPage();
        await page.setViewport(viewport);
        await page.goto(pageUrl, { waitUntil: 'networkidle' });
        
        // Wait for content to load
        await page.waitForTimeout(2000);
        
        // Take screenshot
        const screenshotPath = path.join(__dirname, `final-audit-${pageName}-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
        
        screenshots.push({
          page: pageName,
          viewport: viewport.name,
          path: screenshotPath,
          url: pageUrl
        });
        
        console.log(`✅ Screenshot taken: ${pageName} - ${viewport.name}`);
        
        await page.close();
      } catch (error) {
        console.error(`❌ Error taking screenshot for ${pageName} - ${viewport.name}:`, error.message);
      }
    }
  }
  
  await browser.close();
  
  // Generate audit report
  const report = {
    timestamp: new Date().toISOString(),
    totalScreenshots: screenshots.length,
    screenshots: screenshots,
    improvements: [
      'Body text optimization (1.125rem, 1.75 line height)',
      'Heading hierarchy enhancement with decorative elements',
      'Font weight consistency system',
      'Text contrast optimization for WCAG AA compliance',
      'Responsive typography across 4 breakpoints',
      'Consistent spacing system (spacing-unit)',
      'Visual hierarchy classes (emphasis levels, color hierarchy)',
      'Readability improvements for long text blocks',
      'Typography polish and fine-tuning',
      'Final typography audit and verification'
    ],
    recommendations: [
      'Verify text contrast meets WCAG AA standards',
      'Check typography consistency across all pages',
      'Test readability on different devices',
      'Validate responsive typography behavior',
      'Ensure proper text flow and hyphenation'
    ]
  };
  
  // Save report
  const reportPath = path.join(__dirname, 'final-typography-audit-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  
  console.log('\n📊 Final Typography Audit Report:');
  console.log(`Total screenshots captured: ${report.totalScreenshots}`);
  console.log(`Improvements implemented: ${report.improvements.length}`);
  console.log(`Recommendations: ${report.recommendations.length}`);
  console.log(`Report saved to: ${reportPath}`);
  
  return report;
}

finalVisualAudit().catch(console.error);