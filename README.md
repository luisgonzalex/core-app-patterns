# Core App Patterns Monorepo

A multi-app monorepo demonstrating core application patterns with **TypeScript**, **Fastify**, and **React**.

![Photo of the UI](./assets/image.png)

**Live Demo (Render):** https://websocket-sample-1.onrender.com

This monorepo contains multiple independent applications showcasing different architectural patterns and best practices for building modern web applications.

## 📦 Applications

### 1. [WebSocket Demo](./apps/websocket-demo/)
Production-ready template for building real-time WebSocket applications.

- **Current Demo:** Chat application with real-time messaging
- **Tech:** Fastify + TypeScript + ws library + React + Vite
- **Ports:** Server: 3000, Client: 5173

### 2. [Auth Demo](./apps/auth-demo/)
Authentication and authorization patterns (stub application).

- **Status:** Stub/template ready for implementation
- **Tech:** Fastify + TypeScript + React + Vite
- **Ports:** Server: 3001, Client: 5174

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd core-app-patterns

# Install all dependencies (root + all apps)
npm install
```

### Development

**WebSocket Demo:**
```bash
# Option 1: Run both in parallel (single terminal)
npm run dev:websocket

# Option 2: Run separately (two terminals)
npm run dev:websocket:server    # Terminal 1: http://localhost:3000
npm run dev:websocket:client    # Terminal 2: http://localhost:5173
```

**Auth Demo:**
```bash
# Option 1: Run both in parallel (single terminal)
npm run dev:auth

# Option 2: Run separately (two terminals)
npm run dev:auth:server         # Terminal 1: http://localhost:3001
npm run dev:auth:client         # Terminal 2: http://localhost:5174
```

### Production Build

**WebSocket Demo:**
```bash
npm run build:websocket         # Build both server and client
npm run start:websocket         # Start production server
```

**Auth Demo:**
```bash
npm run build:auth              # Build both server and client
npm run start:auth              # Start production server
```

**All Apps:**
```bash
npm run build                   # Build all apps
```

## 📁 Monorepo Structure

```
core-app-patterns/
├── apps/
│   ├── websocket-demo/              # WebSocket chat application
│   │   ├── client/                  # React + Vite frontend
│   │   │   ├── src/
│   │   │   │   ├── wsClient.ts      # 🔧 WebSocket wrapper (reusable)
│   │   │   │   ├── App.tsx          # 🎮 Chat UI (customizable)
│   │   │   │   └── types.ts         # 📦 Message types
│   │   │   └── package.json         # @apps/websocket-demo-client
│   │   ├── server/                  # Fastify + WebSocket backend
│   │   │   ├── src/
│   │   │   │   ├── index.ts         # 🔧 Fastify setup
│   │   │   │   ├── wsServer.ts      # 🔧 WebSocket plumbing
│   │   │   │   ├── appLogic.ts      # 🎮 Chat logic (customizable)
│   │   │   │   └── types.ts         # 📦 Message types
│   │   │   └── package.json         # @apps/websocket-demo-server
│   │   └── README.md                # WebSocket-specific docs
│   │
│   └── auth-demo/                   # Authentication demo (stub)
│       ├── client/                  # React + Vite frontend
│       │   ├── src/
│       │   │   ├── App.tsx          # Auth UI (stub)
│       │   │   └── types.ts         # Auth types
│       │   └── package.json         # @apps/auth-demo-client
│       ├── server/                  # Fastify backend
│       │   ├── src/
│       │   │   ├── index.ts         # Fastify + auth routes (stub)
│       │   │   └── types.ts         # Auth types
│       │   └── package.json         # @apps/auth-demo-server
│       └── README.md                # Auth-specific docs
│
├── assets/                          # Shared assets
├── tsconfig.base.json               # Shared TypeScript config
├── package.json                     # Root workspace config
├── CLAUDE.md                        # Architecture documentation
└── README.md                        # This file
```

**Legend:**
- 🔧 **Reusable plumbing** - Framework-like code, keep for all apps
- 🎮 **Pluggable logic** - App-specific code, customize freely
- 📦 **Shared types** - Update to match your protocols

Each application is a standalone workspace with its own dependencies and can be developed/deployed independently.

## 🛠️ Working with the Monorepo

### Workspace Commands

```bash
# Type-check all apps
npm run typecheck

# Run tests for all apps
npm run test

# Build all apps
npm run build
```

### Adding a New App

1. Create app structure: `apps/my-new-app/client` and `apps/my-new-app/server`
2. Copy package.json from existing apps and update names
3. Create `apps/my-new-app/README.md` with app-specific docs
4. Add scripts to root `package.json`:
   ```json
   "dev:myapp:server": "npm run dev --workspace=@apps/my-new-app-server",
   "dev:myapp:client": "npm run dev --workspace=@apps/my-new-app-client",
   "dev:myapp": "npm run dev:myapp:server & npm run dev:myapp:client"
   ```
5. Run `npm install` to link workspaces

### Shared Configuration

**TypeScript:** All apps extend `tsconfig.base.json` for consistent compiler options:
- Strict mode enabled
- Unused variable checking
- Fall-through case checking

**Workspaces:** npm automatically links internal dependencies and hoists common packages to root `node_modules/`.

## 📚 Documentation

Each application has its own detailed README with app-specific documentation:

- **[WebSocket Demo README](./apps/websocket-demo/README.md)** - Full guide to WebSocket architecture, customization, and deployment
- **[Auth Demo README](./apps/auth-demo/README.md)** - Implementation roadmap for authentication patterns
- **[CLAUDE.md](./CLAUDE.md)** - Comprehensive architecture documentation and Claude Code guidance

## 🧪 Example Apps You Can Build

Using the WebSocket Demo as a base:

- 💬 **Chat applications** (current demo)
- 🎮 **Multiplayer games** (tic-tac-toe, chess, card games)
- 🎨 **Collaborative tools** (whiteboards, code editors)
- 📊 **Real-time dashboards** (stock tickers, analytics)
- 🎵 **Music collaboration** (jam sessions, DJ mixing)
- 🤝 **Party games** (trivia, drawing games, word games)

Using the Auth Demo as a base:

- 🔐 **User authentication** (JWT, sessions, OAuth)
- 👥 **User management** (profiles, roles, permissions)
- 🔑 **Password reset flows**
- 📧 **Email verification**
- 🛡️ **Multi-factor authentication (MFA)**

## 🐛 Troubleshooting

**Workspace not found errors:**
- Run `npm install` from root to link all workspaces
- Ensure workspace names in package.json match directory structure

**Port conflicts:**
- WebSocket Demo: ports 3000 (server) and 5173 (client)
- Auth Demo: ports 3001 (server) and 5174 (client)
- Check for processes using ports: `lsof -i :3000` (Mac/Linux) or `netstat -ano | findstr :3000` (Windows)

**TypeScript errors:**
- Run `npm run typecheck` to check all apps
- Ensure all tsconfig files extend `tsconfig.base.json`
- Check that types are synced between client and server

**Build failures:**
- Delete `node_modules/` and `package-lock.json`, then run `npm install`
- Ensure Node.js version >= 18: `node --version`

For app-specific troubleshooting, see the README in each app directory.

## 📚 Learn More

- **Monorepo with npm workspaces:** https://docs.npmjs.com/cli/v7/using-npm/workspaces
- **Fastify:** https://www.fastify.io/
- **Vite:** https://vitejs.dev/
- **React:** https://react.dev/
- **TypeScript:** https://www.typescriptlang.org/

## 📄 License

ISC
