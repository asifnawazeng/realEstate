# Contributing to Real Estate Platform

Thank you for your interest in contributing to the Real Estate Platform! This document provides guidelines and instructions for contributing.

## Getting Started

1. **Fork the repository**
2. **Clone your fork:**
   ```bash
   git clone https://github.com/yourusername/real-estate.git
   cd real-estate
   ```
3. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## Code Standards

### JavaScript/React
- Use ES6+ syntax
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Run linting before committing:
  ```bash
  npm run lint
  ```

### Commit Messages
- Use clear, descriptive commit messages
- Start with a verb (Add, Fix, Update, Remove, etc.)
- Examples:
  - `Add user authentication`
  - `Fix property listing bug`
  - `Update API documentation`

### Pull Requests
1. Create a descriptive title
2. Include description of changes
3. Reference related issues (#123)
4. Ensure all tests pass
5. Maintain clean commit history

## Project Structure

```
real-estate/
├── server/             # Backend (Node.js/Express)
├── client/             # Frontend (React/Vite)
└── README.md           # Main documentation
```

## Reporting Issues

When reporting issues, please include:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node version, etc.)
- Screenshots if applicable

## Feature Requests

Feature requests are welcome! Please include:
- Clear description of the feature
- Why it would be useful
- Possible implementation approach

## Code Review Process

1. Code review by maintainers
2. Address feedback and comments
3. Re-request review after changes
4. Merge when approved

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (ISC).

Thank you for contributing!
