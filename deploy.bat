@echo off
REM Portfolio Deployment Script for Windows
REM This script helps deploy your portfolio to multiple platforms

echo 🚀 Rania Davidson Portfolio Deployment Script
echo ==========================================

REM Check if git is initialized
if not exist ".git" (
    echo 📦 Initializing Git repository...
    git init
    git add .
    git commit -m "Initial portfolio deployment"
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already exists
)

echo.
echo Choose deployment platform:
echo 1) GitHub Pages (Free)
echo 2) Netlify (Free)
echo 3) Vercel (Free)
echo 4) Firebase Hosting (Free)
echo 5) All platforms

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo 📤 Deploying to GitHub Pages...
    echo Instructions:
    echo 1. Create a new repository on GitHub
    echo 2. Add remote: git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
    echo 3. Push: git push -u origin main
    echo 4. Enable GitHub Pages in repository settings
) else if "%choice%"=="2" (
    echo 📤 Deploying to Netlify...
    echo Please visit https://app.netlify.com/drop
    echo Then drag and drop the portfolio folder
) else if "%choice%"=="3" (
    echo 📤 Deploying to Vercel...
    echo Please visit https://vercel.com/new
    echo Then import your project from GitHub
) else if "%choice%"=="4" (
    echo 📤 Deploying to Firebase...
    echo Please install Firebase CLI: npm install -g firebase-tools
    echo Then run: firebase init hosting && firebase deploy
) else if "%choice%"=="5" (
    echo 📤 Deploying to all platforms...
    echo Please follow the instructions for each platform above.
) else (
    echo ❌ Invalid choice
    pause
    exit /b 1
)

echo.
echo ✨ Deployment complete!
echo 📝 Don't forget to update your personal information in index.html
echo 🎨 Customize colors in style.css CSS variables
pause
