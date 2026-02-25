#!/bin/bash

# Portfolio Deployment Script
# This script helps deploy your portfolio to multiple platforms

echo "🚀 Rania Davidson Portfolio Deployment Script"
echo "=========================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial portfolio deployment"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

# Deployment options
echo ""
echo "Choose deployment platform:"
echo "1) GitHub Pages (Free)"
echo "2) Netlify (Free)"
echo "3) Vercel (Free)"
echo "4) Firebase Hosting (Free)"
echo "5) All platforms"

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "📤 Deploying to GitHub Pages..."
        echo "Instructions:"
        echo "1. Create a new repository on GitHub"
        echo "2. Add remote: git remote add origin https://github.com/YOUR_USERNAME/portfolio.git"
        echo "3. Push: git push -u origin main"
        echo "4. Enable GitHub Pages in repository settings"
        ;;
    2)
        echo "📤 Deploying to Netlify..."
        if command -v netlify &> /dev/null; then
            netlify deploy --prod --dir .
        else
            echo "Please install Netlify CLI: npm install -g netlify-cli"
            echo "Then drag and drop the portfolio folder to https://app.netlify.com/drop"
        fi
        ;;
    3)
        echo "📤 Deploying to Vercel..."
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            echo "Please install Vercel CLI: npm install -g vercel"
            echo "Then visit https://vercel.com/new to import your project"
        fi
        ;;
    4)
        echo "📤 Deploying to Firebase..."
        if command -v firebase &> /dev/null; then
            firebase deploy
        else
            echo "Please install Firebase CLI: npm install -g firebase-tools"
            echo "Then run: firebase init hosting && firebase deploy"
        fi
        ;;
    5)
        echo "📤 Deploying to all platforms..."
        echo "Please follow the instructions for each platform above."
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "✨ Deployment complete!"
echo "📝 Don't forget to update your personal information in index.html"
echo "🎨 Customize colors in style.css CSS variables"
