/**
 * CSV Import Script for Products and Reviews
 *
 * This script imports data from CSV files into your Convex database.
 *
 * Usage:
 *   node scripts/import-from-csv.js
 *
 * Requirements:
 *   - products-import.csv in project root
 *   - reviews-import.csv in project root
 *   - Convex deployment running
 */

const fs = require('fs')
const path = require('path')

// Configuration
const CONVEX_DEPLOYMENT_URL = 'https://modest-sparrow-2.convex.cloud'
const PRODUCTS_CSV = path.join(__dirname, '..', 'products-import.csv')
const REVIEWS_CSV = path.join(__dirname, '..', 'reviews-import.csv')

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

// Simple CSV parser (handles JSON columns with commas)
function parseCSV(csvContent) {
  const lines = []
  let currentLine = ''
  let inQuotes = false

  for (let i = 0; i < csvContent.length; i++) {
    const char = csvContent[i]

    if (char === '"') {
      inQuotes = !inQuotes
      currentLine += char
    } else if (char === '\n' && !inQuotes) {
      if (currentLine.trim()) {
        lines.push(currentLine)
      }
      currentLine = ''
    } else {
      currentLine += char
    }
  }

  if (currentLine.trim()) {
    lines.push(currentLine)
  }

  return lines
}

function parseCsvRow(row) {
  const cells = []
  let currentCell = ''
  let inQuotes = false

  for (let i = 0; i < row.length; i++) {
    const char = row[i]

    if (char === '"') {
      if (inQuotes && row[i + 1] === '"') {
        // Escaped quote
        currentCell += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      cells.push(currentCell)
      currentCell = ''
    } else {
      currentCell += char
    }
  }

  cells.push(currentCell)
  return cells
}

// Parse product row from CSV
function parseProductRow(headers, values) {
  const row = {}
  headers.forEach((header, index) => {
    row[header] = values[index]
  })

  try {
    return {
      name: row.name,
      slug: row.slug,
      description: row.description,
      price: parseFloat(row.price),
      originalPrice: parseFloat(row.originalPrice),
      rating: parseFloat(row.rating),
      reviewCount: parseInt(row.reviewCount),
      colors: JSON.parse(row.colors_json),
      straps: JSON.parse(row.straps_json),
      specs: JSON.parse(row.specs_json),
      images: JSON.parse(row.images_json),
      features: JSON.parse(row.features_json),
    }
  } catch (error) {
    log(`❌ Error parsing product row: ${error.message}`, 'red')
    log(`   Row data: ${JSON.stringify(row)}`, 'yellow')
    throw error
  }
}

// Parse review row from CSV
function parseReviewRow(headers, values, productSlugToId) {
  const row = {}
  headers.forEach((header, index) => {
    row[header] = values[index]
  })

  try {
    const productId = productSlugToId[row.productSlug]
    if (!productId) {
      throw new Error(`Product not found for slug: ${row.productSlug}`)
    }

    const daysAgo = parseInt(row.daysAgo)
    const createdAt = Date.now() - daysAgo * 24 * 60 * 60 * 1000

    return {
      productId: productId,
      name: row.name,
      avatar: row.avatar,
      rating: parseInt(row.rating),
      timeAgo: row.timeAgo,
      verified: row.verified === 'true',
      text: row.text,
      purchase: row.purchase,
      images: JSON.parse(row.images_json),
      helpfulCount: parseInt(row.helpfulCount),
      createdAt: createdAt,
      hasPhotos: row.hasPhotos === 'true',
    }
  } catch (error) {
    log(`❌ Error parsing review row: ${error.message}`, 'red')
    log(`   Row data: ${JSON.stringify(row)}`, 'yellow')
    throw error
  }
}

// Call Convex mutation
async function callConvexMutation(functionPath, args) {
  try {
    const response = await fetch(`${CONVEX_DEPLOYMENT_URL}/api/mutation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        path: functionPath,
        args: args,
        format: 'json',
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP ${response.status}: ${errorText}`)
    }

    const result = await response.json()

    if (result.status === 'error') {
      throw new Error(result.errorMessage || 'Unknown error')
    }

    return result.value
  } catch (error) {
    throw new Error(`Convex API error: ${error.message}`)
  }
}

// Main import function
async function importData() {
  log('\n🚀 Starting CSV Import Process...', 'cyan')
  log('═'.repeat(60), 'cyan')

  // Step 1: Check if CSV files exist
  log('\n📋 Step 1: Checking CSV files...', 'blue')

  if (!fs.existsSync(PRODUCTS_CSV)) {
    log(`❌ Products CSV not found: ${PRODUCTS_CSV}`, 'red')
    process.exit(1)
  }
  log(`   ✓ Found products CSV`, 'green')

  if (!fs.existsSync(REVIEWS_CSV)) {
    log(`❌ Reviews CSV not found: ${REVIEWS_CSV}`, 'red')
    process.exit(1)
  }
  log(`   ✓ Found reviews CSV`, 'green')

  // Step 2: Read and parse products CSV
  log('\n📦 Step 2: Reading products CSV...', 'blue')

  const productsContent = fs.readFileSync(PRODUCTS_CSV, 'utf-8')
  const productsLines = parseCSV(productsContent)

  if (productsLines.length < 2) {
    log('❌ Products CSV is empty or has no data rows', 'red')
    process.exit(1)
  }

  const productHeaders = parseCsvRow(productsLines[0])
  const productRows = productsLines.slice(1)

  log(`   ✓ Found ${productRows.length} products to import`, 'green')

  // Step 3: Import products
  log('\n⬆️  Step 3: Importing products to Convex...', 'blue')

  const productSlugToId = {}
  let productSuccessCount = 0
  let productErrorCount = 0

  for (let i = 0; i < productRows.length; i++) {
    const values = parseCsvRow(productRows[i])
    const productData = parseProductRow(productHeaders, values)

    try {
      log(`   [${i + 1}/${productRows.length}] Importing: ${productData.name}...`, 'yellow')

      const result = await callConvexMutation('addNewProduct:addNewProduct', {
        productData: productData,
      })

      productSlugToId[productData.slug] = result
      productSuccessCount++
      log(`      ✓ Imported successfully (ID: ${result})`, 'green')
    } catch (error) {
      productErrorCount++
      log(`      ✗ Failed: ${error.message}`, 'red')
    }
  }

  log(`\n   📊 Products Import Summary:`, 'cyan')
  log(`      ✓ Success: ${productSuccessCount}`, 'green')
  if (productErrorCount > 0) {
    log(`      ✗ Failed: ${productErrorCount}`, 'red')
  }

  // Step 4: Read and parse reviews CSV
  log('\n💬 Step 4: Reading reviews CSV...', 'blue')

  const reviewsContent = fs.readFileSync(REVIEWS_CSV, 'utf-8')
  const reviewsLines = parseCSV(reviewsContent)

  if (reviewsLines.length < 2) {
    log('❌ Reviews CSV is empty or has no data rows', 'red')
    process.exit(1)
  }

  const reviewHeaders = parseCsvRow(reviewsLines[0])
  const reviewRows = reviewsLines.slice(1)

  log(`   ✓ Found ${reviewRows.length} reviews to import`, 'green')

  // Step 5: Import reviews
  log('\n⬆️  Step 5: Importing reviews to Convex...', 'blue')

  let reviewSuccessCount = 0
  let reviewErrorCount = 0

  for (let i = 0; i < reviewRows.length; i++) {
    const values = parseCsvRow(reviewRows[i])

    try {
      const reviewData = parseReviewRow(reviewHeaders, values, productSlugToId)

      log(`   [${i + 1}/${reviewRows.length}] Importing review by ${reviewData.name}...`, 'yellow')

      // Insert review directly using Convex (using individual fields)
      const result = await callConvexMutation('reviews:addReview', {
        productId: reviewData.productId,
        name: reviewData.name,
        avatar: reviewData.avatar,
        rating: reviewData.rating,
        timeAgo: reviewData.timeAgo,
        verified: reviewData.verified,
        text: reviewData.text,
        purchase: reviewData.purchase,
        images: reviewData.images,
        helpfulCount: reviewData.helpfulCount,
        createdAt: reviewData.createdAt,
        hasPhotos: reviewData.hasPhotos,
      })

      reviewSuccessCount++
      log(`      ✓ Imported successfully`, 'green')
    } catch (error) {
      reviewErrorCount++
      log(`      ✗ Failed: ${error.message}`, 'red')
    }
  }

  log(`\n   📊 Reviews Import Summary:`, 'cyan')
  log(`      ✓ Success: ${reviewSuccessCount}`, 'green')
  if (reviewErrorCount > 0) {
    log(`      ✗ Failed: ${reviewErrorCount}`, 'red')
  }

  // Final summary
  log('\n' + '═'.repeat(60), 'cyan')
  log('🎉 Import Complete!', 'cyan')
  log('═'.repeat(60), 'cyan')
  log(`\n📊 Final Summary:`, 'cyan')
  log(
    `   Products: ${productSuccessCount}/${productRows.length} imported`,
    productSuccessCount === productRows.length ? 'green' : 'yellow'
  )
  log(
    `   Reviews: ${reviewSuccessCount}/${reviewRows.length} imported`,
    reviewSuccessCount === reviewRows.length ? 'green' : 'yellow'
  )

  if (productErrorCount === 0 && reviewErrorCount === 0) {
    log(`\n✅ All data imported successfully!`, 'green')
    log(`\n🌐 Next Steps:`, 'cyan')
    log(`   1. Visit: http://localhost:3000/home`, 'white')
    log(`   2. Check: https://dashboard.convex.dev/d/modest-sparrow-2`, 'white')
  } else {
    log(`\n⚠️  Some imports failed. Check the errors above.`, 'yellow')
  }

  log('')
}

// Run the import
async function main() {
  try {
    await importData()
  } catch (error) {
    log(`\n❌ Fatal Error: ${error.message}`, 'red')
    log(`Stack trace: ${error.stack}`, 'red')
    process.exit(1)
  }
}

main()
