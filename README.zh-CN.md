# Redocly + OpenAPI 示例

本项目演示如何使用 Redocly 和 OpenAPI 规范生成美观的 API 文档。

## 功能特性

- OpenAPI 3.0 规范定义 API
- Redocly 生成文档
- Express.js 服务器集成文档
- 使用卷挂载的 Docker Compose 配置

## 快速开始

### 使用 Docker Compose（推荐）

```bash
# 启动 API 服务器和文档服务器
docker-compose up

# 仅启动 API 服务器
docker-compose up api

# 仅启动文档服务器
docker-compose up docs
```

访问文档: http://localhost:8080

### 本地开发

```bash
# 安装依赖
npm install

# 运行 API 服务器
npm run dev

# 生成文档
npm run docs:build

# 预览文档
npm run docs:serve

# 检查 OpenAPI 规范
npm run docs:lint
```

## 端点

| 端点 | 描述 |
|------|------|
| `http://localhost:3000/api/v1/users` | 用户 API |
| `http://localhost:3000/api/v1/products` | 产品 API |
| `http://localhost:3000/api-docs` | Redoc 文档 |
| `http://localhost:3000/openapi.yaml` | OpenAPI 规范文件 |
| `http://localhost:8080/redoc-static.html` | 静态文档（构建后） |

## 项目结构

```
redocly-openapi-example/
├── api/
│   └── openapi.yaml      # OpenAPI 规范
├── src/
│   └── index.ts          # Express 服务器
├── docs/                  # 生成的文档
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── redocly.yaml          # Redocly 配置
```

## 命令

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run docs:lint` | 验证 OpenAPI 规范 |
| `npm run docs:build` | 生成静态 HTML 文档 |
| `npm run docs:serve` | 预览文档 |
| `npm run docs:bundle` | 打包 OpenAPI 规范 |

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Organization:** [wakuwaku-lab](https://github.com/wakuwaku-lab)
