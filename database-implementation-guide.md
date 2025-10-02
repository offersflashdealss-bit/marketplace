# E-commerce Marketplace Database Implementation Guide

## Overview
This guide outlines the complete database schema design for a multi-product e-commerce marketplace (watches, perfumes, glasses) using Supabase with industry-standard best practices.

## Architecture Principles

### 1. Design Patterns
- **Flexible Product Catalog**: Product-Variant-Category model
- **Attribute System**: EAV pattern for product-specific properties
- **Hierarchical Categories**: Self-referencing category structure
- **Multi-tenancy Ready**: User-based data isolation
- **Performance Optimized**: Strategic indexing and materialized views

### 2. Data Integrity
- Foreign key constraints
- Check constraints for data validation
- Triggers for automated updates
- Soft deletes for audit trails

## Core Schema Design

### 1. Users & Authentication
```sql
-- Extends Supabase auth.users
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'vendor', 'admin')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2. Category Management
```sql
-- Hierarchical category structure
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  parent_id UUID REFERENCES categories(id),
  description TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for performance
CREATE INDEX idx_categories_parent_id ON categories(parent_id);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_active_sort ON categories(is_active, sort_order);
```

### 3. Brand Management
```sql
CREATE TABLE brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  website_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_brands_slug ON brands(slug);
CREATE INDEX idx_brands_active ON brands(is_active);
```

### 4. Flexible Attribute System
```sql
-- Attribute definitions
CREATE TABLE attributes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('text', 'number', 'boolean', 'select', 'multiselect', 'date')),
  category_id UUID REFERENCES categories(id),
  is_required BOOLEAN DEFAULT false,
  is_filterable BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  validation_rules JSONB, -- {min, max, pattern, etc.}
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Predefined attribute values for select/multiselect
CREATE TABLE attribute_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attribute_id UUID REFERENCES attributes(id) ON DELETE CASCADE,
  value TEXT NOT NULL,
  label TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE INDEX idx_attributes_category ON attributes(category_id);
CREATE INDEX idx_attribute_options_attribute ON attribute_options(attribute_id);
```

### 5. Core Product Tables
```sql
-- Main products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  short_description TEXT,
  brand_id UUID REFERENCES brands(id),
  category_id UUID REFERENCES categories(id) NOT NULL,
  vendor_id UUID REFERENCES user_profiles(id),
  base_price DECIMAL(10,2) NOT NULL CHECK (base_price >= 0),
  compare_price DECIMAL(10,2) CHECK (compare_price >= base_price),
  cost_price DECIMAL(10,2),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'inactive', 'archived')),
  featured BOOLEAN DEFAULT false,
  track_inventory BOOLEAN DEFAULT true,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product variants (for different sizes, colors, models)
CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  title TEXT,
  sku TEXT UNIQUE NOT NULL,
  barcode TEXT,
  price DECIMAL(10,2),
  compare_price DECIMAL(10,2),
  cost_price DECIMAL(10,2),
  inventory_quantity INTEGER DEFAULT 0 CHECK (inventory_quantity >= 0),
  inventory_policy TEXT DEFAULT 'deny' CHECK (inventory_policy IN ('deny', 'continue')),
  weight DECIMAL(8,3),
  dimensions JSONB, -- {length, width, height, unit}
  position INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product-specific attribute values
CREATE TABLE product_attribute_values (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  attribute_id UUID REFERENCES attributes(id) ON DELETE CASCADE,
  value TEXT,
  UNIQUE(product_id, attribute_id)
);

-- Product images
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES product_variants(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_text TEXT,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Performance indexes
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_brand ON products(brand_id);
CREATE INDEX idx_products_vendor ON products(vendor_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_product_variants_product ON product_variants(product_id);
CREATE INDEX idx_product_variants_sku ON product_variants(sku);
CREATE INDEX idx_product_attribute_values_product ON product_attribute_values(product_id);
CREATE INDEX idx_product_attribute_values_attribute ON product_attribute_values(attribute_id);
```

### 6. Inventory Management
```sql
CREATE TABLE inventory_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  variant_id UUID REFERENCES product_variants(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('sale', 'purchase', 'adjustment', 'return')),
  quantity INTEGER NOT NULL,
  reference_id UUID, -- order_id, purchase_order_id, etc.
  reference_type TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES user_profiles(id)
);

CREATE INDEX idx_inventory_transactions_variant ON inventory_transactions(variant_id);
CREATE INDEX idx_inventory_transactions_type ON inventory_transactions(type);
```

### 7. Order Management
```sql
-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES user_profiles(id),
  email TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  currency TEXT DEFAULT 'USD',
  subtotal DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  shipping_amount DECIMAL(10,2) DEFAULT 0,
  discount_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  shipping_address JSONB NOT NULL,
  billing_address JSONB NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order items
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES product_variants(id),
  product_name TEXT NOT NULL,
  variant_title TEXT,
  sku TEXT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price DECIMAL(10,2) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_variant ON order_items(variant_id);
```

### 8. Reviews and Ratings
```sql
CREATE TABLE product_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES user_profiles(id),
  order_id UUID REFERENCES orders(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT,
  is_verified BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_product_reviews_product ON product_reviews(product_id);
CREATE INDEX idx_product_reviews_customer ON product_reviews(customer_id);
CREATE INDEX idx_product_reviews_published ON product_reviews(is_published);
```

## Row Level Security (RLS) Policies

### 1. User Profiles
```sql
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Users can view and update their own profiles
CREATE POLICY user_profiles_own_data ON user_profiles
  FOR ALL USING (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY user_profiles_admin_access ON user_profiles
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

### 2. Products
```sql
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Anyone can view active products
CREATE POLICY products_public_read ON products
  FOR SELECT USING (status = 'active');

-- Vendors can manage their own products
CREATE POLICY products_vendor_access ON products
  FOR ALL USING (
    vendor_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role IN ('admin', 'vendor')
    )
  );
```

### 3. Orders
```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Customers can view their own orders
CREATE POLICY orders_customer_access ON orders
  FOR SELECT USING (customer_id = auth.uid());

-- Vendors can view orders containing their products
CREATE POLICY orders_vendor_access ON orders
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM order_items oi
      JOIN product_variants pv ON oi.variant_id = pv.id
      JOIN products p ON pv.product_id = p.id
      WHERE oi.order_id = orders.id AND p.vendor_id = auth.uid()
    )
  );
```

## Database Functions and Triggers

### 1. Auto-update timestamps
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to relevant tables
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 2. Inventory management
```sql
CREATE OR REPLACE FUNCTION update_inventory_on_order()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Decrease inventory on new order item
    UPDATE product_variants
    SET inventory_quantity = inventory_quantity - NEW.quantity
    WHERE id = NEW.variant_id;

    -- Log inventory transaction
    INSERT INTO inventory_transactions (variant_id, type, quantity, reference_id, reference_type)
    VALUES (NEW.variant_id, 'sale', -NEW.quantity, NEW.order_id, 'order');

  ELSIF TG_OP = 'DELETE' THEN
    -- Increase inventory on order item deletion (cancellation)
    UPDATE product_variants
    SET inventory_quantity = inventory_quantity + OLD.quantity
    WHERE id = OLD.variant_id;

    -- Log inventory transaction
    INSERT INTO inventory_transactions (variant_id, type, quantity, reference_id, reference_type)
    VALUES (OLD.variant_id, 'return', OLD.quantity, OLD.order_id, 'order_cancellation');
  END IF;

  RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

CREATE TRIGGER inventory_management_trigger
  AFTER INSERT OR DELETE ON order_items
  FOR EACH ROW EXECUTE FUNCTION update_inventory_on_order();
```

### 3. Generate unique order numbers
```sql
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number = 'ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' ||
                     LPAD(nextval('order_sequence')::text, 6, '0');
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE SEQUENCE order_sequence START 1;

CREATE TRIGGER generate_order_number_trigger
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION generate_order_number();
```

## Performance Optimizations

### 1. Materialized Views
```sql
-- Product search view with aggregated data
CREATE MATERIALIZED VIEW product_search_view AS
SELECT
  p.id,
  p.name,
  p.slug,
  p.description,
  p.base_price,
  p.status,
  p.featured,
  c.name as category_name,
  c.slug as category_slug,
  b.name as brand_name,
  b.slug as brand_slug,
  COUNT(DISTINCT pv.id) as variant_count,
  MIN(pv.price) as min_price,
  MAX(pv.price) as max_price,
  SUM(pv.inventory_quantity) as total_inventory,
  AVG(pr.rating) as avg_rating,
  COUNT(pr.id) as review_count,
  array_agg(DISTINCT pi.url) FILTER (WHERE pi.url IS NOT NULL) as image_urls
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN brands b ON p.brand_id = b.id
LEFT JOIN product_variants pv ON p.id = pv.product_id
LEFT JOIN product_reviews pr ON p.id = pr.product_id AND pr.is_published = true
LEFT JOIN product_images pi ON p.id = pi.product_id
GROUP BY p.id, c.name, c.slug, b.name, b.slug;

CREATE UNIQUE INDEX idx_product_search_view_id ON product_search_view(id);
CREATE INDEX idx_product_search_view_category ON product_search_view(category_slug);
CREATE INDEX idx_product_search_view_brand ON product_search_view(brand_slug);
CREATE INDEX idx_product_search_view_price ON product_search_view(min_price, max_price);
```

### 2. Full-text Search
```sql
-- Add search vectors
ALTER TABLE products ADD COLUMN search_vector tsvector;

-- Update search vector
CREATE OR REPLACE FUNCTION update_product_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector =
    setweight(to_tsvector('english', COALESCE(NEW.name, '')), 'A') ||
    setweight(to_tsvector('english', COALESCE(NEW.description, '')), 'B') ||
    setweight(to_tsvector('english', COALESCE(NEW.short_description, '')), 'C');
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_product_search_vector_trigger
  BEFORE INSERT OR UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_product_search_vector();

CREATE INDEX idx_products_search_vector ON products USING gin(search_vector);
```

## Category-Specific Implementations

### 1. Watches
```sql
-- Watch-specific attributes
INSERT INTO attributes (name, slug, type, is_filterable) VALUES
('Movement Type', 'movement-type', 'select', true),
('Case Material', 'case-material', 'select', true),
('Water Resistance', 'water-resistance', 'select', true),
('Dial Color', 'dial-color', 'select', true),
('Strap Material', 'strap-material', 'select', true),
('Case Diameter', 'case-diameter', 'number', true);
```

### 2. Perfumes
```sql
-- Perfume-specific attributes
INSERT INTO attributes (name, slug, type, is_filterable) VALUES
('Fragrance Family', 'fragrance-family', 'select', true),
('Top Notes', 'top-notes', 'multiselect', true),
('Middle Notes', 'middle-notes', 'multiselect', true),
('Base Notes', 'base-notes', 'multiselect', true),
('Volume', 'volume', 'select', true),
('Concentration', 'concentration', 'select', true),
('Gender', 'gender', 'select', true);
```

### 3. Glasses
```sql
-- Glasses-specific attributes
INSERT INTO attributes (name, slug, type, is_filterable) VALUES
('Frame Material', 'frame-material', 'select', true),
('Frame Shape', 'frame-shape', 'select', true),
('Lens Type', 'lens-type', 'select', true),
('UV Protection', 'uv-protection', 'boolean', true),
('Prescription Ready', 'prescription-ready', 'boolean', true),
('Bridge Width', 'bridge-width', 'number', true),
('Temple Length', 'temple-length', 'number', true);
```

## Implementation Checklist

### Phase 1: Core Setup
- [ ] Create database schema
- [ ] Set up RLS policies
- [ ] Create initial categories
- [ ] Set up brand management
- [ ] Implement attribute system

### Phase 2: Product Management
- [ ] Create product and variant tables
- [ ] Implement image management
- [ ] Set up inventory tracking
- [ ] Create search functionality

### Phase 3: Order Processing
- [ ] Implement order management
- [ ] Set up payment integration
- [ ] Create inventory automation
- [ ] Implement order status tracking

### Phase 4: Optimization
- [ ] Create materialized views
- [ ] Implement full-text search
- [ ] Set up caching strategies
- [ ] Performance monitoring

### Phase 5: Advanced Features
- [ ] Review and rating system
- [ ] Recommendation engine
- [ ] Analytics and reporting
- [ ] Multi-vendor support

## Best Practices Summary

1. **Data Integrity**: Use foreign keys, constraints, and triggers
2. **Performance**: Strategic indexing and materialized views
3. **Security**: Row Level Security for multi-tenancy
4. **Scalability**: Flexible attribute system for product variations
5. **Maintainability**: Clear naming conventions and documentation
6. **Audit Trail**: Soft deletes and transaction logging
7. **Search**: Full-text search with weighted vectors
8. **Caching**: Materialized views for complex aggregations

This implementation provides a robust, scalable foundation for your e-commerce marketplace with industry-standard practices and Supabase-specific optimizations.