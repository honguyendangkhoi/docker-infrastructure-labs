# 🐳 Docker Infrastructure Labs

A hands-on infrastructure project demonstrating how to containerize and deploy a web application using Docker, Docker Compose, Nginx, Node.js, and PostgreSQL.

## 📸 Application Preview

<img width="1310" height="645" alt="image" src="https://github.com/user-attachments/assets/a92ecff4-7959-40d8-96c0-d504497c94fe" />

<img width="842" height="361" alt="image" src="https://github.com/user-attachments/assets/717dfa9e-8daa-4338-be15-dfd1ee580ebb" />

![Task Manager Application](docs/images/task-manager.png)

## 🚀 Project Overview

This project is a simple Task Manager web application built with Node.js and PostgreSQL, deployed in a multi-container environment using Docker Compose.

Nginx acts as a reverse proxy, forwarding incoming HTTP requests to the Node.js application, while PostgreSQL handles persistent data storage.

The project focuses on understanding containerization, service communication, reverse proxy configuration, and multi-container application deployment.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| 🐳 Docker | Containerization |
| ⚙️ Docker Compose | Multi-container orchestration |
| 🌐 Nginx | Reverse proxy |
| 🟢 Node.js | Backend application |
| 🚂 Express.js | HTTP server and routing |
| 🐘 PostgreSQL | Relational database |
| 🐧 Ubuntu Server | Deployment environment |

## ✨ Features

- ➕ Add new tasks.
- 🗑️ Delete existing tasks.
- 📋 Display tasks retrieved from PostgreSQL.
- 🔗 Connect the Node.js application to PostgreSQL through Docker networking.
- 🌐 Route incoming HTTP requests through Nginx.
- 💾 Persist application data using PostgreSQL storage.

## 🏗️ Architecture

```text
                Client
                   |
                   | HTTP :8000
                   v
             +-----------+
             |   Nginx   |
             |  :80      |
             +-----------+
                   |
                   | Reverse Proxy
                   v
             +-----------+
             |  Node.js  |
             |  :3000    |
             +-----------+
                   |
                   | PostgreSQL Connection
                   v
             +-----------+
             | PostgreSQL|
             |  :5432    |
             +-----------+
```

All services run as separate Docker containers and communicate through the Docker Compose network.

## 📂 Project Structure

```text
lab-webapp2/
├── db/
│   └── .env
│
├── nginx/
│   ├── default.conf
│   └── nginx.conf
│
├── task-app/
│   ├── server.js
│   ├── package.json
│   └── js.dockerfile
│
├── docker-compose.yaml
└── .gitignore
```

## ⚙️ Deployment

### Prerequisites

- Ubuntu Server or another Linux environment
- Docker Engine
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/honguyendangkhoi/docker-infrastructure-labs.git

cd docker-infrastructure-labs
```

### 2. Configure environment variables

Create `db/.env`:

```env
POSTGRES_DB=your_database
POSTGRES_USER=your_username
POSTGRES_PASSWORD=your_password
POSTGRES_PORT=5432
```

Use your own credentials. Do not commit `.env` files or expose database passwords in the repository.

### 3. Start the application

```bash
docker compose up -d --build
```

### 4. Check running containers

```bash
docker compose ps
```

### 5. Access the application

Open your browser:

```text
http://localhost:8000
```

For a remote VPS, replace `localhost` with the VPS IP address if port 8000 is publicly accessible.

## 🔍 Key Learning Outcomes

- Understanding Docker images, containers, and Dockerfiles.
- Building and managing multi-container applications.
- Configuring Docker Compose services, networks, and volumes.
- Connecting backend applications to PostgreSQL containers.
- Configuring Nginx as a reverse proxy.
- Understanding service-to-service communication using Docker service names.
- Managing application configuration with environment variables.
- Troubleshooting container startup, networking, and configuration issues.

## 👨‍💻 Author

**Hong Nguyen Dang Khoi**

GitHub: [@honguyendangkhoi](https://github.com/honguyendangkhoi)

---

*This project is part of my hands-on learning journey in Linux, Docker, Infrastructure, and DevOps.*
