# Using Convex MCP for Import Verification

## Check Your Data with Convex MCP

After importing, you can use Convex MCP commands to verify your data.

## List All Products

```bash
npx convex run products:list
```

## List All Reviews

```bash
npx convex run reviews:getReviews --args '{"productId":"<PRODUCT_ID>"}'
```

## Get Product Count

Use the Convex MCP tool directly to count:

- Products in database
- Reviews in database
- Verify relationships

## Example Queries

### Get first product

```javascript
// In Convex Dashboard → Functions → products:list
await ctx.db.query('products').first()
```

### Count all products

```javascript
await ctx.db
  .query('products')
  .collect()
  .then(p => p.length)
```

### Count all reviews

```javascript
await ctx.db
  .query('reviews')
  .collect()
  .then(r => r.length)
```

### Get reviews for a specific product

```javascript
// Replace with actual product ID
const productId = 'j57...'
await ctx.db
  .query('reviews')
  .withIndex('by_product', q => q.eq('productId', productId))
  .collect()
```

## Using AI to Verify

You can also ask me (GitHub Copilot) to verify your imports using Convex MCP:

**Example prompts:**

- "Check how many products are in Convex"
- "List all product names in the database"
- "Show me reviews for ChronoX Pro"
- "Verify the import was successful"

I'll use the Convex MCP tools to query your database and provide the results!
