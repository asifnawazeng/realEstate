# Real Estate Platform - Project Documentation

## Overview

The Real Estate Platform is a full-stack web application that allows users to browse, list, book, and manage properties. It features role-based access control with three main user roles: User, Agent, and Admin.

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **File Upload:** Cloudinary
- **Password Hashing:** bcryptjs

### Frontend
- **Library:** React 19
- **Build Tool:** Vite
- **Routing:** React Router v7
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast

## Project Structure

```
real-estate/
├── server/                          # Backend application
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   ├── cloudinary.js           # Cloudinary configuration
│   │   └── config.js               # Environment config
│   ├── controllers/                 # Request handlers
│   │   ├── userController.js
│   │   ├── propertyController.js
│   │   ├── bookingController.js
│   │   ├── favoriteController.js
│   │   └── adminController.js
│   ├── middleware/                  # Express middleware
│   │   ├── authMiddleware.js       # JWT authentication
│   │   ├── adminMiddleware.js      # Admin role check
│   │   ├── agentMiddleware.js      # Agent role check
│   │   ├── errorHandler.js         # Error handling
│   │   ├── notFound.js             # 404 handler
│   │   ├── requestLogger.js        # Request logging
│   │   └── upload.js               # File upload config
│   ├── models/                      # Database schemas
│   │   ├── User.js
│   │   ├── Property.js
│   │   └── Booking.js
│   ├── routes/                      # API endpoints
│   │   ├── userRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── favorites.js
│   │   ├── adminRoutes.js
│   │   └── agentRoutes.js
│   ├── utils/                       # Utility functions
│   │   ├── helpers.js
│   │   ├── validators.js
│   │   ├── constants.js
│   │   ├── responseFormatter.js
│   │   ├── appError.js
│   │   ├── cache.js
│   │   └── regexPatterns.js
│   ├── app.js                       # Express app setup
│   ├── server.js                    # Server entry point
│   └── package.json
│
├── client/                          # Frontend application
│   ├── src/
│   │   ├── components/             # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── PropertyCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── AdminRoute.jsx
│   │   │   ├── AgentRoute.jsx
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   └── Modal.jsx
│   │   ├── context/                # Context API
│   │   │   └── AuthContext.jsx     # Authentication context
│   │   ├── hooks/                  # Custom React hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useFetch.js
│   │   │   ├── useProperties.js
│   │   │   ├── useBookings.js
│   │   │   ├── useFavorites.js
│   │   │   ├── useLoading.js
│   │   │   ├── useForm.js
│   │   │   ├── useDebounce.js
│   │   │   ├── useLocalStorage.js
│   │   │   └── index.js
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Properties.jsx
│   │   │   ├── PropertyDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── MyFavorites.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   ├── CreateProperty.jsx
│   │   │   ├── MyProperties.jsx
│   │   │   ├── AgentDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   ├── AdminProperties.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   └── NotFound.jsx
│   │   ├── layouts/                # Layout components
│   │   │   ├── MainLayout.jsx
│   │   │   └── AdminLayout.jsx
│   │   ├── services/               # API services
│   │   │   ├── api.js             # Axios configuration
│   │   │   └── apiCalls.js        # API call functions
│   │   ├── utils/                  # Utility functions
│   │   │   └── helpers.js
│   │   ├── constants/              # App constants
│   │   │   └── index.js
│   │   ├── data/                   # Mock/static data
│   │   │   ├── properties.js
│   │   │   └── filters.js
│   │   ├── assets/                 # Static assets
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── public/                      # Static files
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── package.json
│   └── README.md
│
├── .prettierrc                      # Prettier configuration
├── .prettierignore                  # Prettier ignore file
├── CONTRIBUTING.md                  # Contribution guidelines
└── PROJECT_DOCUMENTATION.md         # This file
```

## Core Features

### Authentication & Authorization
- User registration and login with JWT
- Password hashing with bcryptjs
- Role-based access control (User, Agent, Admin)
- Protected routes and endpoints

### Property Management
- Browse all properties
- Create, update, delete properties (Agent/Admin)
- Property details and images
- Property filtering and search

### Bookings
- Create property bookings
- View booking history
- Confirm/reject bookings (Admin)
- Booking status tracking

### Favorites
- Save favorite properties
- Manage favorite list
- Quick access to saved properties

### Admin Features
- User management
- Property management
- Booking management
- Dashboard with statistics

## Database Models

### User
- Name, email, password
- Phone number
- Profile image (Cloudinary)
- Role (user, agent, admin)
- Favorites array
- Timestamps

### Property
- Title, description
- Price, location
- Property type
- Bedrooms, bathrooms, square feet
- Amenities
- Images (Cloudinary)
- Agent reference
- Status
- Timestamps

### Booking
- Property reference
- User reference
- Booking date
- Status (pending, confirmed, rejected, etc.)
- Notes
- Timestamps

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": { /* error details in dev mode */ }
}
```

## Authentication Flow

1. User registers or logs in
2. Server generates JWT token
3. Token stored in localStorage (frontend)
4. Token sent with every request in Authorization header
5. Server verifies token with JWT middleware
6. Role checked with role-specific middleware

## Development Workflow

1. Create feature branch from main
2. Make changes following code standards
3. Test changes locally
4. Commit with clear messages
5. Push to your fork
6. Create pull request
7. Address review feedback
8. Merge when approved

## Environment Variables

### Server
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `NODE_ENV` - Environment (development/production)

### Client
- `VITE_API_BASE_URL` - Backend API URL
- `VITE_APP_NAME` - Application name

## Deployment Checklist

- [ ] Update environment variables for production
- [ ] Run build command
- [ ] Test production build locally
- [ ] Set up database backups
- [ ] Configure security headers
- [ ] Set up monitoring
- [ ] Configure CI/CD pipeline
- [ ] Test all features
- [ ] Document deployment process

## Performance Optimization

- Lazy loading for images
- Code splitting with React Router
- Caching strategies
- API request debouncing
- Component memoization

## Security Considerations

- Password hashing with bcryptjs
- JWT token expiration
- CORS configuration
- Input validation and sanitization
- SQL injection prevention (MongoDB)
- XSS protection
- Rate limiting (can be added)

## Future Enhancements

- [ ] Unit and integration tests
- [ ] Advanced search and filtering
- [ ] Reviews and ratings
- [ ] Messaging system
- [ ] Virtual property tours
- [ ] Mobile app
- [ ] Payment integration
- [ ] Analytics dashboard
- [ ] Notification system
- [ ] Email verification

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)

## Support

For issues, questions, or suggestions, please:
1. Check existing issues
2. Create a new issue with detailed information
3. Follow the issue template

## License

This project is licensed under the ISC License.
