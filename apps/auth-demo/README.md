# Auth Demo

Stub application demonstrating authentication and authorization patterns with TypeScript, Fastify, and React.

**Status:** This is a stub/template application. Implement your authentication logic here.

## Tech Stack

- **Backend:** Fastify + TypeScript
- **Frontend:** Vite + React + TypeScript
- **Architecture:** REST API with JWT/session-based authentication (to be implemented)

## Quick Start

### From Repository Root

```bash
# Development (need 2 terminals)
npm run dev:auth:server         # Terminal 1: Fastify server on http://localhost:3001
npm run dev:auth:client         # Terminal 2: Vite dev server on http://localhost:5174

# Or run both in parallel (single terminal)
npm run dev:auth

# Production
npm run build:auth              # Build both server and client
npm run start:auth              # Run production server (serves client + API)
```

### From This Directory

```bash
# Server
cd server
npm run dev          # Development server with hot reload
npm run build        # Build for production
npm run start        # Run production server
npm run typecheck    # Type check only

# Client
cd client
npm run dev          # Development with Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run typecheck    # Type check only
```

## Access Points

**Development:**
- Client: `http://localhost:5174` (Vite dev server)
- Server: `http://localhost:3001` (Fastify API)
- Health check: `http://localhost:3001/health`

**Production:**
- Application: `http://localhost:3001` (server serves client)

## Current Stub Implementation

### Server Routes (Stub)

```typescript
POST /api/auth/login       // Login endpoint (returns stub message)
POST /api/auth/register    // Registration endpoint (returns stub message)
POST /api/auth/logout      // Logout endpoint (returns stub message)
GET  /health               // Health check
```

### Client Features (Stub)

- Basic UI with login button
- Status display
- Placeholder for authentication logic

## Implementation Roadmap

### 1. Choose Authentication Strategy

**Option A: JWT (Stateless)**
```typescript
// Install dependencies
npm install jsonwebtoken bcrypt
npm install --save-dev @types/jsonwebtoken @types/bcrypt

// Implement in server/src/index.ts
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
```

**Option B: Session (Stateful)**
```typescript
// Install dependencies
npm install @fastify/session @fastify/cookie

// Implement in server/src/index.ts
import fastifySession from '@fastify/session';
import fastifyCookie from '@fastify/cookie';
```

**Option C: OAuth/Third-Party**
```typescript
// Install dependencies
npm install @fastify/oauth2

// Configure OAuth providers (Google, GitHub, etc.)
```

### 2. Add User Database

**Option: PostgreSQL**
```bash
npm install pg
npm install --save-dev @types/pg
```

**Option: SQLite (Development)**
```bash
npm install better-sqlite3
npm install --save-dev @types/better-sqlite3
```

**Option: MongoDB**
```bash
npm install mongodb
npm install --save-dev @types/mongodb
```

### 3. Implement Password Hashing

```typescript
// In server/src/auth.ts
import bcrypt from 'bcrypt';

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}
```

### 4. Create Auth Middleware

```typescript
// In server/src/middleware/auth.ts
import { FastifyRequest, FastifyReply } from 'fastify';

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    // Verify JWT token or session
    // Attach user to request
  } catch (error) {
    reply.code(401).send({ error: 'Unauthorized' });
  }
}
```

### 5. Build Client Auth Context

```typescript
// In client/src/AuthContext.tsx
import { createContext, useContext, useState } from 'react';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    setUser(data.user);
  };

  // Implement logout and register...

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
```

### 6. Implement Protected Routes

```typescript
// In client/src/ProtectedRoute.tsx
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
```

### 7. Add Login/Register Forms

```typescript
// In client/src/LoginForm.tsx
import { useState } from 'react';
import { useAuth } from './AuthContext';

export function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}
```

## Configuration

### Server Environment Variables

Create `server/.env`:
```env
PORT=3001
HOST=0.0.0.0
NODE_ENV=development
CLIENT_URL=http://localhost:5174
JWT_SECRET=your-secret-key-here-change-in-production
DATABASE_URL=postgresql://user:password@localhost:5432/authdb
```

### Security Checklist

- [ ] Use environment variables for secrets
- [ ] Implement password hashing (bcrypt, argon2)
- [ ] Add rate limiting on auth endpoints
- [ ] Implement CSRF protection
- [ ] Use HTTPS in production
- [ ] Set secure cookie flags (httpOnly, secure, sameSite)
- [ ] Add input validation and sanitization
- [ ] Implement account lockout after failed attempts
- [ ] Add password strength requirements
- [ ] Enable security headers (helmet)

## Common Auth Patterns

### JWT Token Flow
1. User sends credentials to `/api/auth/login`
2. Server validates credentials
3. Server generates JWT token
4. Client stores token (localStorage or httpOnly cookie)
5. Client includes token in Authorization header
6. Server validates token on protected routes

### Session Flow
1. User sends credentials to `/api/auth/login`
2. Server validates credentials
3. Server creates session and sets session cookie
4. Client automatically sends cookie on requests
5. Server validates session on protected routes

### OAuth Flow
1. User clicks "Login with Google/GitHub"
2. Redirect to OAuth provider
3. User authorizes application
4. Redirect back with authorization code
5. Server exchanges code for access token
6. Server creates session or JWT

## Testing

### Manual Testing with curl

```bash
# Register a user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"password123"}'

# Access protected route (with JWT)
curl http://localhost:3001/api/protected \
  -H "Authorization: Bearer <your-jwt-token>"
```

### Unit Tests (To Implement)

```bash
cd server
npm test
```

Create tests in `server/test/`:
- `auth.test.ts` - Authentication logic tests
- `middleware.test.ts` - Middleware tests
- `routes.test.ts` - API endpoint tests

## Production Deployment

### Build
```bash
npm run build:auth  # From root
```

### Run
```bash
NODE_ENV=production npm run start:auth  # From root
```

### Deployment Considerations

**Security:**
- Use strong JWT secrets (32+ random characters)
- Rotate secrets regularly
- Implement refresh tokens
- Add MFA/2FA support
- Monitor for suspicious login attempts

**Performance:**
- Cache user sessions (Redis)
- Rate limit auth endpoints
- Use connection pooling for database

**Monitoring:**
- Log failed login attempts
- Track active sessions
- Monitor token expiration
- Alert on unusual auth patterns

## Example Implementations

### Minimal JWT Example

```typescript
// server/src/auth.ts
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '24h' });
}

export function verifyToken(token: string): { userId: string } {
  return jwt.verify(token, JWT_SECRET) as { userId: string };
}

// server/src/index.ts
fastify.post('/api/auth/login', async (request, reply) => {
  const { username, password } = request.body as LoginRequest;

  // Validate credentials (implement this)
  const user = await validateUser(username, password);

  if (!user) {
    return reply.code(401).send({ error: 'Invalid credentials' });
  }

  const token = generateToken(user.id);
  return { token, user: { id: user.id, username: user.username } };
});

// Protected route example
fastify.get('/api/protected', {
  preHandler: authenticate,
}, async (request, reply) => {
  // request.user is available here
  return { message: 'Protected data' };
});
```

## Further Reading

- **Main Documentation:** [CLAUDE.md](../../CLAUDE.md)
- **Fastify Docs:** https://www.fastify.io/docs/latest/
- **JWT Introduction:** https://jwt.io/introduction
- **OWASP Auth Cheatsheet:** https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- **Fastify Auth Plugin:** https://github.com/fastify/fastify-auth
- **bcrypt:** https://www.npmjs.com/package/bcrypt
