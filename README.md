
# DevOps Task Manager

A containerized three-tier Task Management application
built to demonstrate practical DevOps concepts.

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Reverse Proxy: Nginx
- Backend: Python FastAPI
- Database: PostgreSQL 16
- ORM: SQLAlchemy
- Containerization: Docker
- Orchestration: Docker Compose

## Architecture

Browser -> Nginx -> FastAPI -> PostgreSQL

## DevOps Concepts Implemented

- Docker images and containers
- Custom Dockerfiles
- Bridge networks
- Network isolation
- Persistent named volumes
- Environment variables
- Reverse proxy
- Database backup and restoration
- Docker Compose
- Health checks
- Service dependencies

## Installation

1. Clone the repository.
2. Copy .env.example to .env.
3. Configure your database password.
4. Create the external PostgreSQL volume:

   docker volume create task_postgres_data

5. Start the application:

   docker compose up -d --build

6. Access the application at localhost:8080.

## Useful Commands

docker compose ps
docker compose logs
docker compose stop
docker compose down

## Future Improvements

- Automated testing
- GitHub Actions CI/CD
- Docker Hub integration
- AWS EC2 deployment
- Application monitoring

