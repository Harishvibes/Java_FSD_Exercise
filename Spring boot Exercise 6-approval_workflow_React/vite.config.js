import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The browser talks only to Vite (http://localhost:5173). Vite forwards every /api call
// to Spring Boot, so page and API share ONE origin: the HttpOnly accessToken cookie and the
// XSRF-TOKEN cookie are first-party cookies and no CORS configuration is needed.
// Backend on another port?  API_TARGET=http://localhost:8081 npm run dev
const API_TARGET = process.env.API_TARGET ?? 'https://approval-workflow-zgga.onrender.com';

// changeOrigin is required for a remote host such as Render: it makes Vite send the target's
// own hostname in the Host header. Without it Render receives "Host: localhost:5173", cannot
// route the request to the service, and the call fails with a 502.
const proxy = {
  '/api': {
    target: API_TARGET,
    changeOrigin: true,
  },
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy,
  },
  preview: {
    proxy,
  },
});
