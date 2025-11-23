import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const fastify = Fastify({
  logger: {
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  },
});

// CORS
await fastify.register(cors, {
  origin: process.env.CLIENT_URL || 'http://localhost:5174',
  credentials: true,
});

// Health check
fastify.get('/health', async () => ({ status: 'ok', app: 'auth-demo' }));

// Auth routes (stub)
fastify.post('/api/auth/login', async (_request, _reply) => {
  // TODO: Implement login logic
  return { message: 'Login endpoint (stub)' };
});

fastify.post('/api/auth/register', async (_request, _reply) => {
  // TODO: Implement registration logic
  return { message: 'Register endpoint (stub)' };
});

fastify.post('/api/auth/logout', async (_request, _reply) => {
  // TODO: Implement logout logic
  return { message: 'Logout endpoint (stub)' };
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  const clientPath = join(__dirname, '../../client/dist');
  await fastify.register(fastifyStatic, {
    root: clientPath,
    prefix: '/',
  });

  fastify.get('*', async (_request, reply) => {
    return reply.sendFile('index.html');
  });
}

// Start server
const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3001', 10);
    const host = process.env.HOST || '0.0.0.0';

    await fastify.listen({ port, host });
    console.log(`🔐 Auth Demo Server listening on ${host}:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

// Graceful shutdown
const shutdown = async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await fastify.close();
  process.exit(0);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
