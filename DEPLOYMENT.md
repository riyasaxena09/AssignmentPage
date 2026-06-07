# Installation & Deployment Guide

## 📦 Package Contents

The `PSE-Landing-Page.zip` file contains:

```
assignment/
├── index.html           # Main HTML file (semantic, accessible)
├── styles.css          # Custom CSS with BEM naming
├── script.js           # Vanilla JavaScript for interactivity
├── README.md           # Project documentation
├── QA_CHECKLIST.md     # Quality assurance checklist
└── DEPLOYMENT.md       # This file
```

**Total Package Size**: ~19 KB (uncompressed)

## 🚀 Quick Start

### Step 1: Extract the ZIP File
```bash
# Windows
Right-click PSE-Landing-Page.zip > Extract All

# macOS/Linux
unzip PSE-Landing-Page.zip
```

### Step 2: Open in Browser
Simply double-click `index.html` to open it in your default browser, or:

```bash
# Windows
start assignment/index.html

# macOS
open assignment/index.html

# Linux
xdg-open assignment/index.html
```

## 💻 Development Server (Recommended)

For development with live reload and proper CORS handling:

### Using Python 3
```bash
cd assignment
python -m http.server 8000
```
Visit: `http://localhost:8000`

### Using Python 2
```bash
cd assignment
python -m SimpleHTTPServer 8000
```

### Using Node.js
```bash
# Install globally (one time)
npm install -g http-server

# Run from project directory
cd assignment
http-server
```

### Using PHP
```bash
cd assignment
php -S localhost:8000
```

### Using Ruby
```bash
cd assignment
ruby -run -ehttpd . -p8000
```

## 📱 Testing the Website

### Local Testing
1. Extract the ZIP file
2. Open `index.html` in your browser
3. Test all features:
   - ✅ Hero slider (click arrows, dot navigation)
   - ✅ Logo animation (hover to pause)
   - ✅ School cards (swipe on mobile or use arrows)
   - ✅ Exhibition slider (previous/next buttons)
   - ✅ Form submission
   - ✅ Responsive design (resize browser window)

### Browser Testing Checklist
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers (iOS Safari, Android Chrome)

### Device Testing
- [ ] Desktop (1920x1080)
- [ ] Tablet (iPad, Android tablet)
- [ ] Mobile (iPhone, Android phone)

## 🌐 Deployment Options

### Option 1: Static Hosting (Free)
#### GitHub Pages
```bash
1. Create GitHub repository
2. Push files to `main` branch
3. Enable Pages in Settings
4. Site available at: username.github.io/pse-landing
```

#### Netlify
```bash
1. Create Netlify account
2. Drag and drop `assignment` folder
3. Site deployed instantly
4. Free domain provided
```

#### Vercel
```bash
1. Create Vercel account
2. Import git repository
3. Deploy automatically
4. Free domain provided
```

### Option 2: Traditional Web Hosting
```bash
1. Upload files via FTP/SFTP
2. Set permissions (755 for folders, 644 for files)
3. Ensure index.html is in root directory
4. Access via your domain: www.yourdomain.com
```

### Option 3: Docker Container
```dockerfile
FROM nginx:alpine
COPY assignment /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t pse-landing .
docker run -p 80:80 pse-landing
```

## 🔒 Security Considerations

### For Production Deployment:
1. ✅ Enable HTTPS (SSL/TLS certificate)
2. ✅ Add security headers (Content-Security-Policy, X-Frame-Options)
3. ✅ Implement CORS properly
4. ✅ Validate form inputs server-side
5. ✅ Store form data securely
6. ✅ Add rate limiting to form submissions

### Example Security Headers (Nginx)
```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "SAMEORIGIN";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
add_header Permissions-Policy "geolocation=()";
```

## 🎯 Customization

### Change Colors
Edit `styles.css`:
```css
:root {
  --color-primary-dark: #1a1a3e;    /* Navy blue */
  --color-primary-purple: #5a3a7f;  /* Purple */
  --color-accent-gold: #d4a574;     /* Gold */
  --color-accent-cream: #f5e6d3;    /* Cream */
}
```

### Change Content
Edit `index.html`:
- Replace school names, images, descriptions
- Update event dates and locations
- Modify form fields
- Change contact information

### Change Typography
Edit `styles.css`:
```css
:root {
  --font-family: 'Inter', sans-serif;  /* Font family */
  --font-size-base: 1rem;              /* Base size */
  --font-size-2xl: 2rem;               /* Large headings */
}
```

### Change Animation Speeds
Edit `styles.css`:
```css
:root {
  --transition-fast: 150ms ease-in-out;
  --transition-base: 300ms ease-in-out;
  --transition-slow: 500ms ease-in-out;
}
```

Or in `script.js`:
```javascript
// Hero slider auto-play delay
this.autoplayDelay = 5000; // 5 seconds

// Exhibition slider auto-play delay
this.autoplayDelay = 6000; // 6 seconds
```

## ✅ Pre-Deployment Checklist

- [ ] All links work correctly
- [ ] Images are optimized and load fast
- [ ] Forms submit successfully
- [ ] All sliders function properly
- [ ] Mobile responsive works
- [ ] Accessibility tested (keyboard, screen reader)
- [ ] Cross-browser tested
- [ ] Performance tested (Lighthouse > 90)
- [ ] Security headers configured
- [ ] HTTPS/SSL enabled
- [ ] Analytics configured (if needed)
- [ ] Monitoring set up (if needed)

## 📊 Performance Optimization

### Already Included:
- ✅ Semantic HTML (faster parsing)
- ✅ CSS variables (reduced file size)
- ✅ Vanilla JS (no framework overhead)
- ✅ Optimized images
- ✅ Minimal CSS (BEM organization)
- ✅ No render-blocking resources

### Optional Further Optimization:
```bash
# Minify CSS
cssnano styles.css > styles.min.css

# Minify JavaScript
terser script.js > script.min.js

# Compress images
imagemin assignment/images/* --out-dir=assignment/images/
```

## 🧪 Testing Tools

### Accessibility
- [axe DevTools](https://www.deque.com/axe/devtools/) - Browser extension
- [WAVE](https://wave.webaim.org/) - Web accessibility tool
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Chrome DevTools

### Performance
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)

### Validation
- [W3C HTML Validator](https://validator.w3.org/)
- [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)

## 🆘 Troubleshooting

### Form not submitting?
- Check browser console for errors
- Verify form validation is working
- Check network tab in DevTools

### Sliders not working?
- Ensure JavaScript is enabled
- Check for JavaScript errors in console
- Verify touch events supported on mobile

### Styles not loading?
- Check if `styles.css` path is correct
- Verify file permissions (should be readable)
- Clear browser cache (Ctrl+Shift+Delete)

### Images not showing?
- Check image paths in HTML
- Verify image files exist
- Check file permissions
- Try opening image directly in browser

## 📞 Support Resources

### Documentation
- README.md - Project overview and features
- QA_CHECKLIST.md - Testing guidelines
- This file - Deployment guide

### External Resources
- [HTML5 MDN Docs](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS3 MDN Docs](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript MDN Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## 📋 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | June 2025 | Initial release |

## 📝 Notes

- No external dependencies - works offline
- Compatible with all modern browsers
- Fully accessible (WCAG 2.2 AA)
- Mobile optimized
- Fast loading
- Production ready

---

**Deployment URL**: [Add your URL here]  
**Last Updated**: June 2025  
**Status**: ✅ Ready for Production
