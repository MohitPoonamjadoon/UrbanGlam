# Urban Glam Data Files

## Overview
This folder contains JSON data files for the Urban Glam cosmetics e-commerce site.

## Files

### categories.json
Navigation structure for the site. Defines main categories and subcategories.
- Removed: Men, Accessories (not relevant for cosmetics brand)
- Kept: Makeup, Skin, Hair, Bath & Body, Fragrance, Wellness

**Usage:**
```javascript
fetch('./data/categories.json')
  .then(res => res.json())
  .then(data => {
    // Use data.navigation array to build nav menus
  });
```

### products.json
Dummy product data for testing category filters and product pages.
- 25 products across all categories
- Each product includes: id, name, brand, category, subcategory, price, discount, rating, reviews, image, stock status, description

**Usage:**
```javascript
fetch('./data/products.json')
  .then(res => res.json())
  .then(data => {
    // Filter by category: data.products.filter(p => p.category === 'makeup')
    // Filter by subcategory: data.products.filter(p => p.subcategory === 'Lips')
  });
```

## Integration Notes

1. **Navigation System**: Update `navBar/navbar.js` to dynamically load categories from `categories.json`
2. **Product Pages**: Update `ProductPage/BathProducts.js` (and similar) to load from `products.json`
3. **Filters**: Use category/subcategory fields for filtering logic
4. **Search**: Implement search across product name, brand, and description fields

## Next Steps
- Wire up categories.json to navigation rendering
- Replace hardcoded product arrays with fetch from products.json
- Add product filtering by category/subcategory
- Implement search functionality using product data
