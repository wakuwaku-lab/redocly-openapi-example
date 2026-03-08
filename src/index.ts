import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

const redocHTML = (specUrl: string) => `
<!DOCTYPE html>
<html>
  <head>
    <title>API Documentation</title>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link href="https://fonts.googleapis.com/css?family=Montserrat:300,400,700|Roboto:300,400,700" rel="stylesheet">
    <style>body { margin: 0; padding: 0; }</style>
  </head>
  <body>
    <redoc spec-url="${specUrl}"></redoc>
    <script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
  </body>
</html>
`;

app.get('/openapi.yaml', (_req, res) => {
  try {
    const yamlPath = join(__dirname, '../api/openapi.yaml');
    const yamlContent = readFileSync(yamlPath, 'utf-8');
    res.setHeader('Content-Type', 'application/x-yaml');
    res.send(yamlContent);
  } catch {
    res.status(404).json({ error: 'OpenAPI specification not found' });
  }
});

app.get('/api-docs', (_req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(redocHTML('./openapi.yaml'));
});

app.get('/api/v1/users', (_req, res) => {
  res.json({
    users: [
      { id: '1', email: 'user1@example.com', name: 'User One', createdAt: '2024-01-01T00:00:00Z' }
    ],
    pagination: { page: 1, limit: 10, total: 1, totalPages: 1 }
  });
});

app.get('/api/v1/products', (_req, res) => {
  res.json({
    products: [
      { id: '1', name: 'Sample Product', price: 99.99, inStock: true }
    ]
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Docs: http://localhost:${PORT}/api-docs`);
});
