# Microservices Demo

A small containerized application workspace with a Node.js/Express backend, frontend folder, Docker Compose configuration, and Kubernetes manifests.

## Repository layout

- `backend/` — Node.js service and Dockerfile
- `frontend/` — frontend application files
- `k8s/` — Kubernetes manifests
- `docker-compose.yml` — local multi-container orchestration

## Prerequisites

- Docker Engine and Docker Compose
- Node.js 20+ only if running the backend outside Docker

## Run with Docker Compose

```bash
docker compose up --build
```

Review the port mappings and service configuration in `docker-compose.yml` before running. The backend is mapped to port 8000 and the frontend to port 3001.

## Kubernetes

Review the manifests under `k8s/` and adapt image names, namespaces, configuration, and secrets for your cluster before applying them.

## Configuration and security

- Create local environment files from documented examples; never commit `.env` files or credentials.
- Do not commit `node_modules`, build output, or macOS `.DS_Store` files.
- Validate container health, service discovery, and Kubernetes readiness before describing this as production-ready.

This repository is a learning/demo project. Verify the application and deployment manifests in your own environment before using it in a portfolio or interview.
