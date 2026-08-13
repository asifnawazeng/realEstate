# Quick Start Guide

## Prerequisites

- Node.js v14 or higher
- npm or yarn
- MongoDB (local or cloud)
- Cloudinary account (free tier available)
- Git

## Installation & Setup (5 minutes)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/real-estate.git
cd real-estate
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# Required variables:
# - MONGO_URI: MongoDB connection string
# - JWT_SECRET: Any secret string
# - CLOUDINARY credentials (free account at cloudinary.com)

# Start development server
npm run dev
```

**Backend URL:** http://localhost:5000

### 3. Frontend Setup (in a new terminal)

```bash
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

**Frontend URL:** http://localhost:5173

## Getting Cloudinary Credentials (2 minutes)

1. Visit [cloudinary.com](https://cloudinary.com/users/register/free)
2. Sign up for free account
3. Go to Dashboard
4. Copy your:
   - Cloud Name
   - API Key
   - API Secret
5. Add these to your `server/.env`

## Getting MongoDB (2 minutes)

### Option 1: Local MongoDB
```bash
# Install MongoDB locally
# Then add to .env:
MONGO_URI=mongodb://localhost:27017/real-estate
```

### Option 2: MongoDB Atlas (Cloud)
1. Visit [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a cluster
4. Get connection string
5. Add to `server/.env` as MONGO_URI

## Testing the Application

### 1. Register as User
- Go to http://localhost:5173/register
- Fill in details
- Click Register

### 2. Login
- Go to http://localhost:5173/login
- Use credentials from registration

### 3. Browse Properties
- Visit http://localhost:5173/properties
- Click on any property for details

### 4. Create Property (Agent only)
- Change your role in database, or
- Login as agent and go to Create Property

### 5. Admin Panel (Admin only)
- Login with admin account
- Access http://localhost:5173/admin/dashboard

## Common Issues & Solutions

### "Cannot connect to MongoDB"
- Check MONGO_URI in `.env`
- Verify MongoDB is running (if local)
- Check internet connection (if using Atlas)

### "Cloudinary upload failed"
- Verify API credentials in `.env`
- Check file size (max 5MB)
- Supported formats: JPG, PNG, WebP

### "CORS error"
- Check backend is running on port 5000
- Verify VITE_API_BASE_URL in client `.env`

### "Port already in use"
```bash
# Kill process on port 5000 (or 3000)
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

## File Structure Quick Reference

```
real-estate/
├── server/          # Backend (Node.js/Express)
├── client/          # Frontend (React/Vite)
├── .env.example     # Environment template
└── README.md        # Main documentation
```

## Useful Commands

### Backend
```bash
cd server
npm run dev          # Start development server
npm start            # Start production server
npm run lint         # Run ESLint
```

### Frontend
```bash
cd client
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Next Steps

1. Read [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) for detailed architecture
2. Check [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
3. Review [server/README.md](server/README.md) for API documentation
4. Review [client/README.md](client/README.md) for frontend details

## Need Help?

- Check issues on GitHub
- Review error messages carefully
- Check `.env` file configuration
- Verify all services are running

## Quick Test User Credentials

After registration, use:
```
Email: testuser@example.com
Password: Test@123456
```

**Happy coding! 🚀**
