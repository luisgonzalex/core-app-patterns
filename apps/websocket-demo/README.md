# WebSocket Demo

Production-ready template for building real-time WebSocket applications with TypeScript, Fastify, and React.

![Photo of the UI](../../assets/image.png)

**Live Demo (Render):** https://websocket-sample-1.onrender.com

**Current Demo:** Simple chat application with username management and real-time messaging.

## Tech Stack

- **Backend:** Fastify + TypeScript + ws library
- **Frontend:** Vite + React + TypeScript
- **Architecture:** WebSocket-based real-time communication

## Quick Start

### From Repository Root

```bash
# Development (need 2 terminals)
npm run dev:websocket:server    # Terminal 1: Fastify server on http://localhost:3000
npm run dev:websocket:client    # Terminal 2: Vite dev server on http://localhost:5173

# Or run both in parallel (single terminal)
npm run dev:websocket

# Production
npm run build:websocket         # Build both server and client
npm run start:websocket         # Run production server (serves client + WebSocket)
```

### From This Directory

```bash
# Server
cd server
npm run dev          # Development server with hot reload
npm run build        # Build for production
npm run start        # Run production server
npm run typecheck    # Type check only
npm run test         # Run server tests

# Client
cd client
npm run dev          # Development with Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run typecheck    # Type check only
npm run test         # Run client tests
```

## Access Points

**Development:**
- Client: `http://localhost:5173` (Vite dev server)
- Server: `http://localhost:3000` (Fastify + WebSocket)
- Health check: `http://localhost:3000/health`

**LAN Access (phone/tablet):**
- Find your IP: `ifconfig` (Mac/Linux) or `ipconfig` (Windows)
- Access: `http://<your-ip>:5173` (dev) or `http://<your-ip>:3000` (prod)
- For dev CORS, set `CLIENT_URL=http://<your-ip>:5173` in `server/.env`

## Features

### Current Implementation

- **Real-time messaging** via WebSocket
- **Username management** with localStorage persistence
- **Connection status** indicator
- **Auto-reconnect** with exponential backoff
- **Message history** with auto-scroll
- **System notifications** (user join/leave)
- **"(you)" indicator** for own messages
- **Multiple tabs support** (each tab = unique client)

### Architecture Highlights

**Separation of Concerns:**
```
🔧 Reusable Plumbing          🎮 Pluggable App Logic
├─ WebSocket management        ├─ Chat state
├─ Message routing             ├─ User management
├─ Client tracking             ├─ Message validation
└─ Auto-reconnect              └─ Business rules
```

**Type-Safe Messages:**
- Discriminated unions for client/server messages
- Compile-time type checking
- Runtime parsing with error handling

**Client Architecture:**
- `wsClient.ts` - Reusable WebSocket wrapper (don't modify)
- `App.tsx` - Chat UI implementation (customize freely)
- `types.ts` - Message type definitions (sync with server)

**Server Architecture:**
- `wsServer.ts` - Generic WebSocket plumbing (don't modify)
- `appLogic.ts` - Chat application logic (customize freely)
- `index.ts` - Fastify server setup (rarely modified)
- `types.ts` - Message type definitions (sync with client)

## Configuration

### Server Environment Variables

Create `server/.env`:
```env
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Client WebSocket URL

The client auto-detects the WebSocket URL from `window.location`:
- Development: `ws://localhost:3000` (proxied through Vite)
- Production: Same host as web page, auto-upgrades to `wss://` on HTTPS

## Customization Guide

### Creating a Different App (e.g., Multiplayer Game)

This template is designed to be easily customized for any real-time application:

**1. Define Message Types** (both `client/src/types.ts` and `server/src/types.ts`):
```typescript
export type ClientMessage =
  | { type: 'joinGame'; payload: { playerName: string } }
  | { type: 'makeMove'; payload: { row: number; col: number } };

export type ServerMessage =
  | { type: 'gameState'; payload: GameState }
  | { type: 'moveMade'; payload: Move };
```

**2. Implement Server Logic** (`server/src/appLogic.ts`):
```typescript
interface GameState {
  board: string[][];
  players: Map<string, Player>;
}

export const myGameLogic: AppLogic<GameState> = {
  createInitialState: () => ({ /* ... */ }),
  handleConnect: (state, clientId, helpers) => { /* ... */ },
  handleMessage: (state, { clientId, message, helpers }) => { /* ... */ },
  handleDisconnect: (state, clientId, helpers) => { /* ... */ },
};
```

**3. Build UI** (`client/src/App.tsx`):
```typescript
export default function GameApp() {
  const [gameState, setGameState] = useState<GameState | null>(null);

  useEffect(() => {
    wsClient.on('message', (message) => {
      if (message.type === 'gameState') {
        setGameState(message.payload);
      }
    });
    wsClient.connect();
    return () => wsClient.disconnect();
  }, []);

  return <div>{/* Your game UI */}</div>;
}
```

**4. Test**:
```bash
npm run typecheck    # From root or this directory
npm run dev:websocket
```

See the main [CLAUDE.md](../../CLAUDE.md) for detailed architecture documentation and customization patterns.

## Key Design Patterns

### Client Identification
- Each browser tab gets unique `clientId` from server
- Stored in component state (not localStorage)
- Supports multiple tabs as independent clients

### Message Routing
- Server receives `ClientMessage`, routes to `handleMessage`
- App logic decides how to respond and broadcast
- Type-safe discriminated unions

### State Management
- Server manages authoritative state
- App logic: `(state, event) => mutations + broadcasts`
- Clients receive state updates via broadcasts

### Connection Resilience
- Auto-reconnect on disconnect (client-side)
- Message queueing when disconnected
- Connection cleanup on page unload

## Testing

### Server Tests
```bash
cd server
npm test
```

Tests use Node.js native test runner:
- `test/wsServer.test.ts` - WebSocket server tests
- `test/appLogic.test.ts` - Chat logic tests

### Client Tests
```bash
cd client
npm test
```

Tests use Vitest + React Testing Library:
- `src/App.test.tsx` - Component tests
- `src/test/setupTests.ts` - Test configuration

## Production Deployment

### Build
```bash
npm run build:websocket  # From root
# Or from this directory:
cd server && npm run build
cd client && npm run build
```

### Run
```bash
NODE_ENV=production npm run start:websocket  # From root
# Or from server directory:
cd server && NODE_ENV=production npm start
```

In production:
- Server serves static client files from `client/dist/`
- WebSocket runs on same port as HTTP server
- Use reverse proxy (nginx) for SSL/TLS (wss://)

### Deployment Considerations

**Security:**
- Add authentication (JWT, session cookies)
- Validate all incoming messages
- Rate limit connections and messages
- Sanitize user input

**Performance:**
- Consider Redis for multi-server deployments
- Add message compression for large payloads
- Implement pagination for message history

**Monitoring:**
- Add structured logging (pino)
- Track metrics (active connections, messages/sec)
- Error reporting (Sentry)

**Infrastructure:**
- Use `NODE_ENV=production`
- Reverse proxy (nginx) for SSL/TLS
- Process manager (PM2, systemd)
- Health checks and graceful shutdown (already implemented)

## Troubleshooting

**Types out of sync:**
- Update **both** `server/src/types.ts` and `client/src/types.ts`
- Run `npm run typecheck` to catch mismatches

**WebSocket connection fails:**
- Check server is running: `curl http://localhost:3000/health`
- Verify WebSocket URL in browser console
- Check for CORS issues (dev only)

**Auto-reconnect not working:**
- Check `beforeunload` cleanup isn't interfering
- Verify `maxReconnectAttempts` not exceeded
- Check browser console for errors

**Messages not received:**
- Verify message type is in `ServerMessage` union
- Check `handleMessage` has case for message type
- Confirm `broadcastAll` or `sendTo` is called

## Further Reading

- **Main Documentation:** [CLAUDE.md](../../CLAUDE.md)
- **Fastify Docs:** https://www.fastify.io/docs/latest/
- **Vite Docs:** https://vitejs.dev/guide/
- **React Docs:** https://react.dev/learn
- **WebSocket MDN:** https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/handbook/intro.html
