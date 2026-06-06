# Bella Cucina - Restaurant Website

A modern, fully responsive restaurant website built with HTML, CSS, and JavaScript. Perfect for showcasing your menu, accepting reservations, and attracting customers online.

## Features

### ✨ Key Features
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Header Section**: Restaurant name, navigation menu, and call-to-action button
- **Hero Section**: Eye-catching banner with signature dish image
- **Interactive Menu**: 
  - 4 menu categories (Appetizers, Main Courses, Desserts, Beverages)
  - Easy switching between categories with smooth animations
  - Beautiful menu item cards with images, descriptions, and prices
  - Hover effects for enhanced user experience
- **About Section**: Information about your restaurant
- **Contact/Footer Section**:
  - Location and address
  - Operating hours
  - Phone and email contact
  - Social media links
- **Mobile Navigation**: Hamburger menu for smaller screens with smooth animations
- **Smooth Scrolling**: Navigation links scroll smoothly to sections
- **Interactive Elements**: CTA buttons with alerts for reservations and orders
- **Performance Optimized**: Fast loading with lazy image loading support

## File Structure

```
mo1/
├── index.html          # Main HTML file with all sections
├── styles.css          # Responsive CSS styling
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd mo1
   ```

2. **Open the website:**
   - **Option 1:** Double-click `index.html` to open in your default browser
   - **Option 2:** Right-click `index.html` → Open with → Choose your browser
   - **Option 3:** Use VS Code's Live Server extension:
     - Install the "Live Server" extension
     - Right-click `index.html` → Open with Live Server

## Customization Guide

### Restaurant Information

Edit the following in `index.html`:

```html
<!-- Restaurant Name (Line 13) -->
<h1>🍽️ Bella Cucina</h1>

<!-- Hero Section Title (Line 38) -->
<h2>Taste Authentic Italian Excellence</h2>

<!-- Contact Information (Lines 268-287) -->
<p>Phone: (555) 123-4567</p>
<p>Email: info@bellacucina.com</p>
```

### Menu Items

To add/edit menu items in `index.html`, find the appropriate category section and modify the item markup:

```html
<div class="menu-item">
    <img src="image-url" alt="Dish Name">
    <h3>Dish Name</h3>
    <p>Description of the dish</p>
    <span class="price">$XX.XX</span>
</div>
```

### Images

Replace image URLs (Unsplash links) with your own:
- Hero image: Update `hero-image` src attribute
- Menu items: Update individual `menu-item img` src attributes

### Color Scheme

Edit colors in `styles.css`:
- Primary color (e.g., red): Change `#e74c3c`
- Dark background: Change `#2c3e50`
- Text color: Change `#333` or `#555`

Example:
```css
.cta-btn {
    background-color: #e74c3c;  /* Change this */
}
```

### Operating Hours

Edit in `index.html` (Lines 282-285):
```html
<p>Monday - Thursday: 11am - 10pm<br>
   Friday - Saturday: 11am - 11pm<br>
   Sunday: 12pm - 9pm</p>
```

## Features Breakdown

### Responsive Design

The website uses CSS media queries to adapt to different screen sizes:
- **Desktop (> 768px)**: Full navigation bar, side-by-side hero layout
- **Tablet (768px - 481px)**: Hamburger menu, stacked hero layout
- **Mobile (≤ 480px)**: Single-column layout, optimized buttons

### JavaScript Functionality

1. **Hamburger Menu**: Toggles mobile navigation with animated icon
2. **Menu Category Switching**: Click category buttons to filter menu items
3. **Smooth Scrolling**: Navigation links smoothly scroll to sections
4. **CTA Actions**: Reservation and order buttons trigger alerts
5. **Scroll-to-Top Button**: Appears after scrolling down, returns to top
6. **Local Storage**: Remembers user's shopping cart (extensible feature)
7. **Analytics Tracking**: Basic event tracking for menu selections

### Performance Optimizations

- Lazy image loading with Intersection Observer
- CSS animations for smooth transitions
- Optimized CSS Grid for responsive layouts
- Minimal JavaScript for fast execution

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features

- Semantic HTML structure
- Alt text for all images
- Proper heading hierarchy (h1, h2, h3)
- Good color contrast ratios
- Keyboard navigation support

## Future Enhancements

Consider adding:
- Online ordering system with payment integration
- Reservation booking form
- Photo gallery
- Customer reviews section
- Blog/news section
- Multi-language support
- Dark mode toggle
- Animations with AOS (Animate On Scroll)

## Deployment

### Deploy to GitHub Pages
1. Create a GitHub repository
2. Push your files to the repo
3. Enable GitHub Pages in repository settings
4. Your site will be live at: `https://yourusername.github.io/repository-name`

### Deploy to Other Hosts
- Netlify: Drag and drop your files or connect GitHub
- Vercel: Connect your GitHub repository
- AWS S3 + CloudFront: Upload files to S3 bucket
- Shared Hosting: Upload files via FTP

## Directory Structure After Setup

```
mo1/
├── index.html          (Main website file)
├── styles.css          (Styling - 450+ lines)
├── script.js           (Interactivity - 200+ lines)
└── README.md           (Documentation)
```

## Customization Examples

### Change Restaurant Name
Find and replace "Bella Cucina" throughout:
- `index.html` line 13
- `index.html` line 306 (footer copyright)

### Add New Menu Category
1. Add button in category-tabs: `<button class="category-btn" data-category="name">Category Name</button>`
2. Add corresponding section: `<div class="menu-category" data-category="name">` with menu items
3. JavaScript automatically handles the switching

### Update Operating Hours
Edit the `.hours` section in the footer (lines 282-285)

### Add Social Links
Modify social links in footer (lines 294-299):
```html
<a href="https://facebook.com/bellacucina" class="social-link">Facebook</a>
```

## Troubleshooting

### Images Not Loading
- Check image URLs are correct
- Ensure URLs are accessible (not behind paywalls)
- Use local image files: Replace `src="https://..."` with `src="images/dish.jpg"`

### Menu Not Switching
- Ensure JavaScript is enabled in browser
- Check browser console for errors (F12)
- Verify data-category attributes match between buttons and menu sections

### Not Responsive on Mobile
- Clear browser cache (Ctrl+Shift+Del or Cmd+Shift+Del)
- Check viewport meta tag is present in HTML head
- Test in incognito/private mode

### Styling Issues
- Hard refresh browser (Ctrl+F5 or Cmd+Shift+R)
- Check CSS file is properly linked in HTML
- Clear browser cache

## License

This project is free to use for personal and commercial purposes.

## Support

For questions or issues, review the code comments in:
- `script.js` - JavaScript functionality
- `styles.css` - CSS styling and media queries
- `index.html` - HTML structure

## Version History

- **v1.0** (Current) - Initial release with core features:
  - Responsive design for all devices
  - 4 menu categories with 24 items
  - Mobile navigation
  - Contact and footer section
  - Smooth animations and interactions

---

**Happy serving! 🍽️**
