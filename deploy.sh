#!/bin/bash

# CRNMN Business Management System - Deployment Script
# This script helps deploy the application to Vercel

echo "🚀 Starting CRNMN Business Management System Deployment"
echo "=================================================="

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI is not installed. Installing..."
    npm install -g vercel
fi

# Check if user is logged in to Vercel
echo "🔍 Checking Vercel authentication..."
vercel whoami &> /dev/null
if [ $? -ne 0 ]; then
    echo "❌ Not logged in to Vercel. Please login:"
    vercel login
fi

# Build the application
echo "🔨 Building the application..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

echo "✅ Build successful!"

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🎉 Your CRNMN Business Management System is now live!"
echo ""
echo "📋 Next steps:"
echo "1. Configure environment variables in Vercel dashboard:"
echo "   - DATABASE_URL"
echo "   - NEXTAUTH_SECRET"
echo "   - NEXTAUTH_URL"
echo "   - GOOGLE_MAPS_API_KEY (optional, for mobile tracking)"
echo ""
echo "2. Set up your database:"
echo "   - If using external database, update DATABASE_URL"
echo "   - Run 'npm run db:push' to initialize schema"
echo ""
echo "3. Test your application:"
echo "   - Check all modules are working"
echo "   - Test AI Assistant functionality"
echo "   - Verify database connections"
echo ""
echo "📚 For more information, see the README.md file"