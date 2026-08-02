#!/bin/bash

echo "🚀 MediXpert Deployment Setup"
echo "============================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing git repository..."
    git init
    git branch -M main
fi

# Create .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "📁 Creating .gitignore..."
    cat > .gitignore << EOF
node_modules/
.env
.env.local
dist/
build/
*.log
.DS_Store
EOF
fi

echo "📦 Installing dependencies..."

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend && npm install
cd ..

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend && npm install
cd ..

# Install admin dependencies
echo "Installing admin dependencies..."
cd admin && npm install
cd ..

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Ensure local MongoDB is running (default URI: mongodb://127.0.0.1:27017/medixpert)"
echo "2. Copy .env.example to .env in backend/frontend/admin if needed"
echo "3. Start backend: cd backend && npm start"
echo "4. Start admin: cd admin && npm run dev"
echo "5. Start frontend: cd frontend && npm run dev"
echo ""
echo "📖 Check DEPLOYMENT.md for detailed deployment instructions"
