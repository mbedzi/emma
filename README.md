# Emma Construction & Renovations Website

A modern, responsive website for Emma Construction & Renovations, showcasing home renovation and construction services across Cape Town.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **Image Gallery**: Showcases project portfolio with lightbox functionality
- **Service Showcase**: Highlights all construction and renovation services
- **Area Coverage**: Lists all major Cape Town suburbs served
- **Contact Form**: Easy-to-use contact form for inquiries

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript
- Google Fonts (Inter)

## GitHub Pages Setup

To deploy this website to GitHub Pages:

1. **Create a GitHub repository** (if you haven't already)

2. **Push your files** to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click on "Settings"
   - Scroll down to "Pages" section
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be available at `https://yourusername.github.io/your-repo-name/`

## Local Development

To view the website locally:

1. Clone or download this repository
2. Open `index.html` in a web browser
3. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   ```

## File Structure

```
.
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── images/             # Project images
└── README.md           # This file
```

## Customization

### Update Contact Information

Edit the contact section in `index.html`:
- Phone number
- Email address
- Business hours

### Add More Images

Simply add images to the `images/` folder and they will be automatically included in the gallery (up to 24 images are displayed by default). You can adjust this in `script.js` by modifying the `selectedImages` slice.

### Change Colors

Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #f59e0b;
    /* ... other variables */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Emma Construction & Renovations. All rights reserved.

