# EnhancedBuyBox Visual Testing Workflow with Chromatic

## Overview
This guide establishes a systematic approach to testing the `EnhancedBuyBox` component using Chromatic for visual regression testing, ensuring pixel-perfect consistency across all states and breakpoints.

## Prerequisites
- Storybook configured in your project ✅
- Chromatic integration set up ✅
- Stories created for all component states

## Testing Strategy

### 1. Component Coverage Matrix

| State | Desktop (1440px) | Tablet (1024px) | Mobile (390px) | Status |
|-------|------------------|-----------------|----------------|---------|
| Default (with savings) | ✅ | ✅ | ✅ | Baseline needed |
| Out of stock | ✅ | ✅ | ✅ | Baseline needed |
| Low stock (≤5 items) | ✅ | ✅ | ✅ | Baseline needed |
| High stock (>5 items) | ✅ | ✅ | ✅ | Baseline needed |
| No discount pricing | ✅ | ✅ | ✅ | Baseline needed |
| Different currencies | ✅ | ✅ | ✅ | Baseline needed |
| Long product names | ✅ | ✅ | ✅ | Baseline needed |
| Loading states | ✅ | ✅ | ✅ | Baseline needed |

### 2. Critical Test Scenarios

#### Visual Consistency Tests
- [ ] Typography scales correctly across breakpoints
- [ ] Spacing remains proportional on all screen sizes
- [ ] Color contrast meets accessibility standards
- [ ] Interactive states (hover, focus, disabled) render correctly
- [ ] Currency formatting displays properly for USD, EUR, GBP
- [ ] Price calculations and savings display accurately

#### Layout Integrity Tests
- [ ] Content doesn't overflow containers at any breakpoint
- [ ] Button groups maintain alignment
- [ ] Quantity selector functions at all sizes
- [ ] Payment options section renders cleanly
- [ ] Trust indicators remain readable and properly spaced

#### Edge Case Handling
- [ ] Very long product names wrap gracefully
- [ ] Large price numbers (6+ digits) format correctly
- [ ] Zero stock scenarios disable interactions properly
- [ ] Missing optional props don't break layout

## Workflow Steps

### Step 1: Run Initial Storybook Build
```bash
npm run storybook
```
Verify all stories load without errors and display expected content.

### Step 2: Generate Chromatic Baselines
```bash
npm run chromatic
```
This will:
- Capture screenshots of all stories across defined viewports
- Upload them to Chromatic dashboard
- Create initial baselines for comparison

### Step 3: Review and Approve Baselines
1. Open Chromatic dashboard link from terminal output
2. Review each captured story for accuracy
3. **Critical**: Only approve screenshots that match your design intent exactly
4. Reject any that show layout issues, wrong colors, or spacing problems

### Step 4: Establish Change Detection Workflow
```bash
# Before making any changes, create a feature branch
git checkout -b feature/buybox-improvements

# Make your changes to EnhancedBuyBox.tsx
# Then run visual tests
npm run chromatic

# Review changes in Chromatic dashboard
# Approve only intentional visual changes
# Reject any unintended regressions
```

### Step 5: Set Up Automated Checks
Add to your GitHub Actions or CI pipeline:
```yaml
- name: Run Chromatic
  uses: chromaui/action@v1
  with:
    token: ${{ secrets.GITHUB_TOKEN }}
    projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
    onlyChanged: true # Only test changed stories
    exitOnceUploaded: true # Don't wait for approval in CI
```

## Quality Gates

### Before Merging Any PR:
1. ✅ All Chromatic tests pass (no unintended changes)
2. ✅ New features have corresponding stories
3. ✅ Stories cover edge cases and error states
4. ✅ Manual cross-browser testing on Chrome, Safari, Firefox
5. ✅ Accessibility audit passes (color contrast, keyboard navigation)

### Monthly Maintenance:
1. 📅 Review and update baselines if design system changes
2. 📅 Add new stories for any discovered edge cases
3. 📅 Audit story coverage against actual product usage
4. 📅 Performance check: ensure component renders within 100ms

## Troubleshooting Common Issues

### Stories Not Capturing Correctly
- Check that component props match expected types
- Verify all required dependencies are imported
- Ensure Chromatic configuration includes all necessary viewports

### False Positives in Visual Diffs
- Fonts not loading consistently: Add font preloading
- Animations causing flicker: Add `chromatic: { pauseAnimationAtEnd: true }`
- Dynamic content: Mock time-sensitive data in stories

### Performance Issues
- Large story file: Split into multiple story files by feature area
- Slow builds: Use `onlyChanged: true` in Chromatic config
- Memory issues: Limit concurrent browser instances

## Success Metrics

### Quality Indicators:
- 🎯 Zero unintended visual regressions in production
- 🎯 95%+ story coverage of component states
- 🎯 Sub-30 second visual testing feedback loop
- 🎯 100% designer sign-off on approved baselines

### Process Indicators:
- 📊 Visual testing integrated into every PR
- 📊 Developers can run tests locally before pushing
- 📊 Clear escalation path for design changes
- 📊 Documentation stays up-to-date with component changes

## Next Steps
1. Install missing Storybook dependencies
2. Run initial story generation
3. Capture and approve baselines
4. Integrate into development workflow
5. Set up automated CI checks

---

*This workflow ensures every visual change is intentional, reviewed, and approved before reaching users.*