# Real Estate API Server

This is the backend server for the Real Estate Platform built with Node.js, Express, and MongoDB.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account for image uploads
- npm or yarn

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   Copy `.env.example` and update with your credentials:
   ```bash
   cp .env.example .env
   ```

3. **Update environment variables:**
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/real-estate
   JWT_SECRET=your-secret-key
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   NODE_ENV=development
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```
The server will start on http://localhost:5000 with auto-reload using Nodemon.

### Production Mode
```bash
npm start
```

## Project Structure

```
server/
├── config/              # Configuration files
│   ├── db.js           # MongoDB connection
│   └── cloudinary.js   # Cloudinary setup
├── controllers/        # Route handlers
│   ├── userController.js
│   ├── propertyController.js
│   ├── bookingController.js
│   ├── favoriteController.js
│   └── adminController.js
├── middleware/         # Custom middleware
│   ├── authMiddleware.js
│   ├── adminMiddleware.js
│   ├── agentMiddleware.js
│   └── upload.js
├── models/            # Database schemas
│   ├── User.js
│   ├── Property.js
│   └── Booking.js
├── routes/            # API routes
│   ├── userRoutes.js
│   ├── propertyRoutes.js
│   ├── bookingRoutes.js
│   ├── favorites.js
│   ├── adminRoutes.js
│   └── agentRoutes.js
├── utils/             # Utility functions
│   ├── responseFormatter.js
│   ├── appError.js
│   ├── constants.js
│   └── validators.js
├── app.js             # Express app setup
├── server.js          # Server entry point
└── package.json       # Dependencies
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update profile (protected)
- `PUT /api/users/profile/password` - Change password (protected)

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create property (agent/admin only)
- `PUT /api/properties/:id` - Update property (protected)
- `DELETE /api/properties/:id` - Delete property (protected)
- `GET /api/properties/my` - Get my properties (agent only)

### Bookings
- `GET /api/bookings` - Get bookings
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/confirm` - Confirm booking (admin)
- `PUT /api/bookings/:id/reject` - Reject booking (admin)

### Favorites
- `GET /api/favorites` - Get favorite properties (protected)
- `POST /api/favorites/:id` - Add to favorites (protected)
- `DELETE /api/favorites/:id` - Remove from favorites (protected)

### Admin
- `GET /api/admin/dashboard` - Admin dashboard (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `PUT /api/admin/users/:id/role` - Update user role (admin only)
- `GET /api/admin/properties` - Get all properties (admin only)
- `DELETE /api/admin/properties/:id` - Delete property (admin only)
- `GET /api/admin/bookings` - Get all bookings (admin only)

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Error Handling

All API responses follow a standard format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cloudinary** - Image upload service
- **cors** - Cross-origin resource sharing
- **multer** - File upload middleware
- **dotenv** - Environment variables
- **nodemon** - Development server auto-reload

## License

ISC
