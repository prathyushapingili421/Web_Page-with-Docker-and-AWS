

# 📖 Simple Static Blog Deployment on AWS

This project is a **simple static blog** built with **HTML, CSS, and JavaScript**, then packaged into a **Docker container** and deployed to AWS using **ECR, ECS Fargate, and an Application Load Balancer (ALB)**.

---

## 🚀 Project Overview

* **Type of App**: Static blog (HTML/CSS/JS)
* **Frontend**: Nginx serving static files
* **Containerization**: Docker
* **Registry**: Amazon Elastic Container Registry (**ECR**)
* **Orchestration**: Amazon Elastic Container Service (**ECS Fargate**)
* **Networking**: Application Load Balancer (**ALB**) + EC2 for building/pushing images

---

## 🗂️ Project Structure

```
project-root/
├── index.html        # Blog form and UI:contentReference[oaicite:2]{index=2}
├── styles.css        # Peach + blue theme styling:contentReference[oaicite:3]{index=3}
├── app.js            # Blog form validation, JSON handling, closures:contentReference[oaicite:4]{index=4}
├── Dockerfile        # Container definition (Nginx serving static files)
```

---

## ⚙️ Steps to Deploy

### 1. Build and Push Docker Image

* Install Docker (on local machine or EC2).
* Build image:

  ```bash
  docker build -t blog-image .
  ```
* Authenticate with ECR:

  ```bash
  aws ecr get-login-password --region us-east-1 \
  | docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com
  ```
* Tag & Push:

  ```bash
  docker tag blog-image:latest <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/blog:latest
  docker push <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/blog:latest
  ```

### 2. Create ECS Task Definition

* Launch type: **Fargate**
* Container image: `<ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/blog:latest`
* Container port: **80** (Nginx default)
* Memory/CPU: 0.5 vCPU, 1 GB
* Logging: enable **awslogs**

### 3. Create ECS Cluster and Service

* Cluster type: **Networking only (Fargate)**
* Service type: **Replica**, desired tasks = 1
* Assign **Public IP: Enabled**
* Subnets: at least 2 public subnets
* Security group: allow inbound **HTTP (80)**
* Health check grace: 60s

### 4. Configure Application Load Balancer

* Scheme: Internet-facing
* Listener: HTTP :80
* Target group: IP mode, **traffic-port**, health check path `/`
* Security groups:

  * **ALB SG**: allow inbound port 80 (0.0.0.0/0)
  * **Task SG**: allow inbound from ALB SG

### 5. Test

* Get ALB **DNS name** from the console.
* Open in browser → 🎉 your static blog is live.

---

## 🛠 Common Issues & Fixes

* **Tasks failed to start**: Usually port mismatch → make sure `containerPort = 80` and your app listens on `0.0.0.0:80`.
* **ECR AccessDenied**: Attach `AmazonEC2ContainerRegistryPowerUser` to your IAM user/role.
* **Not accessible publicly**: Confirm ALB SG, Task SG, and public subnets with Public IP enabled.
* **App works locally but not on ECS**: Ensure binding to `0.0.0.0` inside container.

---

## 📌 Tech Used

* **EC2** → to build and push Docker image
* **Docker** → containerize the static site
* **ECR** → store the Docker image
* **ECS Fargate** → run the container without managing servers
* **ALB** → make the blog accessible publicly

---
Link:http://blog-1-523371367.us-east-1.elb.amazonaws.com 
---
<img width="468" height="445" alt="image" src="https://github.com/user-attachments/assets/2f6317cc-418d-4350-879e-6e7bd4cea2d8" />


