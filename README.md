# 📋 SPM247 Evaluations - VPM Solutions

## Employee Performance Evaluation System

A complete web system for managing and tracking employee performance evaluations at **VPM Solutions Platform**. It enables supervisors, managers, and administrators to conduct periodic evaluations, define custom criteria, and generate performance reports.

---

## 📑 Table of Contents

- [Project Description](#-project-description)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Environment Variables Configuration](#-environment-variables-configuration)
- [Deployment Instructions](#-deployment-instructions)
  - [Option 1: Docker Deployment (Recommended)](#option-1-docker-deployment-recommended)
  - [Option 2: Manual Deployment](#option-2-manual-deployment)
- [Database Configuration](#-database-configuration)
- [Initial System Access](#-initial-system-access)
- [Roles and Permissions](#-roles-and-permissions)
- [Maintenance](#-maintenance)
- [Troubleshooting](#-troubleshooting)

---

## 📖 Project Description

**SPM247 Evaluations** is a web application developed for VPM Solutions that allows:

- Conducting periodic employee performance evaluations
- Defining custom evaluation criteria with weighted scores
- Managing departments, employees, and evaluation periods
- Viewing statistics and organizational performance reports
- Role-based access control (Administrator, Manager, Supervisor, Employee)

The system supports multiple evaluation types:
- **Supervisor Evaluation**: The supervisor evaluates their subordinate
- **Self-Evaluation**: The employee evaluates themselves
- **Peer Evaluation**: Evaluation between colleagues at the same level
- **Subordinate Evaluation**: The subordinate evaluates their supervisor

---

## ✨ Key Features

| Module | Description |
|--------|-------------|
| 🔐 **Authentication** | Secure login with JWT and HttpOnly cookies |
| 📊 **Dashboard** | Main panel with general statistics |
| 📝 **Evaluations** | Create, edit, and complete evaluations with weighted scoring |
| 👥 **Employees** | Complete employee directory with roles and departments |
| 🏢 **Departments** | Company department management |
| 📅 **Periods** | Evaluation period management (semester, annual, etc.) |
| ✅ **Criteria** | Definition of evaluation criteria by category |
| 📈 **Reports** | Performance statistics and metrics |

---

## 🛠 Technology Stack

| Technology | Version | Usage |
|-----------|---------|-------|
| **Next.js** | 14.2 | React web framework (App Router) |
| **React** | 18.3 | User interface library |
| **TypeScript** | 5.4 | Static typing |
| **Tailwind CSS** | 3.4 | CSS styling framework |
| **Prisma ORM** | 5.14 | Database ORM |
| **PostgreSQL** | 16 | Relational database |
| **Jose (JWT)** | 5.3 | JSON Web Token authentication |
| **Radix UI** | - | Accessible UI components |
| **Lucide React** | - | Iconography |
| **Docker** | - | Containerization for deployment |

---

## 📁 Project Structure

```
spm247-evaluations/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Initial data (seed)
│   └── migrations/            # Database migrations
├── public/                    # Static files
├── src/
│   ├── app/
│   │   ├── api/               # API Routes (Backend)
│   │   │   ├── auth/          # Authentication (login/logout)
│   │   │   ├── evaluations/   # Evaluations CRUD
│   │   │   ├── employees/     # Employees CRUD
│   │   │   ├── departments/   # Departments CRUD
│   │   │   ├── periods/       # Periods CRUD
│   │   │   ├── criteria/      # Criteria CRUD
│   │   │   └── dashboard/     # Statistics
│   │   ├── login/             # Login page
│   │   └── (dashboard)/       # Main dashboard pages
│   │       ├── evaluations/
│   │       ├── employees/
│   │       ├── departments/
│   │       ├── periods/
│   │       ├── criteria/
│   │       └── reports/
│   ├── components/            # Reusable components
│   │   └── ui/                # UI components
│   ├── lib/                   # Utilities and configuration
│   │   ├── prisma.ts          # Prisma client
│   │   ├── auth.ts            # Authentication logic
│   │   └── utils.ts           # Utility functions
│   ├── types/                 # TypeScript type definitions
│   └── middleware.ts          # Authentication middleware
├── .env.example               # Environment variables example
├── docker-compose.yml         # Docker Compose configuration
├── Dockerfile                 # Application Docker image
├── package.json               # Project dependencies
├── tailwind.config.ts         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

---

## 📋 Prerequisites

### For Docker deployment (Recommended):
- **Docker** version 20.10 or higher
- **Docker Compose** version 2.0 or higher
- **Git** to clone the repository
- Minimum **2 GB of RAM** available on the server
- Port **3000** available (application)
- Port **5432** available (PostgreSQL database)

### For manual deployment:
- **Node.js** version 18.17 or higher (recommended: 20 LTS)
- **npm** version 9 or higher
- **PostgreSQL** version 14 or higher
- **Git** to clone the repository
- Minimum **1 GB of RAM** available

---

## 🔧 Environment Variables Configuration

1. Copy the example file:
```bash
cp .env.example .env
```

2. Edit the `.env` file with production values:

```env
# PostgreSQL connection URL
DATABASE_URL="postgresql://postgres:YOUR_SECURE_PASSWORD@localhost:5432/spm247_evaluations"

# Secret key for JWT (IMPORTANT: change in production)
# Generate with: openssl rand -base64 64
JWT_SECRET="LONG_RANDOM_SECRET_KEY"

# Runtime environment
NODE_ENV="production"

# Server port
PORT=3000

# Company name
COMPANY_NAME="VPM Solutions"
```

> ⚠️ **IMPORTANT**: Never use example keys in production. Generate secure and unique keys for each environment.

---

## 🚀 Deployment Instructions

### Option 1: Docker Deployment (Recommended)

This is the simplest and recommended way to deploy on a private server.

#### Step 1: Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/spm247-evaluations.git
cd spm247-evaluations
```

#### Step 2: Configure environment variables
```bash
# Create environment file
cp .env.example .env

# Edit with production values
nano .env
```

Make sure to configure:
- `DB_PASSWORD`: Secure password for PostgreSQL
- `JWT_SECRET`: Secret key for JWT tokens

#### Step 3: Build and start the containers
```bash
# Set environment variables for Docker Compose
export DB_PASSWORD="your_secure_postgres_password"
export JWT_SECRET="your_jwt_secret_key"

# Build and start
docker compose up -d --build
```

#### Step 4: Run database migrations
```bash
# Run migrations
docker compose exec app npx prisma migrate deploy

# Load initial data (admin user, criteria, etc.)
docker compose exec app npx prisma db seed
```

#### Step 5: Verify the deployment
```bash
# Verify that containers are running
docker compose ps

# View logs
docker compose logs -f app
```

The application will be available at: `http://SERVER_IP:3000`

---

### Option 2: Manual Deployment

#### Step 1: Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/spm247-evaluations.git
cd spm247-evaluations
```

#### Step 2: Install dependencies
```bash
npm ci
```

#### Step 3: Configure the PostgreSQL database

Make sure PostgreSQL is installed and running:

```bash
# Create the database
sudo -u postgres psql -c "CREATE DATABASE spm247_evaluations;"

# Create user (optional, you can use the postgres user)
sudo -u postgres psql -c "CREATE USER spm247_user WITH PASSWORD 'your_password';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE spm247_evaluations TO spm247_user;"
```

#### Step 4: Configure environment variables
```bash
cp .env.example .env
nano .env
# Update DATABASE_URL with your PostgreSQL details
```

#### Step 5: Run migrations and seed
```bash
# Generate the Prisma client
npx prisma generate

# Create the database tables
npx prisma migrate deploy

# If this is the first time, create the initial migration
npx prisma migrate dev --name init

# Load initial data
npx prisma db seed
```

#### Step 6: Build the application
```bash
npm run build
```

#### Step 7: Start in production mode
```bash
npm run start
```

#### Step 8 (Optional): Configure as a system service

Create a systemd service file so the application runs automatically:

```bash
sudo nano /etc/systemd/system/spm247-evaluations.service
```

File contents:
```ini
[Unit]
Description=SPM247 Evaluations - VPM Solutions
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/spm247-evaluations
ExecStart=/usr/bin/node .next/standalone/server.js
Restart=on-failure
RestartSec=10
Environment=NODE_ENV=production
Environment=PORT=3000
EnvironmentFile=/path/to/spm247-evaluations/.env

[Install]
WantedBy=multi-user.target
```

```bash
# Enable and start the service
sudo systemctl daemon-reload
sudo systemctl enable spm247-evaluations
sudo systemctl start spm247-evaluations

# Check status
sudo systemctl status spm247-evaluations
```

---

## 🗄 Database Configuration

### Database Schema

The database includes the following tables:

| Table | Description |
|-------|-------------|
| `users` | System users (employees, supervisors, administrators) |
| `departments` | Company departments |
| `evaluation_periods` | Evaluation periods |
| `evaluation_criteria` | Evaluation criteria with weights and categories |
| `evaluations` | Completed evaluations |
| `evaluation_scores` | Individual scores per criterion |

### Useful Database Commands

```bash
# View migration status
npx prisma migrate status

# Create new migration after schema changes
npx prisma migrate dev --name change_description

# Apply migrations in production
npx prisma migrate deploy

# Open Prisma Studio (visual database interface)
npx prisma studio

# Reset the database (CAUTION! Deletes all data)
npx prisma migrate reset
```

---

## 🔑 Initial System Access

After running the seed, a default administrator user is created:

| Field | Value |
|-------|-------|
| **Email** | `admin@vpmsolutions.com` |
| **Password** | `Admin123!` |
| **Role** | Administrator |

> ⚠️ **IMPORTANT**: Change the administrator password immediately after the first login in production.

---

## 👥 Roles and Permissions

| Role | Permissions |
|------|------------|
| **ADMIN** | Full access. User, department, criteria, and all module management |
| **MANAGER** | Create evaluations, manage employees in their area, view general reports |
| **SUPERVISOR** | Create and complete evaluations for their subordinates |
| **EMPLOYEE** | View their own evaluations, perform self-evaluations |

---

## 🔧 Maintenance

### Database Backup
```bash
# With Docker
docker compose exec db pg_dump -U postgres spm247_evaluations > backup_$(date +%Y%m%d).sql

# Without Docker
pg_dump -U postgres spm247_evaluations > backup_$(date +%Y%m%d).sql
```

### Restore Database
```bash
# With Docker
docker compose exec -T db psql -U postgres spm247_evaluations < backup_file.sql

# Without Docker
psql -U postgres spm247_evaluations < backup_file.sql
```

### Update the Application
```bash
# Get latest changes
git pull origin main

# With Docker
docker compose down
docker compose up -d --build
docker compose exec app npx prisma migrate deploy

# Without Docker
npm ci
npx prisma migrate deploy
npm run build
sudo systemctl restart spm247-evaluations
```

### View Logs
```bash
# With Docker
docker compose logs -f app
docker compose logs -f db

# With systemd
sudo journalctl -u spm247-evaluations -f
```

---

## ❓ Troubleshooting

### Database connection error
- Verify that PostgreSQL is running
- Verify that the `DATABASE_URL` variable is correct
- Verify that port 5432 is accessible

### "Unauthorized" error
- Verify that the `JWT_SECRET` variable is configured
- Clear browser cookies and sign in again

### Application won't start
- Check logs: `docker compose logs app` or `journalctl -u spm247-evaluations`
- Verify that port 3000 is not in use: `lsof -i :3000`
- Verify that migrations were run correctly

### Docker image build error
- Verify that Docker has enough disk space
- Try rebuilding without cache: `docker compose build --no-cache`

---

## 📄 License

Private project of **VPM Solutions**. All rights reserved.

---

*Developed for VPM Solutions Platform © 2026*
