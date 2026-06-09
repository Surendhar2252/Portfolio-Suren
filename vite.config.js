import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// A simple plugin to emulate /api/send-email serverless function locally
function localApiPlugin() {
  return {
    name: 'local-api-emulator',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/send-email' && req.method === 'POST') {
          try {
            let body = '';
            req.on('data', chunk => {
              body += chunk;
            });
            req.on('end', async () => {
              try {
                const parsedBody = JSON.parse(body);
                
                // Read .env file and populate process.env
                const envPath = path.resolve(process.cwd(), '.env');
                if (fs.existsSync(envPath)) {
                  const envContent = fs.readFileSync(envPath, 'utf-8');
                  envContent.split('\n').forEach(line => {
                    const parts = line.split('=');
                    if (parts.length >= 2) {
                      const key = parts[0].trim();
                      const val = parts.slice(1).join('=').trim();
                      if (key) process.env[key] = val;
                    }
                  });
                }
                
                // Dynamically import the handler
                const { default: handler } = await import('./api/send-email.js');
                
                const mockReq = {
                  method: 'POST',
                  body: parsedBody
                };
                
                const mockRes = {
                  status(statusCode) {
                    res.statusCode = statusCode;
                    return this;
                  },
                  json(data) {
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify(data));
                  }
                };
                
                await handler(mockReq, mockRes);
              } catch (err) {
                console.error('Local API Error:', err);
                res.statusCode = 500;
                res.end(JSON.stringify({ error: err.message }));
              }
            });
          } catch (err) {
            console.error('Server error:', err);
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'Internal Server Error' }));
          }
        } else {
          next();
        }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiPlugin()],
  base: '/',
})
