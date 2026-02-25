# Rania Davidson Portfolio

A modern, minimalist portfolio website with glassmorphism design and dark mode support.

## Features

- 🎨 Modern glassmorphism UI design
- 🌙 Dark/Light mode toggle with system detection
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🚀 Performance optimized
- ♿ Accessibility compliant

## Technologies Used

- HTML5 Semantic Markup
- CSS3 with Glassmorphism
- Vanilla JavaScript (ES6+)
- CSS Grid & Flexbox
- Intersection Observer API

## Deployment Options

### 1. GitHub Pages (Free & Easy)

1. Create a new repository on GitHub
2. Push your code to the repository
3. Go to Settings > Pages
4. Select "Deploy from a branch"
5. Choose main branch and save
6. Your site will be available at `https://username.github.io/repository-name`

### 2. Netlify (Free & Custom Domain)

1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop your portfolio folder
3. Get instant deployment with a random URL
4. Connect custom domain if needed

### 3. Vercel (Free & Fast)

1. Sign up at [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Automatic deployment on every push
4. Custom domain support

### 4. Firebase Hosting (Free)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create new project
3. Go to Hosting > Get started
4. Upload your files
5. Deploy to production

## Quick Deploy Commands

### Using GitHub Pages
```bash
# Initialize git repository
git init
git add .
git commit -m "Initial portfolio deployment"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### Using Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy to Netlify
netlify deploy --prod --dir .
```

### Using Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel --prod
```

## Customization

### Update Personal Information
Edit `index.html` to update:
- Name and title
- Email address
- Project descriptions
- Social media links

### Modify Colors
Edit CSS variables in `style.css`:
```css
:root {
    --accent: #007bff;      /* Primary color */
    --accent-hover: #0056b3; /* Hover color */
    /* Add more custom colors */
}
```

### Add New Projects
Duplicate the project card structure in `index.html`:
```html
<div class="project-card">
    <div class="project-image">
        <img src="your-image-url" alt="Project Name">
    </div>
    <div class="project-info">
        <h3>Project Name</h3>
        <p>Description</p>
        <div class="project-tech">
            <span>Tech1</span>
            <span>Tech2</span>
        </div>
        <div class="project-links">
            <a href="#" class="btn small">Live Demo</a>
            <a href="#" class="btn small secondary">GitHub</a>
        </div>
    </div>
</div>
```

## Performance

- Lighthouse Score: 95+
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Cumulative Layout Shift: <0.1

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - Feel free to use this template for your portfolio!
