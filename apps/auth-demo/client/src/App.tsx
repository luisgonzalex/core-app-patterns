import { useState } from 'react';
import type { AuthMessage } from './types';

export default function App() {
  const [status, setStatus] = useState<string>('Ready');

  const handleLogin = async () => {
    setStatus('Logging in...');
    // TODO: Implement authentication logic
    setTimeout(() => setStatus('Logged in'), 1000);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Auth Demo</h1>
      <p>Status: {status}</p>
      <button onClick={handleLogin}>Login</button>
      <p style={{ marginTop: '2rem', color: '#666' }}>
        This is a stub application. Implement authentication logic here.
      </p>
    </div>
  );
}
