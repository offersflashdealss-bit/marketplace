# 🚀 Chromatic Setup - Get Your Project Token

## Current Status: ✅ Ready for Token Setup

Chromatic is properly installed and working! You just need to create a project and get your token.

## 📋 **IMMEDIATE NEXT STEPS:**

### Step 1: Create Chromatic Account & Project
1. **Visit**: https://www.chromatic.com/start
2. **Sign in** with your GitHub account (recommended) or email
3. **Create a new project** for your Marketplace application
4. **Copy the project token** that appears after project creation

### Step 2: Set Your Project Token
Choose one of these methods:

#### Option A: Environment Variable (Recommended)
```bash
# Windows PowerShell
$env:CHROMATIC_PROJECT_TOKEN = "your-token-here"
npm run chromatic

# Windows Command Prompt  
set CHROMATIC_PROJECT_TOKEN=your-token-here
npm run chromatic
```

#### Option B: Command Line Parameter
```bash
npm run chromatic -- --project-token=your-token-here
```

#### Option C: Update Package.json Script
```json
{
  "scripts": {
    "chromatic": "chromatic --project-token=your-token-here --exit-zero-on-changes"
  }
}
```

### Step 3: Run Your First Visual Test
```bash
npm run chromatic
```

## 🎯 **What Will Happen Next:**

1. **Screenshot Capture**: Chromatic will capture screenshots of all 10 EnhancedBuyBox story variations
2. **Multi-breakpoint Testing**: Each story will be captured at Mobile (390px), Tablet (1024px), and Desktop (1440px)
3. **Baseline Creation**: Since this is your first run, all screenshots will become your approved baselines
4. **Dashboard Link**: You'll get a link to review all captured screenshots

## 📊 **Expected Results:**

| Component | Stories | Breakpoints | Total Screenshots |
|-----------|---------|-------------|-------------------|
| EnhancedBuyBox | 10 variations | 3 sizes each | 30 screenshots |

Stories that will be captured:
- ✅ Default (with savings)
- ✅ HighStock
- ✅ OutOfStock  
- ✅ RegularPrice
- ✅ LowStock
- ✅ EuropeanPricing
- ✅ MinimalBuyBox
- ✅ LoadingStates
- ✅ LongProductName
- ✅ LuxuryPricing

## 🔗 **Quick Links:**

- **Create Project**: https://www.chromatic.com/start
- **Documentation**: https://www.chromatic.com/docs/quickstart/
- **Local Storybook**: http://localhost:6006/ (verify stories work first)

## ⚡ **Pro Tips:**

1. **GitHub Integration**: Connect your GitHub repo for automatic PR checks
2. **Team Access**: Invite team members after project creation
3. **Baseline Review**: Take time to carefully review and approve your first baselines
4. **CI Integration**: Set up automated testing in your deployment pipeline

---

**Once you have your token, run `npm run chromatic` and you'll see your first visual baselines being created!** 🎉