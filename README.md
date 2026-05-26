# 🛒 Mi Tienda Online - SPA Full-Stack

Proyecto integrador que incluye Laravel 11 (API REST), Vue.js 3, Pinia, Vue Router y subida de archivos mediante FormData.

## 🚀 Requisitos Previos
- PHP 8.2+
- Composer
- Node.js y npm
- MySQL

## ⚙️ Instalación del Backend (Laravel)
1. Entrar a la carpeta raíz del backend.
2. Copiar el archivo de entorno: `cp .env.example .env`
3. Instalar dependencias: `composer install`
4. Generar la key: `php artisan key:generate`
5. Configurar la base de datos en el archivo `.env`.
6. Correr las migraciones: `php artisan migrate`
7. Crear el enlace simbólico para imágenes: `php artisan storage:link`
8. Iniciar el servidor: `php artisan serve`

## 💻 Instalación del Frontend (Vue)
1. Entrar a la carpeta del frontend: `cd frontend`
2. Instalar dependencias: `npm install`
3. Iniciar el servidor de desarrollo: `npm run dev`

## ✨ Funcionalidades
- CRUD completo protegido con Laravel Sanctum.
- Gestión de estado global con Pinia y persistencia local.
- Subida y visualización de imágenes multimedia.