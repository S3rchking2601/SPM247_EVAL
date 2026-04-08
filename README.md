# 📋 SPM247 Evaluaciones - VPM Solutions

## Sistema de Evaluación de Desempeño de Empleados

Sistema web completo para la gestión y seguimiento de evaluaciones de desempeño de empleados de **VPM Solutions Platform**. Permite a supervisores, gerentes y administradores realizar evaluaciones periódicas, definir criterios personalizados y generar reportes de rendimiento.

---

## 📑 Tabla de Contenidos

- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Funcionalidades Principales](#-funcionalidades-principales)
- [Stack Tecnológico](#-stack-tecnológico)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Requisitos Previos](#-requisitos-previos)
- [Configuración de Variables de Entorno](#-configuración-de-variables-de-entorno)
- [Instrucciones de Despliegue](#-instrucciones-de-despliegue)
  - [Opción 1: Despliegue con Docker (Recomendado)](#opción-1-despliegue-con-docker-recomendado)
  - [Opción 2: Despliegue Manual](#opción-2-despliegue-manual)
- [Configuración de Base de Datos](#-configuración-de-base-de-datos)
- [Acceso Inicial al Sistema](#-acceso-inicial-al-sistema)
- [Roles y Permisos](#-roles-y-permisos)
- [Mantenimiento](#-mantenimiento)
- [Solución de Problemas](#-solución-de-problemas)

---

## 📖 Descripción del Proyecto

**SPM247 Evaluaciones** es una aplicación web desarrollada para VPM Solutions que permite:

- Realizar evaluaciones de desempeño de empleados de forma periódica
- Definir criterios de evaluación personalizados con pesos ponderados
- Gestionar departamentos, empleados y períodos de evaluación
- Visualizar estadísticas y reportes del rendimiento organizacional
- Controlar acceso basado en roles (Administrador, Gerente, Supervisor, Empleado)

El sistema soporta múltiples tipos de evaluación:
- **Evaluación de Supervisor**: El supervisor evalúa a su subordinado
- **Autoevaluación**: El empleado se evalúa a sí mismo
- **Evaluación de Pares**: Evaluación entre compañeros del mismo nivel
- **Evaluación Subordinada**: Evaluación del subordinado hacia su supervisor

---

## ✨ Funcionalidades Principales

| Módulo | Descripción |
|--------|-------------|
| 🔐 **Autenticación** | Inicio de sesión seguro con JWT y cookies HttpOnly |
| 📊 **Dashboard** | Panel principal con estadísticas generales |
| 📝 **Evaluaciones** | Crear, editar y completar evaluaciones con puntuación ponderada |
| 👥 **Empleados** | Directorio completo de empleados con roles y departamentos |
| 🏢 **Departamentos** | Gestión de departamentos de la empresa |
| 📅 **Períodos** | Gestión de períodos de evaluación (semestral, anual, etc.) |
| ✅ **Criterios** | Definición de criterios de evaluación por categoría |
| 📈 **Reportes** | Estadísticas y métricas de rendimiento |

---

## 🛠 Stack Tecnológico

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| **Next.js** | 14.2 | Framework web React (App Router) |
| **React** | 18.3 | Librería de interfaz de usuario |
| **TypeScript** | 5.4 | Tipado estático |
| **Tailwind CSS** | 3.4 | Framework de estilos CSS |
| **Prisma ORM** | 5.14 | ORM para base de datos |
| **PostgreSQL** | 16 | Base de datos relacional |
| **Jose (JWT)** | 5.3 | Autenticación con JSON Web Tokens |
| **Radix UI** | - | Componentes de interfaz accesibles |
| **Lucide React** | - | Iconografía |
| **Docker** | - | Contenedorización para despliegue |

---

## 📁 Estructura del Proyecto

```
spm247-evaluations/
├── prisma/
│   ├── schema.prisma          # Esquema de base de datos
│   ├── seed.ts                # Datos iniciales (seed)
│   └── migrations/            # Migraciones de BD
├── public/                    # Archivos estáticos
├── src/
│   ├── app/
│   │   ├── api/               # Rutas de API (Backend)
│   │   │   ├── auth/          # Autenticación (login/logout)
│   │   │   ├── evaluations/   # CRUD evaluaciones
│   │   │   ├── employees/     # CRUD empleados
│   │   │   ├── departments/   # CRUD departamentos
│   │   │   ├── periods/       # CRUD períodos
│   │   │   ├── criteria/      # CRUD criterios
│   │   │   └── dashboard/     # Estadísticas
│   │   ├── login/             # Página de inicio de sesión
│   │   └── (dashboard)/       # Páginas del panel principal
│   │       ├── evaluaciones/
│   │       ├── empleados/
│   │       ├── departamentos/
│   │       ├── periodos/
│   │       ├── criterios/
│   │       └── reportes/
│   ├── components/            # Componentes reutilizables
│   │   └── ui/                # Componentes de interfaz
│   ├── lib/                   # Utilidades y configuración
│   │   ├── prisma.ts          # Cliente de Prisma
│   │   ├── auth.ts            # Lógica de autenticación
│   │   └── utils.ts           # Funciones utilitarias
│   ├── types/                 # Definiciones de tipos TypeScript
│   └── middleware.ts          # Middleware de autenticación
├── .env.example               # Ejemplo de variables de entorno
├── docker-compose.yml         # Configuración Docker Compose
├── Dockerfile                 # Imagen Docker de la aplicación
├── package.json               # Dependencias del proyecto
├── tailwind.config.ts         # Configuración de Tailwind CSS
└── tsconfig.json              # Configuración de TypeScript
```

---

## 📋 Requisitos Previos

### Para despliegue con Docker (Recomendado):
- **Docker** versión 20.10 o superior
- **Docker Compose** versión 2.0 o superior
- **Git** para clonar el repositorio
- Mínimo **2 GB de RAM** disponible en el servidor
- Puerto **3000** disponible (aplicación)
- Puerto **5432** disponible (base de datos PostgreSQL)

### Para despliegue manual:
- **Node.js** versión 18.17 o superior (recomendado: 20 LTS)
- **npm** versión 9 o superior
- **PostgreSQL** versión 14 o superior
- **Git** para clonar el repositorio
- Mínimo **1 GB de RAM** disponible

---

## 🔧 Configuración de Variables de Entorno

1. Copiar el archivo de ejemplo:
```bash
cp .env.example .env
```

2. Editar el archivo `.env` con los valores de producción:

```env
# URL de conexión a PostgreSQL
DATABASE_URL="postgresql://postgres:TU_CONTRASEÑA_SEGURA@localhost:5432/spm247_evaluations"

# Clave secreta para JWT (IMPORTANTE: cambiar en producción)
# Generar con: openssl rand -base64 64
JWT_SECRET="CLAVE_SECRETA_LARGA_Y_ALEATORIA"

# Entorno de ejecución
NODE_ENV="production"

# Puerto del servidor
PORT=3000

# Nombre de la empresa
COMPANY_NAME="VPM Solutions"
```

> ⚠️ **IMPORTANTE**: Nunca utilice las claves de ejemplo en producción. Genere claves seguras y únicas para cada entorno.

---

## 🚀 Instrucciones de Despliegue

### Opción 1: Despliegue con Docker (Recomendado)

Esta es la forma más sencilla y recomendada para desplegar en un servidor privado.

#### Paso 1: Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/spm247-evaluations.git
cd spm247-evaluations
```

#### Paso 2: Configurar variables de entorno
```bash
# Crear archivo de entorno
cp .env.example .env

# Editar con los valores de producción
nano .env
```

Asegúrese de configurar:
- `DB_PASSWORD`: Contraseña segura para PostgreSQL
- `JWT_SECRET`: Clave secreta para tokens JWT

#### Paso 3: Construir e iniciar los contenedores
```bash
# Establecer variables de entorno para Docker Compose
export DB_PASSWORD="tu_contraseña_segura_postgres"
export JWT_SECRET="tu_clave_jwt_secreta"

# Construir e iniciar
docker compose up -d --build
```

#### Paso 4: Ejecutar migraciones de base de datos
```bash
# Ejecutar migraciones
docker compose exec app npx prisma migrate deploy

# Cargar datos iniciales (usuario admin, criterios, etc.)
docker compose exec app npx prisma db seed
```

#### Paso 5: Verificar el despliegue
```bash
# Verificar que los contenedores estén corriendo
docker compose ps

# Ver los logs
docker compose logs -f app
```

La aplicación estará disponible en: `http://IP_DEL_SERVIDOR:3000`

---

### Opción 2: Despliegue Manual

#### Paso 1: Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/spm247-evaluations.git
cd spm247-evaluations
```

#### Paso 2: Instalar dependencias
```bash
npm ci
```

#### Paso 3: Configurar la base de datos PostgreSQL

Asegúrese de tener PostgreSQL instalado y ejecutándose:

```bash
# Crear la base de datos
sudo -u postgres psql -c "CREATE DATABASE spm247_evaluations;"

# Crear usuario (opcional, puede usar el usuario postgres)
sudo -u postgres psql -c "CREATE USER spm247_user WITH PASSWORD 'tu_contraseña';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE spm247_evaluations TO spm247_user;"
```

#### Paso 4: Configurar variables de entorno
```bash
cp .env.example .env
nano .env
# Actualizar DATABASE_URL con los datos de tu PostgreSQL
```

#### Paso 5: Ejecutar migraciones y seed
```bash
# Generar el cliente de Prisma
npx prisma generate

# Crear las tablas en la base de datos
npx prisma migrate deploy

# Si es la primera vez, crear la migración inicial
npx prisma migrate dev --name init

# Cargar datos iniciales
npx prisma db seed
```

#### Paso 6: Construir la aplicación
```bash
npm run build
```

#### Paso 7: Iniciar en modo producción
```bash
npm run start
```

#### Paso 8 (Opcional): Configurar como servicio del sistema

Crear archivo de servicio systemd para que la aplicación se ejecute automáticamente:

```bash
sudo nano /etc/systemd/system/spm247-evaluations.service
```

Contenido del archivo:
```ini
[Unit]
Description=SPM247 Evaluaciones - VPM Solutions
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/ruta/a/spm247-evaluations
ExecStart=/usr/bin/node .next/standalone/server.js
Restart=on-failure
RestartSec=10
Environment=NODE_ENV=production
Environment=PORT=3000
EnvironmentFile=/ruta/a/spm247-evaluations/.env

[Install]
WantedBy=multi-user.target
```

```bash
# Habilitar e iniciar el servicio
sudo systemctl daemon-reload
sudo systemctl enable spm247-evaluations
sudo systemctl start spm247-evaluations

# Verificar estado
sudo systemctl status spm247-evaluations
```

---

## 🗄 Configuración de Base de Datos

### Esquema de la Base de Datos

La base de datos incluye las siguientes tablas:

| Tabla | Descripción |
|-------|-------------|
| `users` | Usuarios del sistema (empleados, supervisores, administradores) |
| `departments` | Departamentos de la empresa |
| `evaluation_periods` | Períodos de evaluación |
| `evaluation_criteria` | Criterios de evaluación con pesos y categorías |
| `evaluations` | Evaluaciones realizadas |
| `evaluation_scores` | Puntuaciones individuales por criterio |

### Comandos Útiles de Base de Datos

```bash
# Ver el estado de las migraciones
npx prisma migrate status

# Crear nueva migración después de cambios al esquema
npx prisma migrate dev --name descripcion_del_cambio

# Aplicar migraciones en producción
npx prisma migrate deploy

# Abrir Prisma Studio (interfaz visual para la BD)
npx prisma studio

# Resetear la base de datos (¡CUIDADO! Borra todos los datos)
npx prisma migrate reset
```

---

## 🔑 Acceso Inicial al Sistema

Después de ejecutar el seed, se crea un usuario administrador por defecto:

| Campo | Valor |
|-------|-------|
| **Correo** | `admin@vpmsolutions.com` |
| **Contraseña** | `Admin123!` |
| **Rol** | Administrador |

> ⚠️ **IMPORTANTE**: Cambie la contraseña del administrador inmediatamente después del primer inicio de sesión en producción.

---

## 👥 Roles y Permisos

| Rol | Permisos |
|-----|----------|
| **ADMIN** | Acceso total. Gestión de usuarios, departamentos, criterios y todos los módulos |
| **MANAGER** | Crear evaluaciones, gestionar empleados de su área, ver reportes generales |
| **SUPERVISOR** | Crear y completar evaluaciones de sus subordinados |
| **EMPLOYEE** | Ver sus propias evaluaciones, realizar autoevaluaciones |

---

## 🔧 Mantenimiento

### Respaldo de Base de Datos
```bash
# Con Docker
docker compose exec db pg_dump -U postgres spm247_evaluations > backup_$(date +%Y%m%d).sql

# Sin Docker
pg_dump -U postgres spm247_evaluations > backup_$(date +%Y%m%d).sql
```

### Restaurar Base de Datos
```bash
# Con Docker
docker compose exec -T db psql -U postgres spm247_evaluations < backup_archivo.sql

# Sin Docker
psql -U postgres spm247_evaluations < backup_archivo.sql
```

### Actualizar la Aplicación
```bash
# Obtener últimos cambios
git pull origin main

# Con Docker
docker compose down
docker compose up -d --build
docker compose exec app npx prisma migrate deploy

# Sin Docker
npm ci
npx prisma migrate deploy
npm run build
sudo systemctl restart spm247-evaluations
```

### Ver Logs
```bash
# Con Docker
docker compose logs -f app
docker compose logs -f db

# Con systemd
sudo journalctl -u spm247-evaluations -f
```

---

## ❓ Solución de Problemas

### Error de conexión a la base de datos
- Verificar que PostgreSQL esté ejecutándose
- Verificar que la variable `DATABASE_URL` sea correcta
- Verificar que el puerto 5432 esté accesible

### Error "No autorizado"
- Verificar que la variable `JWT_SECRET` esté configurada
- Limpiar las cookies del navegador e iniciar sesión nuevamente

### La aplicación no inicia
- Verificar los logs: `docker compose logs app` o `journalctl -u spm247-evaluations`
- Verificar que el puerto 3000 no esté en uso: `lsof -i :3000`
- Verificar que las migraciones se ejecutaron correctamente

### Error al construir la imagen Docker
- Verificar que Docker tenga suficiente espacio en disco
- Intentar reconstruir sin caché: `docker compose build --no-cache`

---

## 📄 Licencia

Proyecto privado de **VPM Solutions**. Todos los derechos reservados.

---

*Desarrollado para VPM Solutions Platform © 2026*
