# Urban Glam - Deployment & Product Management Guide

## Table of Contents
1. [Product Database (JSON)](#product-database)
2. [Adding New Products](#adding-products)
3. [Hostinger Deployment](#hostinger-deployment)
4. [Email Configuration](#email-configuration)

---

## Product Database

### Current Product Data Location
Products are stored in JavaScript files as JSON arrays:

- **Main Products**: `ProductPage/BathProducts.js` - Contains all product data
- **Home Page Products**: `home/home.js` - Contains carousel and featured products
- **Wishlist Data**: `UserProfile/mywhishlist/data.json`

### Product JSON Structure
```json
{
  "id": 1,
  "name": "Product Name",
  "brand": "Brand Name",
  "price": 599,
  "mrp": 799,
  "discount": "25% off",
  "rating": 4.5,
  "reviews": 1250,
  "image": "https://your-image-url.com/product.jpg",
  "category": "Moisturiser",
  "description": "Product description here",
  "inStock": true
}
```

---

## Adding Products

### Method 1: Edit JavaScript Files Directly

1. Open `ProductPage/BathProducts.js`
2. Find the `products` array
3. Add new product objects following the structure above
4. Save and refresh

### Method 2: Create a Separate Products JSON File

1. Create `data/products.json`:
```json
{
  "products": [
    {
      "id": 1,
      "name": "Urban Glam Face Cream",
      "brand": "Urban Glam",
      "price": 499,
      "mrp": 699,
      "discount": "29% off",
      "rating": 4.7,
      "reviews": 856,
      "image": "./assets/products/face-cream.jpg",
      "category": "Skin Care",
      "inStock": true
    }
  ]
}
```

2. Update `BathProducts.js` to fetch from JSON:
```javascript
async function loadProducts() {
  const response = await fetch('../data/products.json');
  const data = await response.json();
  return data.products;
}
```

### Product Categories
- Moisturiser
- Soap
- Shower gel
- Body lotion
- Face wash
- Skin Care
- Hair Care
- Makeup
- Fragrance

---

## Hostinger Deployment

### Step 1: Prepare Files
1. Ensure all files are saved
2. Remove any test/debug code
3. Update all URLs to use relative paths

### Step 2: Create Hostinger Account
1. Go to [hostinger.com](https://hostinger.com)
2. Choose a hosting plan (Premium or Business recommended)
3. Register domain `urbancosmetics.in` or connect existing

### Step 3: Access File Manager
1. Login to Hostinger hPanel
2. Go to **Files** → **File Manager**
3. Navigate to `public_html` folder

### Step 4: Upload Files
1. Delete default files in `public_html`
2. Click **Upload** button
3. Upload all project files maintaining folder structure:
```
public_html/
├── index.html
├── assets/
├── home/
├── ProductPage/
├── Product-Details-Page/
├── UserProfile/
├── Signup/
├── Payment/
├── address/
├── navBar/
├── footer/
├── theme_fonts/
├── Sidebar_cart/
├── popUp/
└── pages/
```

### Step 5: Configure Domain
1. Go to **Domains** → **DNS Zone**
2. Ensure A record points to your server IP
3. Wait for DNS propagation (up to 48 hours)

### Step 6: Enable SSL
1. Go to **SSL** in hPanel
2. Click **Setup** for free Let's Encrypt SSL
3. Wait for certificate installation
4. Enable **Force HTTPS**

### Step 7: Test
1. Visit https://urbancosmetics.in
2. Test all pages and functionality
3. Check mobile responsiveness

---

## Email Configuration

### Order Confirmation Emails
Emails are configured to be sent via EmailJS:

**Current Email Setup:**
- Support: support@urbancosmetics.in
- Orders: order@urbancosmetics.in

### Setting Up EmailJS for Order Notifications

1. Go to [emailjs.com](https://emailjs.com)
2. Create account and verify email
3. Add email service (Gmail/Custom SMTP)
4. Create email template for orders:

```
Subject: Order Confirmation - Urban Glam #{{order_id}}

Dear {{customer_name}},

Thank you for your order!

Order Details:
Order ID: {{order_id}}
Items: {{items}}
Total: ₹{{total}}

Shipping Address:
{{address}}

We'll notify you when your order ships.

Best regards,
Urban Glam Beauty & Cosmetics
support@urbancosmetics.in
+91 9152971286
```

5. Update `Signup/signup.js` with your EmailJS credentials:
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```

### Hostinger Email Setup
1. Go to **Emails** in hPanel
2. Create email accounts:
   - support@urbancosmetics.in
   - order@urbancosmetics.in
3. Configure SMTP in EmailJS using Hostinger SMTP settings

---

## Quick Checklist Before Going Live

- [ ] All Nykaa references replaced with Urban Glam
- [ ] Favicon updated (favicon_ug.png)
- [ ] Contact info correct (phone, email, address)
- [ ] Social media links working
- [ ] Terms & Privacy pages linked
- [ ] SSL certificate active
- [ ] Mobile responsive
- [ ] All images loading
- [ ] Cart functionality working
- [ ] Login/Signup working
- [ ] Payment flow tested

---

## Support

**Urban Glam Beauty & Cosmetics**
- Website: urbancosmetics.in
- Instagram: [@urbanglam__cosmetic_store](https://www.instagram.com/urbanglam__cosmetic_store?igsh=bXYyMG16YzEydGli)
- WhatsApp: [+91 9152971286](https://wa.me/919152971286)
- Email: support@urbancosmetics.in
- Phone: +91 9152971286
- Address: Shop No. 06, Shiv Shakti Bldg., Shanti Vidyanagri, Ghodbunder Road, Mira Road (E), Thane - 401107

---

*Last Updated: December 2024*
