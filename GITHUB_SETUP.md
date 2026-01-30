# GitHub Setup Commands

## Step 1: Initialize Git Repository
cd "c:\Users\hp\Desktop\weather app"
git init

## Step 2: Add all files to Git
git add .

## Step 3: Create initial commit
git commit -m "Initial commit: Weather Dashboard with modern UI"

## Step 4: Create GitHub Repository
# Go to https://github.com and create a new repository named "weather-dashboard"
# Don't initialize with README (we already have one)

## Step 5: Connect to GitHub (replace 'yourusername' with your GitHub username)
git remote add origin https://github.com/yourusername/weather-dashboard.git

## Step 6: Push to GitHub
git branch -M main
git push -u origin main

## Alternative: Using GitHub CLI (if installed)
gh repo create weather-dashboard --public --source=. --remote=origin --push