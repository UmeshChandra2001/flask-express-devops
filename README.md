# Flask + Express DevOps Deployment Project

## Overview

This project demonstrates deployment of:

- Flask Backend
- Express Frontend
- Nginx Reverse Proxy
- Jenkins CI/CD
- Terraform Infrastructure
- AWS EC2 Ubuntu Server

---

## Architecture

User → Nginx → Flask + Express

---

## Technologies Used

- AWS EC2
- Ubuntu
- Terraform
- Flask
- Express.js
- Jenkins
- PM2
- Nginx

---

## Ports

| Service | Port |
|---------|------|
| Nginx | 80 |
| Flask | 5000 |
| Express | 3000 |
| Jenkins | 8080 |

---

## Setup Steps

### Terraform

```bash
terraform init
terraform apply -auto-approve


Flask Backend


cd flask-backend

python3 -m venv venv

source venv/bin/activate

pip install -r requirements.txt

Express Frontend

cd express-frontend

npm install

Start Applications

pm2 start "venv/bin/gunicorn --bind 0.0.0.0:5000 app:app" --name flask-app

pm2 start server.js --name express-app

Jenkins

Access:

http://SERVER_IP:8080


Author

Umesh Chandra
