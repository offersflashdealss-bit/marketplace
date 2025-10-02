#!/usr/bin/env node

/**
 * Chromatic Visual Testing Verification Script
 * 
 * This script verifies that all prerequisites are met for successful visual testing
 * and provides actionable feedback for any issues found.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔍 Verifying Chromatic Visual Testing Setup...\n');

const checks = [
  {
    name: 'Storybook Configuration',
    check: () => fs.existsSync('.storybook/main.ts'),
    fix: 'Storybook config is missing. Run: npx storybook@latest init'
  },
  {
    name: 'EnhancedBuyBox Stories',
    check: () => fs.existsSync('src/components/common/EnhancedBuyBox.stories.tsx'),
    fix: 'Stories file is missing. Create EnhancedBuyBox.stories.tsx'
  },
  {
    name: 'Chromatic Package',
    check: () => {
      try {
        const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        return pkg.devDependencies?.chromatic;
      } catch {
        return false;
      }
    },
    fix: 'Install Chromatic: npm install --save-dev chromatic'
  },
  {
    name: 'Storybook Scripts',
    check: () => {
      try {
        const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        return pkg.scripts?.storybook && pkg.scripts?.chromatic;
      } catch {
        return false;
      }
    },
    fix: 'Add scripts to package.json: "storybook": "storybook dev -p 6006", "chromatic": "chromatic --exit-zero-on-changes"'
  }
];

let allPassed = true;

checks.forEach(({ name, check, fix }) => {
  const passed = check();
  console.log(passed ? `✅ ${name}` : `❌ ${name}`);
  
  if (!passed) {
    console.log(`   Fix: ${fix}`);
    allPassed = false;
  }
});

console.log('\n' + '='.repeat(50));

if (allPassed) {
  console.log('🎉 All checks passed! You\'re ready for visual testing.');
  console.log('\nNext steps:');
  console.log('1. Start Storybook: npm run storybook');
  console.log('2. Verify stories load: http://localhost:6006/');
  console.log('3. Run Chromatic: npm run chromatic');
  console.log('4. Review and approve baselines in Chromatic dashboard');
} else {
  console.log('⚠️  Please fix the issues above before proceeding.');
}

console.log('\n📚 Documentation:');
console.log('• Documentation Hub: ./chromatic/README.md');
console.log('• Testing Workflow: ./chromatic/TESTING_PROCESS.md');
console.log('• Chromatic Workflow: ./chromatic/CHROMATIC_TESTING_WORKFLOW.md');
console.log('• Current Status: ./chromatic/STORYBOOK_LIVE_SUCCESS.md');
console.log('• Storybook: http://localhost:6006/');

// Check if Storybook is currently running
try {
  const response = execSync('netstat -an | findstr :6006', { encoding: 'utf8', stdio: 'pipe' });
  if (response.includes(':6006')) {
    console.log('\n🟢 Storybook is currently running at http://localhost:6006/');
  }
} catch {
  console.log('\n🔴 Storybook is not running. Start it with: npm run storybook');
}