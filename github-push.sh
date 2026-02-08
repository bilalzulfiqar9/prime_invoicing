#!/bin/bash

# GitHub Push Helper Script
# This script will push your code to GitHub

echo "================================================"
echo "    GitHub Push Helper"
echo "================================================"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing Git repository..."
    git init
    echo "✓ Git initialized"
else
    echo "✓ Git already initialized"
fi

# Prompt for GitHub details
echo ""
echo "Please provide your GitHub details:"
echo ""

read -p "GitHub Username: " GITHUB_USERNAME
read -p "Repository Name (e.g., invoicing-software): " REPO_NAME
read -p "GitHub Personal Access Token: " GITHUB_TOKEN

echo ""
echo "Creating repository URL..."
REPO_URL="https://${GITHUB_TOKEN}@github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

# Add all files
echo ""
echo "Adding files to git..."
git add .

# Commit
echo "Committing files..."
git commit -m "Initial commit - Prime Invoicing Software"

# Set main branch
echo "Setting branch to main..."
git branch -M main

# Check if remote exists
if git remote | grep -q "origin"; then
    echo "Removing existing remote..."
    git remote remove origin
fi

# Add remote
echo "Adding GitHub remote..."
git remote add origin "$REPO_URL"

# Push to GitHub
echo ""
echo "Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "================================================"
    echo "    ✓ SUCCESS!"
    echo "================================================"
    echo ""
    echo "Your code has been pushed to:"
    echo "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "Next steps:"
    echo "1. View your repository online"
    echo "2. Build the .exe: yarn electron-pack"
    echo "3. Create a GitHub Release"
    echo "4. Upload the .exe to the release"
    echo ""
else
    echo ""
    echo "================================================"
    echo "    ✗ ERROR"
    echo "================================================"
    echo ""
    echo "Push failed. Please check:"
    echo "1. Your GitHub token has 'repo' permissions"
    echo "2. The repository name is correct"
    echo "3. Your internet connection"
    echo ""
    echo "Repository must be created on GitHub first:"
    echo "https://github.com/new"
    echo ""
fi
