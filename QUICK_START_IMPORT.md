# 🚀 Quick Start: Import Products & Reviews

## What You'll Import

- ✅ 8 luxury watch products (from `products-import.csv`)
- ✅ 31 customer reviews with photos (from `reviews-import.csv`)

## Prerequisites

1. ✅ Make sure Convex is running: `npx convex dev`
2. ✅ CSV files are in the project root folder

## Import Steps (Takes ~2 minutes)

### Option 1: Automated Script (EASIEST ⭐)

```powershell
# Step 1: Navigate to project
cd c:\Users\saiwo\OneDrive\Documents\Marketplace

# Step 2: Run import script
node scripts/import-from-csv.js
```

**Expected output:**

```
🚀 Starting CSV Import Process...
✅ Successfully imported 8 products
✅ Successfully imported 31 reviews
🎉 Import Complete!
```

---

### Option 2: Using Convex Dashboard

1. **Open Dashboard:** https://dashboard.convex.dev/d/modest-sparrow-2

2. **Import Products:**
   - Go to "Data" tab
   - Click "Import"
   - Select `products-import.csv`
   - Confirm import

3. **Import Reviews:**
   - Click "Import" again
   - Select `reviews-import.csv`
   - Confirm import

---

## Verify Import

### Check in Dashboard

1. Visit: https://dashboard.convex.dev/d/modest-sparrow-2
2. Click "Data" → `products` table → Should show 8 products
3. Click "Data" → `reviews` table → Should show 31 reviews

### Check on Website

```powershell
npm run dev
```

Then visit:

- http://localhost:3000/home - See all products
- http://localhost:3000/product/chronox-pro-automatic - See product with reviews

---

## Troubleshooting

### ❌ Error: "Cannot find module 'csv-parser'"

**Solution:** The script doesn't use csv-parser, it has a built-in parser. This error shouldn't occur.

### ❌ Error: "Convex API error"

**Solution:** Make sure Convex is running:

```powershell
npx convex dev
```

### ❌ Error: "Product not found for slug"

**Solution:** Products must be imported before reviews. The script does this automatically.

### ❌ Images don't display

**Solution:** Images use paths like `/products/chronox-pro-1.jpg`. You need to either:

- Place actual images in `public/products/` folder, OR
- Update CSV to use external URLs (Unsplash, etc.)

---

## What About Images?

Your CSV files reference local paths like:

- `/products/chronox-pro-1.jpg`
- `/reviews/chronox-pro-review-1.jpg`
- `/avatars/avatar-1.jpg`

These need to exist in your `public/` folder:

```
public/
  products/
    chronox-pro-1.jpg
    chronox-pro-2.jpg
    aeromax-diver-1.jpg
    ... (and so on)
  reviews/
    chronox-pro-review-1.jpg
    ... (and so on)
  avatars/
    avatar-1.jpg
    avatar-2.jpg
    ... (and so on)
```

**If you don't have these images yet:**

1. The import will still work (products will be added)
2. Images will show as broken links
3. You can update them later via the admin panel

---

## After Import

### Next Steps:

1. ✅ Verify data in Convex Dashboard
2. ✅ Test your website at `http://localhost:3000/home`
3. ✅ Add your own images to `public/` folder
4. ✅ Start customizing your marketplace!

### Add More Products:

- Use Admin Panel: http://localhost:3000/admin
- Or use Convex Dashboard to add manually

---

## Need Help?

Read the full guide: [IMPORT_GUIDE.md](./IMPORT_GUIDE.md)

---

**Total Time:** ~2 minutes
**Result:** Fully populated marketplace ready to use! 🎉
