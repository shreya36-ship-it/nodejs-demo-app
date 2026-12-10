# Node.js CI/CD Automation Using GitHub Actions and Docker

## Project Overview

This project demonstrates the automation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline for a Node.js application using GitHub Actions and Docker.

The pipeline automatically installs dependencies, executes unit tests, builds a Docker image, and pushes the image to DockerHub whenever new code is pushed to the `main` branch.

The main objective is to simplify the software delivery process, reduce manual intervention, and ensure reliable application builds through automation.

## Technologies Used

- **Node.js** – Backend application development.
- **JavaScript** – Application programming language.
- **npm** – Package and dependency management.
- **Git & GitHub** – Version control and source code management.
- **GitHub Actions** – CI/CD pipeline automation.
- **Docker** – Application containerization.
- **DockerHub** – Docker image storage and distribution.

## Project Architecture

```text
Developer
   |
   v
Node.js Application
   |
   v
Git Repository
   |
   v
GitHub Repository (main branch)
   |
   v
GitHub Actions Workflow
   |
   +----------------------+
   |                      |
   v                      v
Install Dependencies   Run Unit Tests
   |                      |
   +----------+-----------+
              |
              v
       Build Docker Image
              |
              v
       Push Image to DockerHub
```

## Project Structure

```text
cicd-node-app/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── test/
│   └── app.test.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Application Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shreya36-ship-it/nodejs-demo-app.git
```

### 2. Navigate to the Project Directory

```bash
cd nodejs-demo-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
node app.js
```

The application runs on:

`http://localhost:3000`

## Running Unit Tests

Execute the following command:

```bash
npm test
```

This executes the unit tests configured in the project.

## Docker Configuration

### Build Docker Image

```bash
docker build -t cicd-node-app .
```

### Run Docker Container

```bash
docker run -d -p 3000:3000 --name my-node-app cicd-node-app
```

### Verify Running Containers

```bash
docker ps
```

Access the application through:

`http://localhost:3000`

## CI/CD Pipeline Implementation

The CI/CD pipeline is configured using GitHub Actions.

The workflow is triggered automatically whenever code is pushed to the `main` branch.

### Pipeline Stages

1. **Source Code Checkout:** Retrieves the latest source code from GitHub.
2. **Node.js Setup:** Configures the Node.js environment.
3. **Dependency Installation:** Installs project dependencies using `npm ci`.
4. **Automated Testing:** Executes unit tests using `npm test`.
5. **Docker Setup:** Configures Docker Buildx.
6. **DockerHub Authentication:** Authenticates using GitHub repository secrets.
7. **Docker Image Build:** Builds the application image.
8. **Docker Image Push:** Pushes the image to DockerHub.

## GitHub Secrets Configuration

The following repository secrets are configured under:

GitHub Repository → Settings → Secrets and variables → Actions.

| Secret Name | Description |
|---|---|
| `DOCKERHUB_USERNAME` | DockerHub username |
| `DOCKERHUB_TOKEN` | DockerHub access token |

These secrets allow GitHub Actions to authenticate securely with DockerHub.

## DockerHub Image

Docker images are published to DockerHub under:

```text
DOCKERHUB_USERNAME/nodejs-demo-app:latest
```

Replace `DOCKERHUB_USERNAME` with the actual DockerHub username.

## Benefits of the Project

- Automates application testing and deployment preparation.
- Reduces manual build and deployment activities.
- Ensures consistent application packaging through Docker.
- Improves development workflow efficiency.
- Provides automated testing before publishing images.
- Enables version-controlled CI/CD pipeline management.

## Future Enhancements

- Deploy the Docker container to AWS EC2.
- Implement Kubernetes-based container orchestration.
- Add automated code quality and security scanning.
- Introduce application monitoring and logging.
- Implement staging and production environments.

## Author

**Shreya Princy**

GitHub: https://github.com/shreya36-ship-it

## License

This project is developed for educational and learning purposes.
