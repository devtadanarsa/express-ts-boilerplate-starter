# Express.js TypeScript Boilerplate

A production-ready Express.js boilerplate built with TypeScript, featuring best practices for security, logging, error handling, and development workflow.

## 🚀 Features

- **TypeScript** - Type-safe development with strict TypeScript configuration
- **Express 5** - Latest Express.js framework
- **Security** - Helmet, CORS, and compression middleware pre-configured
- **Logging** - Winston logger with daily rotating file logs
- **Error Handling** - Centralized error handling with custom error classes
- **Development Tools** - Nodemon, ESLint, Prettier for optimal DX
- **Request Logging** - Automatic HTTP request logging with Morgan
- **Graceful Shutdown** - Proper handling of SIGTERM and SIGINT signals
- **Type Checking** - Comprehensive TypeScript configuration with strict mode

## 📁 Project Structure

```
backend-service/
├── src/
│   ├── app.ts                    # Express app configuration
│   ├── server.ts                 # Server entry point
│   ├── config/
│   │   └── logger.ts             # Winston logger configuration
│   ├── middleware/
│   │   ├── error-handler.ts      # Error handling middleware
│   │   └── success-handler.ts    # Success handling middleware
│   │   └── request-logger.ts     # Request logging middleware
│   ├── routes/
│   │   └── index.ts              # API routes
│   └── utils/
│       └── async-handler.ts      # Async error wrapper
├── logs/                         # Application logs (auto-generated)
├── dist/                         # Compiled JavaScript (auto-generated)
├── nodemon.json                  # Nodemon configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## 🛠️ Prerequisites

- Node.js >= 18.x
- npm or yarn

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend-service
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=*

# Logging
LOG_LEVEL=info
```

## 🚀 Getting Started

### Development Mode

Start the development server with hot-reloading:

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

### Production Build

1. Build the TypeScript code:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Type-check without emitting files |

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |
| `CORS_ORIGIN` | CORS allowed origins | `*` |
| `LOG_LEVEL` | Winston log level | `info` |

### TypeScript Configuration

The project uses strict TypeScript settings for maximum type safety:
- Strict mode enabled
- No implicit any
- Unused locals/parameters detection
- Source maps for debugging

## 🛡️ Security Features

- **Helmet.js** - Sets secure HTTP headers
- **CORS** - Configurable Cross-Origin Resource Sharing
- **Compression** - Gzip compression for responses
- **Body Size Limits** - 10MB limit for JSON and URL-encoded payloads

## 📊 Logging

Winston logger with the following features:
- Daily rotating log files
- Separate error log files
- Console logging in development
- JSON format for production logs
- Automatic log rotation (14 days retention, 20MB max size)

Logs are stored in the `logs/` directory:
- `error-YYYY-MM-DD.log` - Error-level logs
- `combined-YYYY-MM-DD.log` - All logs

## 🚨 Error Handling

The boilerplate includes:
- Custom `AppError` class for operational errors
- Centralized error handling middleware
- Automatic 404 handler for undefined routes
- Unhandled promise rejection handling
- Proper error logging with stack traces

### Using Custom Errors

```typescript
import { AppError } from './middleware/error-handler';

throw new AppError('Resource not found', 404);
```

### Async Route Handlers

Use the `asyncHandler` wrapper for async routes:

```typescript
import { asyncHandler } from './utils/async-handler';

router.get('/example', asyncHandler(async (req, res) => {
  const data = await someAsyncOperation();
  res.json(data);
}));
```

## 🏗️ Adding New Routes

1. Create a new route file in `src/routes/`:
```typescript
import { Router } from 'express';
import { asyncHandler } from '../utils/async-handler';

const router = Router();

router.get('/', asyncHandler(async (req, res) => {
  res.json({ message: 'Hello from new route' });
}));

export default router;
```

2. Import and use in `src/routes/index.ts`:
```typescript
import newRoute from './new-route';

router.use('/new-route', newRoute);
```

## 🧪 Testing

Add your preferred testing framework:

```bash
# Jest example
npm install --save-dev jest @types/jest ts-jest supertest @types/supertest
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📮 Support

For issues and questions, please open an issue in the repository.
