# Bank Branches Firebase API

Express TypeScript API with Firebase integration and project structure following Firebase Cloud Functions architecture.

## Project Structure

```
bank-branches-firebase/
├── src/
│   ├── config/              # Configuration files
│   │   ├── firebase.ts      # Firebase Admin SDK initialization
│   │   └── index.ts         # App configuration
│   ├── functions/           # API functions (Cloud Functions style)
│   │   ├── api/             # API function group
│   │   │   └── index.ts     # API routes
│   │   └── index.ts         # Functions router
│   ├── middleware/          # Express middleware
│   │   ├── errorHandler.ts  # Global error handler
│   │   └── index.ts         # Middleware exports
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # Common types
│   ├── utils/               # Utility functions
│   ├── app.ts               # Express app configuration
│   └── index.ts             # Server entry point
├── .env.example             # Environment variables template
├── docker-compose.yml       # Firebase emulator Docker setup
├── firebase.json            # Firebase configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json            # TypeScript configuration
```

## Features

- Express.js with TypeScript
- Firebase Admin SDK integration
- Firebase Emulator support for local development
- Clean architecture following Firebase Cloud Functions pattern
- Error handling middleware

## Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose (for Firebase emulator)
- npm or yarn

## Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env` file from the example:

```bash
cp .env.example .env
```

3. Update the `.env` file with your configuration.

## Development

### Using Docker (Recommended)

Start the Firebase emulator using Docker:

```bash
docker-compose up -d
```

Then start the development server:

```bash
npm run dev
```

### Using Firebase CLI

Alternatively, start both the emulator and server together:

```bash
npm run dev:emulator
```

### Access Points

- API: http://localhost:3000
- Firebase Emulator UI: http://localhost:4000
- Firestore Emulator: localhost:8080
- Auth Emulator: localhost:9099
- Storage Emulator: localhost:9199

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run emulator` - Start Firebase emulators
- `npm run dev:emulator` - Start both emulator and dev server
