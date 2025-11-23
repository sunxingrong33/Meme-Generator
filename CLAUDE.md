# CLAUDE.md - AI Assistant Guide for Meme Generator

## Project Overview

This is a **full-stack Meme Generator application** that allows users to upload images, add text overlays (top and bottom), and save generated memes to a MongoDB database. The application consists of a React frontend, Express.js backend, and MongoDB for persistence.

**Key Capabilities:**
- Upload images (JPG, PNG, GIF)
- Add top and bottom text to images
- Server-side meme generation using Canvas API
- Persistent storage in MongoDB
- Gallery view of all created memes
- Delete functionality

---

## Technology Stack

### Frontend (`/client`)
- **React 18** - UI framework with functional components and hooks
- **TypeScript** - Type-safe JavaScript
- **Axios** - HTTP client for API communication
- **React Scripts** - Build tooling (Create React App)
- **CSS** - Vanilla CSS for styling

### Backend (`/server`)
- **Express.js 4** - Web framework
- **TypeScript** - Type-safe server code
- **MongoDB + Mongoose** - Database and ODM
- **Multer** - File upload middleware
- **Canvas** - Server-side image processing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### DevOps
- **Docker & Docker Compose** - Containerization
- **nginx** - Production web server for frontend
- **nodemon** - Development server auto-reload
- **ts-node** - TypeScript execution for development

---

## Directory Structure

```
meme-generator/
├── client/                          # React frontend application
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── MemeGenerator.tsx    # Meme creation form
│   │   │   └── MemeGallery.tsx      # Gallery display
│   │   ├── services/
│   │   │   └── api.ts               # API client with axios
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript type definitions
│   │   ├── App.tsx                  # Main app component
│   │   ├── App.css                  # Main app styles
│   │   ├── index.tsx                # React entry point
│   │   └── index.css                # Global styles
│   ├── Dockerfile                   # Production container config
│   ├── nginx.conf                   # nginx configuration
│   ├── package.json                 # Frontend dependencies
│   └── tsconfig.json                # TypeScript config
│
├── server/                          # Express backend application
│   ├── src/
│   │   ├── controllers/
│   │   │   └── meme.controller.ts   # Business logic for meme operations
│   │   ├── middleware/
│   │   │   └── upload.ts            # Multer file upload config
│   │   ├── models/
│   │   │   └── Meme.ts              # Mongoose schema and model
│   │   ├── routes/
│   │   │   └── meme.routes.ts       # Express routes
│   │   └── server.ts                # Express app entry point
│   ├── uploads/                     # Directory for uploaded images (gitignored)
│   ├── Dockerfile                   # Production container config
│   ├── .env.example                 # Environment variables template
│   ├── package.json                 # Backend dependencies
│   └── tsconfig.json                # TypeScript config
│
├── docker-compose.yml               # Multi-container orchestration
├── package.json                     # Root-level scripts
├── .gitignore                       # Git ignore rules
└── README.md                        # Project documentation (Chinese)
```

---

## Architecture Patterns

### Frontend Architecture

**Component Structure:**
- **App.tsx**: Root component managing global state (memes list, loading, error)
- **MemeGenerator.tsx**: Form component for creating memes
- **MemeGallery.tsx**: Display component for showing meme grid

**State Management:**
- Uses React hooks (useState, useEffect)
- No external state management library
- Props drilling for parent-child communication
- Callback functions for child-to-parent communication

**API Communication:**
- Centralized in `/client/src/services/api.ts`
- Uses axios with proper TypeScript typing
- API URL configurable via `REACT_APP_API_URL` env variable
- Proxy configured in `package.json` for development: `"proxy": "http://localhost:5000"`

### Backend Architecture

**MVC-like Pattern:**
- **Routes** (`/routes`): Define endpoints and HTTP methods
- **Controllers** (`/controllers`): Handle business logic
- **Models** (`/models`): Define Mongoose schemas
- **Middleware** (`/middleware`): Reusable request processors

**File Upload Flow:**
1. Client uploads image via multipart/form-data
2. Multer middleware saves original image to `/uploads`
3. Controller loads image using Canvas API
4. Text is rendered on image using Canvas
5. Final meme saved as new PNG file
6. Both original and generated files stored
7. Database record created with reference to generated file

**Error Handling:**
- Try-catch blocks in all async controller methods
- Consistent error response format: `{ error: string }`
- Unhandled promise rejection handler in server.ts
- MongoDB connection errors terminate process

---

## Key Code Conventions

### TypeScript Usage

**Interfaces and Types:**
- All data structures have TypeScript interfaces
- Located in `client/src/types/index.ts` and model files
- Use `interface` for object shapes (e.g., `IMeme`, `ApiResponse`)
- Express types: `Request`, `Response` from '@types/express'

**Example Interface:**
```typescript
export interface Meme {
  _id: string;
  imageUrl: string;
  topText: string;
  bottomText: string;
  createdAt: string;
}
```

### Naming Conventions

- **Components**: PascalCase (e.g., `MemeGenerator`)
- **Files**: PascalCase for components, camelCase for utilities
- **Variables/Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE for env variables
- **Database Models**: PascalCase, singular (e.g., `Meme`)
- **Routes**: lowercase with hyphens (e.g., `/api/memes`)

### API Response Format

**Success Response:**
```json
{
  "success": true,
  "meme": { ... },        // Single resource
  "memes": [ ... ]        // Multiple resources
}
```

**Error Response:**
```json
{
  "error": "Error message here"
}
```

---

## Database Schema

### Meme Model (`server/src/models/Meme.ts`)

```typescript
{
  imageUrl: String (required),      // Path to generated meme file
  topText: String (default: ''),    // Top text overlay
  bottomText: String (default: ''), // Bottom text overlay
  createdAt: Date (default: now)    // Creation timestamp
}
```

**Notes:**
- MongoDB auto-generates `_id` field
- `imageUrl` is a relative path (e.g., `/uploads/meme-123456.png`)
- Text fields can be empty strings
- Sorted by `createdAt` descending when fetching all

---

## API Endpoints

All endpoints prefixed with `/api/memes`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| POST | `/` | Create meme | `multipart/form-data`<br>- `image`: File<br>- `topText`: string<br>- `bottomText`: string | `{ success: true, meme: Meme }` |
| GET | `/` | Get all memes | None | `{ success: true, memes: Meme[] }` |
| GET | `/:id` | Get single meme | None | `{ success: true, meme: Meme }` |
| DELETE | `/:id` | Delete meme | None | `{ success: true, message: string }` |

**Health Check:**
- `GET /api/health` - Returns `{ status: 'ok', message: string }`

**Static Files:**
- `/uploads/*` - Serves uploaded and generated meme images

---

## Development Workflow

### Environment Setup

1. **Install dependencies:**
   ```bash
   npm run install:all
   # OR manually:
   # npm install && cd server && npm install && cd ../client && npm install
   ```

2. **Configure environment:**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your MongoDB URI
   ```

3. **Start MongoDB:**
   ```bash
   # Local installation:
   mongod

   # OR Docker:
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

4. **Run development servers:**
   ```bash
   # From root directory (runs both):
   npm run dev

   # OR separately:
   npm run server  # Backend on :5000
   npm run client  # Frontend on :3000
   ```

### Development Commands

**Root directory:**
- `npm run dev` - Run both frontend and backend concurrently
- `npm run server` - Run backend only
- `npm run client` - Run frontend only
- `npm run install:all` - Install all dependencies

**Server (`/server`):**
- `npm run dev` - Development mode with nodemon
- `npm run build` - Compile TypeScript to `/dist`
- `npm start` - Run compiled production code

**Client (`/client`):**
- `npm start` - Development server (port 3000)
- `npm run build` - Production build to `/build`
- `npm test` - Run tests

### TypeScript Compilation

Both frontend and backend use TypeScript:
- **Client**: Compiled by React Scripts automatically
- **Server**: Uses ts-node for dev, compiles to `/dist` for production
- Type checking happens during build/runtime

---

## File Upload Configuration

### Multer Settings (`server/src/middleware/upload.ts`)

- **Destination**: `server/uploads/` (auto-created if missing)
- **Filename format**: `meme-{timestamp}-{random}.{ext}`
- **Allowed types**: JPEG, JPG, PNG, GIF
- **Size limit**: 5MB
- **Validation**: Both extension and MIME type checked

### Canvas Image Processing

**Text Rendering:**
- Font: Impact (bold)
- Font size: `image.width / 12`
- Fill color: White
- Stroke color: Black
- Stroke width: `fontSize / 20`
- Text alignment: Center
- Text transform: Uppercase
- Position: Top text near top, bottom text near bottom

---

## Docker Deployment

### Services (docker-compose.yml)

1. **mongodb**: MongoDB container (port 27017)
2. **server**: Express API (port 5000)
3. **client**: React app via nginx (port 3000→80)

**Build and run:**
```bash
docker-compose build
docker-compose up -d
```

**Environment variables for server container:**
- `PORT=5000`
- `MONGODB_URI=mongodb://mongodb:27017/meme-generator`
- `NODE_ENV=production`

---

## Common Development Tasks

### Adding a New API Endpoint

1. **Define route** in `server/src/routes/meme.routes.ts`
2. **Implement controller method** in `server/src/controllers/meme.controller.ts`
3. **Update API client** in `client/src/services/api.ts`
4. **Add TypeScript types** if needed in `client/src/types/index.ts`

### Adding a New React Component

1. Create component file in `client/src/components/`
2. Define props interface
3. Import and use in parent component
4. Add styles to component-specific CSS or App.css

### Modifying Database Schema

1. Update interface in `server/src/models/Meme.ts`
2. Update Mongoose schema
3. Update TypeScript interface in `client/src/types/index.ts`
4. Update API responses in controller
5. **Note**: Mongoose auto-migrates, but consider data migration for existing records

### Adding Environment Variables

1. **Server**: Add to `server/.env.example` and `server/.env`
2. **Client**: Prefix with `REACT_APP_` and add to `.env` in client directory
3. Update docker-compose.yml if needed
4. Document in this file

---

## Testing Strategy

### Current State
- No automated tests currently implemented
- Test scripts exist in package.json but not configured

### Recommended Testing Approach

**Backend:**
- Unit tests for controllers (Jest + Supertest)
- Integration tests for API endpoints
- Mock MongoDB with mongodb-memory-server
- Test file uploads with mock multipart data

**Frontend:**
- Component tests with React Testing Library
- Integration tests for user flows
- Mock API calls with MSW or jest.mock

---

## Code Quality Guidelines

### When Making Changes

1. **Type Safety**: Always use TypeScript types, avoid `any`
2. **Error Handling**: Wrap async operations in try-catch
3. **Consistent Responses**: Follow API response format conventions
4. **File Cleanup**: Delete associated files when deleting database records
5. **Validation**: Validate user input on both client and server
6. **Security**: Never trust client input, sanitize file uploads

### Code Style

- **Indentation**: 2 spaces
- **Quotes**: Single quotes for TS/JS
- **Semicolons**: Used consistently
- **Async/Await**: Preferred over promises
- **Arrow Functions**: Preferred for callbacks and functional components
- **Destructuring**: Use when extracting multiple properties

### Security Considerations

- File upload restricted to images only (MIME type + extension check)
- File size limited to 5MB
- CORS enabled (configure allowed origins for production)
- Environment variables for sensitive data
- MongoDB connection errors don't expose credentials
- No authentication system (consider adding for production)

---

## Troubleshooting Guide

### MongoDB Connection Issues
- **Check**: MongoDB service is running
- **Check**: `MONGODB_URI` in `.env` is correct
- **Check**: MongoDB port (27017) is not blocked
- **Fix**: Restart MongoDB service or use Docker container

### Port Conflicts
- **Frontend default**: 3000
- **Backend default**: 5000
- **Fix**: Change `PORT` in `server/.env` or use `PORT=3001 npm start`

### Image Upload Failures
- **Check**: `server/uploads` directory exists and is writable
- **Check**: File is under 5MB
- **Check**: File is valid image format (JPG/PNG/GIF)
- **Check**: Disk space available

### TypeScript Compilation Errors
- **Fix**: Run `npm install` to ensure dependencies match
- **Fix**: Delete `node_modules` and reinstall
- **Fix**: Check TypeScript version compatibility

### CORS Errors in Development
- **Check**: Proxy setting in `client/package.json`
- **Check**: Backend CORS middleware is enabled
- **Fix**: Ensure backend is running on port 5000

### Canvas/Image Processing Errors
- **Check**: Canvas native dependencies installed correctly
- **Fix**: May require system-level packages (Cairo, etc.)
- **Docker**: Use provided Dockerfile for consistent environment

---

## Important File Locations

### Configuration Files
- **Client package.json**: `/client/package.json` (contains proxy config)
- **Server package.json**: `/server/package.json`
- **Environment config**: `/server/.env` (create from `.env.example`)
- **TypeScript configs**: `/server/tsconfig.json`, `/client/tsconfig.json`
- **Docker**: `/docker-compose.yml`, `/client/Dockerfile`, `/server/Dockerfile`
- **Nginx**: `/client/nginx.conf`

### Core Application Files
- **Server entry**: `/server/src/server.ts`
- **Client entry**: `/client/src/index.tsx`
- **Main app**: `/client/src/App.tsx`
- **API client**: `/client/src/services/api.ts`
- **Type definitions**: `/client/src/types/index.ts`, `/server/src/models/Meme.ts`

---

## Git Workflow

### Branch Strategy
- Development happens on feature branches
- Branch naming: `claude/claude-md-{session-id}`
- Always push to the designated branch

### Commit Guidelines
- Write clear, descriptive commit messages
- Focus on the "why" rather than the "what"
- Use conventional commit style when appropriate
- Don't commit sensitive files (.env, uploads/)

### .gitignore Coverage
- `node_modules/` - Dependencies
- `.env` - Environment variables
- `dist/`, `build/` - Compiled output
- `uploads/` - User-uploaded files
- `*.log` - Log files

---

## Performance Considerations

### Image Processing
- Canvas operations are CPU-intensive
- Large images take longer to process
- Consider implementing job queue for production
- File size limit helps prevent resource exhaustion

### Database Queries
- Memes sorted by `createdAt` descending (newest first)
- Consider pagination for large galleries
- Index on `createdAt` recommended for production

### Frontend Optimization
- Images served as static files (fast)
- Could add lazy loading for gallery
- Could implement infinite scroll for large collections
- Production build includes minification and optimization

---

## Future Enhancement Ideas

### Suggested Features
- User authentication and authorization
- User-specific meme galleries
- Image editing controls (brightness, contrast, filters)
- Custom fonts and text styling options
- Share to social media functionality
- Tag/category system for memes
- Search and filter capabilities
- Rate limiting for uploads
- Image optimization/compression
- CDN integration for uploaded files

### Technical Improvements
- Add automated testing
- Implement pagination
- Add request validation middleware (e.g., express-validator)
- Set up CI/CD pipeline
- Add monitoring and logging (e.g., Winston, Morgan)
- Implement caching layer (Redis)
- Add image optimization pipeline
- Set up error tracking (e.g., Sentry)

---

## Quick Reference Commands

```bash
# Setup
npm run install:all                  # Install all dependencies
cp server/.env.example server/.env   # Create environment config

# Development
npm run dev                          # Run full stack
npm run server                       # Backend only
npm run client                       # Frontend only

# Production Build
cd server && npm run build           # Compile backend
cd client && npm run build           # Build frontend

# Docker
docker-compose build                 # Build containers
docker-compose up -d                 # Start services
docker-compose down                  # Stop services
docker-compose logs -f               # View logs

# Database
mongod                               # Start local MongoDB
docker run -d -p 27017:27017 mongo  # MongoDB in Docker
```

---

## Contact and Resources

- **Documentation**: See README.md (Chinese)
- **Issues**: Report via repository issues
- **API Testing**: Use Postman, curl, or Thunder Client

---

**Last Updated**: 2025-11-23
**Project Version**: 1.0.0
