#!/bin/bash
echo "🎬 Setting up Bluma Clone..."
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Install server dependencies
echo "📦 Installing server dependencies..."
cd server && npm install && cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev"
echo ""
echo "This will start both the frontend (port 3000) and server (port 5000)"
echo ""
echo "Demo credentials:"
echo "  Email: demo@bluma.com"
echo "  Password: demo123"
