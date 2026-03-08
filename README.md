# Redocly + OpenAPI Example

This project demonstrates how to generate beautiful API documentation using Redocly and OpenAPI specification.

## Features

- OpenAPI 3.0 specification for API definition
- Redocly for documentation generation
- Express.js server with integrated docs
- Docker Compose setup with volume mounts

## Quick Start

### Using Docker Compose (Recommended)

```bash
# Start both API server and documentation server
docker-compose up

# Start only the API server
docker-compose up api

# Start only the documentation server
docker-compose up docs
```

Access the documentation at: http://localhost:8080

### Local Development

```bash
# Install dependencies
npm install

# Run the API server
npm run dev

# Generate documentation
npm run docs:build

# Preview documentation
npm run docs:serve

# Lint OpenAPI spec
npm run docs:lint
```

## Endpoints

| Endpoint | Description |
|----------|-------------|
| `http://localhost:3000/api/v1/users` | User API |
| `http://localhost:3000/api/v1/products` | Product API |
| `http://localhost:3000/api-docs` | Redoc documentation |
| `http://localhost:3000/openapi.yaml` | OpenAPI spec file |
| `http://localhost:8080/redoc-static.html` | Static docs (after build) |

## Project Structure

```
redocly-openapi-example/
├── api/
│   └── openapi.yaml      # OpenAPI specification
├── src/
│   └── index.ts          # Express server
├── docs/                  # Generated documentation
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── redocly.yaml          # Redocly configuration
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run docs:lint` | Validate OpenAPI spec |
| `npm run docs:build` | Generate static HTML docs |
| `npm run docs:serve` | Preview documentation |
| `npm run docs:bundle` | Bundle OpenAPI spec |

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Organization:** [wakuwaku-lab](https://github.com/wakuwaku-lab)
