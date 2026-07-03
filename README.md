# Plataforma de encuesta Gedeón

Esta aplicación integra una encuesta de satisfacción con un panel de administración para crear, editar y eliminar preguntas. Las respuestas y las preguntas pueden persistirse en PostgreSQL cuando se define la variable de entorno DATABASE_URL.

## Requisitos

- Node.js 18+
- PostgreSQL (opcional, si no se configura se usará almacenamiento temporal en memoria)

## Instalación

```bash
npm install
```

## Ejecutar la app

### Frontend

```bash
npm run dev
```

### Backend y frontend unidos

```bash
npm start
```

## Configuración de PostgreSQL

Crea una base de datos y define la variable en el archivo .env:

```env
PORT=3001
DATABASE_URL=postgres://usuario:contraseña@localhost:5432/gedeon_survey
```

Si no se define DATABASE_URL, la app funciona con almacenamiento temporal en memoria.

## Funcionalidades incluidas

- Encuesta de satisfacción moderna y sobria
- Panel de administración para gestionar preguntas
- Crear, editar y eliminar preguntas
- Almacenamiento de respuestas en PostgreSQL o memoria
