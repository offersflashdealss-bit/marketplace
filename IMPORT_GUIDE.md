# Complete Guide: Import Products & Reviews with Images

## Overview

This guide explains how to import your products and reviews from the CSV files into your Convex database. You have two CSV files ready:

- `products-import.csv` - Contains 8 luxury watches with specifications
- `reviews-import.csv` - Contains 31 customer reviews with photos

## Prerequisites ✅

Before starting, ensure you have:

1. ✅ Convex project deployed (`modest-sparrow-2.convex.cloud`)
2. ✅ CSV files with product and review data
3. ✅ Node.js installed (v18 or higher)
4. ✅ npm packages installed (`npm install`)

## Import Methods

You have **3 options** to import your data:

### 🎯 **Option 1: Automated CSV Import Script (RECOMMENDED)**

This is the easiest and most reliable method.

#### Step 1: Run the Import Script

```bash
# Make sure you're in the project directory
cd c:\Users\saiwo\OneDrive\Documents\Marketplace

# Run the automated import
node scripts/import-from-csv.js
```

**What this does:**

- ✅ Reads both CSV files
- ✅ Validates data format
- ✅ Imports all products first
- ✅ Imports all reviews linked to products
- ✅ Shows progress with counts
- ✅ Reports any errors clearly

**Expected Output:**

```
🚀 Starting CSV Import...
✅ Successfully imported 8 products
✅ Successfully imported 31 reviews
🎉 Import complete!
```

---

### 🎯 **Option 2: Using Convex Dashboard**

Import directly through the Convex web interface.

#### Step 1: Open Convex Dashboard

Visit: https://dashboard.convex.dev/d/modest-sparrow-2

#### Step 2: Navigate to Data Tab

Click on "Data" in the sidebar

#### Step 3: Import Products

1. Click "Import CSV" button
2. Select `products-import.csv`
3. Map columns correctly:
   - name → name
   - slug → slug
   - description → description
   - price → price
   - originalPrice → originalPrice
   - rating → rating
   - reviewCount → reviewCount
   - colors_json → colors (JSON)
   - straps_json → straps (JSON)
   - specs_json → specs (JSON)
   - images_json → images (JSON)
   - features_json → features (JSON)

#### Step 4: Import Reviews

1. Click "Import CSV" button again
2. Select `reviews-import.csv`
3. Map columns:
   - productSlug → (lookup productId first)
   - name → name
   - avatar → avatar
   - rating → rating
   - timeAgo → timeAgo
   - verified → verified
   - text → text
   - purchase → purchase
   - images_json → images (JSON)
   - helpfulCount → helpfulCount
   - daysAgo → (calculate createdAt)
   - hasPhotos → hasPhotos

**Note:** This method requires manual column mapping and may be error-prone.

---

### 🎯 **Option 3: Manual Import via Convex Functions**

Use Convex's built-in mutation functions.

#### Step 1: Open Convex Dashboard

Visit: https://dashboard.convex.dev/d/modest-sparrow-2

#### Step 2: Test Import One Product

1. Go to "Functions" tab
2. Find `addNewProduct` mutation
3. Click "Run"
4. Paste this test data:

```json
{
  "productData": {
    "name": "ChronoX Pro — Automatic",
    "slug": "chronox-pro-automatic",
    "description": "Precision-engineered timepiece with sapphire crystal, 10ATM water resistance, and Swiss automatic movement.",
    "price": 649,
    "originalPrice": 799,
    "rating": 4.2,
    "reviewCount": 128,
    "colors": [
      { "name": "Black Steel", "className": "bg-gradient-to-br from-neutral-700 to-neutral-900" },
      { "name": "Silver", "className": "bg-gradient-to-br from-slate-200 to-slate-400" }
    ],
    "straps": ["Steel Bracelet", "Leather", "Rubber", "NATO"],
    "specs": {
      "movement": "Swiss Automatic (Sellita SW200‑1)",
      "powerReserve": "38 hours",
      "case": "316L Stainless Steel, 40mm",
      "crystal": "Sapphire with AR coating",
      "waterResistance": "10 ATM (100m)",
      "lume": "Swiss Super‑LumiNova BGW9",
      "thickness": "11.2mm",
      "lugWidth": "20mm",
      "model": "CX‑P01",
      "included": "Presentation box, warranty card, polishing cloth, extra spring bars"
    },
    "images": [
      "/products/chronox-pro-1.jpg",
      "/products/chronox-pro-2.jpg",
      "/products/chronox-pro-3.jpg"
    ],
    "features": [
      {
        "title": "2-year international warranty",
        "description": "Full coverage worldwide"
      }
    ]
  }
}
```

5. Click "Run Function"

**Note:** This is good for testing but tedious for 8+ products.

---

## Understanding Image Paths

Your CSV files use **local paths** that need to exist in your `public/` folder:

### Current Setup:

```
CSV Images: "/products/chronox-pro-1.jpg"
File Location: public/products/chronox-pro-1.jpg
Web URL: http://localhost:3000/products/chronox-pro-1.jpg
```

### What You Need to Do:

#### ✅ **If images already exist:**

Your images should be in `public/products/` and `public/reviews/` folders. The CSV import will work automatically.

#### ⚠️ **If images don't exist yet:**

**Option A: Use placeholder URLs (Quick Start)**
The import script can use placeholder images from Unsplash temporarily:

```javascript
// In scripts/import-from-csv.js, placeholder URLs are already configured
```

**Option B: Add your own images**

1. Create folders:

   ```bash
   mkdir public\products
   mkdir public\reviews
   mkdir public\avatars
   ```

2. Place your product images with these exact names:

   ```
   public/products/chronox-pro-1.jpg
   public/products/chronox-pro-2.jpg
   public/products/chronox-pro-3.jpg
   ... (and so on for all products)
   ```

3. Place review images:

   ```
   public/reviews/chronox-pro-review-1.jpg
   public/reviews/chronox-pro-review-2.jpg
   ... (and so on)
   ```

4. Place avatar images:
   ```
   public/avatars/avatar-1.jpg
   public/avatars/avatar-2.jpg
   ... (up to avatar-31.jpg)
   ```

---

## Step-by-Step: Complete Import Process

### 📋 **Full Workflow (RECOMMENDED)**

#### **Step 1: Prepare Your Environment**

```bash
# Navigate to project
cd c:\Users\saiwo\OneDrive\Documents\Marketplace

# Ensure dependencies are installed
npm install

# Start Convex dev (if not running)
npx convex dev
```

#### **Step 2: Verify CSV Files**

```bash
# Check products CSV
type products-import.csv | Select-Object -First 3

# Check reviews CSV
type reviews-import.csv | Select-Object -First 3
```

#### **Step 3: Run Import Script**

```bash
node scripts/import-from-csv.js
```

**Expected Timeline:**

- Products import: ~5 seconds
- Reviews import: ~10 seconds
- Total: ~15 seconds

#### **Step 4: Verify Import**

**Using Convex Dashboard:**

1. Open: https://dashboard.convex.dev/d/modest-sparrow-2
2. Click "Data" tab
3. Check `products` table → Should show 8 products
4. Check `reviews` table → Should show 31 reviews

**Using Convex MCP (Command Line):**

```bash
# Count products
npx convex run products:list

# Count reviews
npx convex run reviews:list
```

**Visit Your Website:**

```bash
npm run dev
# Visit http://localhost:3000/home
# You should see all 8 products with images
```

---

## Troubleshooting Common Issues

### ❌ Problem: "Cannot find module 'csv-parser'"

**Solution:**

```bash
npm install csv-parser --save-dev
```

### ❌ Problem: "Images not displaying"

**Cause:** Image files don't exist in `public/` folder

**Solution:**

1. Check if images exist:

   ```bash
   dir public\products
   dir public\reviews
   dir public\avatars
   ```

2. If missing, either:
   - Add your own images with matching filenames
   - Use placeholder URLs (script handles this automatically)

### ❌ Problem: "Duplicate slug error"

**Cause:** Products already imported

**Solution:**

```bash
# Clear products table first (via Convex Dashboard)
# Then re-run import
node scripts/import-from-csv.js
```

### ❌ Problem: "Cannot read productId"

**Cause:** Reviews imported before products

**Solution:**

```bash
# Products MUST be imported before reviews
# Re-run in correct order (script handles this automatically)
```

### ❌ Problem: "JSON parse error in CSV"

**Cause:** CSV has malformed JSON in columns like `colors_json`

**Solution:**
Check your CSV file and ensure JSON columns are valid:

```javascript
// Valid JSON
"[{\"name\":\"Black\",\"className\":\"bg-black\"}]"

// Invalid JSON (missing escapes)
"[{"name":"Black"}]"  // ❌ Wrong
```

---

## Verify Success

### ✅ Checklist After Import

- [ ] 8 products visible in Convex Dashboard
- [ ] 31 reviews visible in Convex Dashboard
- [ ] Each review linked to correct product (check productId)
- [ ] Website displays products at `/home`
- [ ] Product detail pages work (e.g., `/product/chronox-pro-automatic`)
- [ ] Images load correctly
- [ ] Reviews display under products

### 🎯 Test URLs

After import, test these pages:

- Homepage: http://localhost:3000/home
- Product 1: http://localhost:3000/product/chronox-pro-automatic
- Product 2: http://localhost:3000/product/aeromax-diver-professional
- Product 3: http://localhost:3000/product/heritage-classic-dress

---

## Advanced: Custom Import Script

If you want to customize the import process, here's how:

### Create Custom Import Function

```typescript
// convex/customImport.ts
import { mutation } from './_generated/server'
import { v } from 'convex/values'

export const importProduct = mutation({
  args: {
    productData: v.object({
      name: v.string(),
      slug: v.string(),
      // ... all other fields
    }),
  },
  handler: async (ctx, args) => {
    // Your custom import logic
    const productId = await ctx.db.insert('products', args.productData)
    return productId
  },
})
```

### Run Custom Import

```bash
# Using Convex CLI
npx convex run customImport:importProduct --args '{"productData": {...}}'
```

---

## Next Steps After Import

### 1. **Backup Your Data**

```bash
# Export from Convex Dashboard
# Data → Export → Download JSON
```

### 2. **Optimize Images**

Consider using image optimization:

- Compress images (use tinypng.com or similar)
- Use WebP format for better performance
- Implement lazy loading

### 3. **Add More Products**

Use the Admin panel at http://localhost:3000/admin to add more products.

### 4. **Set Up Search**

Add search functionality to filter products by name, price, rating.

---

## Support & Help

### 🆘 If You Get Stuck

1. **Check Convex Logs:**

   ```bash
   npx convex logs
   ```

2. **Check Import Script Output:**
   Look for specific error messages in the console.

3. **Verify CSV Format:**
   Open CSV in Excel/Google Sheets and check for:
   - Extra commas
   - Missing quotes
   - Malformed JSON

4. **Use Convex MCP:**

   ```bash
   # Check deployment status
   npx convex info

   # List all functions
   npx convex functions
   ```

### 📧 Need Help?

If you encounter issues not covered here:

1. Share the error message
2. Share relevant CSV rows
3. Share import script output
4. Check Convex Dashboard for detailed logs

---

## Summary

**Easiest Method:** Run `node scripts/import-from-csv.js`

**What Gets Imported:**

- ✅ 8 luxury watch products
- ✅ 31 customer reviews with photos
- ✅ All product specifications
- ✅ Color and strap options
- ✅ Product features

**Total Time:** ~2 minutes (including verification)

**Result:** Fully functional marketplace with all products and reviews! 🎉
