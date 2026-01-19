# Bank Branches Firebase API

TypeScript/Express REST API for managing bank branch data with Firebase Firestore backend.

## Tech Stack

- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Firebase Admin SDK** - Firestore database
- **Zod** - Input validation
- **Jest + Supertest** - Testing

## Project Structure

```
src/
├── config/              # Firebase & app configuration
├── functions/           # API route handlers
│   ├── api/            # Health check endpoints
│   └── branches/       # Branch management endpoints
├── middleware/          # Validation & error handling
├── models/             # Firestore data models
├── types/              # TypeScript interfaces
├── __tests__/          # Shared test utilities
│   ├── fixtures/       # Mock data
│   └── helpers/        # Test helper functions
└── app.ts              # Express app setup
```

## Features

**Bank Branches API** (`/branches`)

- List branches with cursor-based pagination
- Search branches by name (prefix matching)
- Get branch by ID
- Input validation (Zod schemas)
- Configurable result limits (max 100)

**Data Model**

```typescript
{
  id: string
  name: string
  address: string
  city: string
  workingHours: { monday?: string, ... }
  coordinates: { lat: number, lon: number }
  createdAt: Date
  updatedAt: Date
}
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development

```bash
# Start Firebase emulator
npm run emulator

# Start dev server (separate terminal)
npm run dev

# Or start both together
npm run dev:emulator
```

### 3. Seed Database

```bash
npm run seed
```

## Commands

### Development

```bash
npm run dev              # Start dev server with hot reload
npm run emulator         # Start Firebase emulators (Docker)
npm run dev:emulator     # Start emulator + dev server
npm run seed             # Seed 100 sample branches
```

### Testing

```bash
npm test                 # Run all tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report
```

## Endpoints

### Health Check

```
GET /api/health
```

### List Branches

```
GET /branches?limit=10&cursor=xxx&searchTerm=Main
```

**Query Parameters:**

- `limit` (optional): Results per page (1-100, default: 100)
- `cursor` (optional): Pagination cursor (20 chars)
- `searchTerm` (optional): Search by name (min 3 chars)

**Response:**

```json
{
  "status": "success",
  "nextCursor": "abc123...",
  "data": [...]
}
```

### Get Branch by ID

```
GET /branches/:id
```

**Response:**

```json
{
  "status": "success",
  "data": { "id": "...", "name": "...", ... }
}
```

## Access Points

- **API**: http://localhost:3000
- **Emulator UI**: http://localhost:4000
- **Firestore**: localhost:8080

## Testing

**Test Coverage:**

- Input validation (cursor, limit, searchTerm, ID)
- API endpoints (list, get, pagination, search)
- Error handling (404, validation errors)

**Test Structure:**

- Unit tests: Middleware validation
- Integration tests: HTTP endpoints with mocked Firestore

Run tests: `npm test`
