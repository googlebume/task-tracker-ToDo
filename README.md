# Task Tracker

Монорепозиторій для управління задачами з десктопним та мобільним інтерфейсом.

## Технології

### Backend
- **NestJS** - Node.js фреймворк для REST API
- **Prisma** - ORM для роботи з базою даних (SQLite)
- **JWT** - аутентифікація користувачів
- **class-validator** / **class-transformer** - валідація та трансформація DTO

### Frontend
- **Angular** - фреймворк для десктопного додатку
- **Ionic** - фреймворк для мобільного додатку
- **Capacitor** - нативна інтеграція для iOS/Android

## Запуск Backend

```bash
cd backend

# Встановити залежності
npm install

# Налаштувати змінні оточення (створіть .env файл)
# DATABASE_URL="file:./dev.db"
# PORT=5000 (опціонально, за замовчуванням 5000)

# Згенерувати Prisma Client
npx prisma generate

# Запустити міграції (якщо потрібно)
npx prisma migrate dev

# Запустити dev-сервер
npm run start:dev
```

Backend доступний на `http://localhost:5000`

## Запуск Frontend (Desktop)

```bash
cd frontend

# Встановити залежності
npm install

# Запустити dev сервер
npm run start:dev
```

Додаток доступний на `http://localhost:3000`

## Запуск всього проєкту

```bash
# З кореня проєкту
npm install
npm run start:dev
```

## Запуск Mobile App

```bash
cd frontend

# Зібрати проєкт
npm run build

# Додати платформу (перший раз)
npx cap add android
npx cap add ios

# Синхронізувати з нативними проєктами
npx cap sync

# Відкрити в Android Studio / Xcode
npx cap open android
npx cap open ios
```

## API Endpoints

### Authentication

#### POST /api/auth/login
Логін користувача. Пароль - заглушка

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Tasks

#### GET /api/tasks
Отримати всі задачі

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Task title",
    "isCompleated": false,
    "isImportant": true,
    "createdAt": "2026-01-29T10:00:00.000Z",
    "updatedAt": "2026-01-29T10:00:00.000Z",
    "notes": []
  }
]
```

#### POST /api/tasks
Створити задачу

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "New task"
}
```

**Response:**
```json
{
  "id": "uuid",
  "title": "New task",
  "isCompleated": false,
  "isImportant": false,
  "createdAt": "2026-01-29T10:00:00.000Z",
  "updatedAt": "2026-01-29T10:00:00.000Z"
}
```

#### GET /api/tasks/:id
Отримати задачу за ID

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "uuid",
  "title": "Task title",
  "isCompleated": false,
  "isImportant": true,
  "createdAt": "2026-01-29T10:00:00.000Z",
  "updatedAt": "2026-01-29T10:00:00.000Z",
  "notes": [
    {
      "id": "uuid",
      "text": "Note text",
      "createdAt": "2026-01-29T10:00:00.000Z"
    }
  ]
}
```

#### POST /api/tasks/:id/notes
Додати нотатку до задачі

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "text": "Note text"
}
```

**Response:**
```json
{
  "id": "uuid",
  "title": "Task title",
  "isCompleated": false,
  "isImportant": true,
  "createdAt": "2026-01-29T10:00:00.000Z",
  "updatedAt": "2026-01-29T10:00:00.000Z",
  "notes": [
    {
      "id": "uuid",
      "text": "Note text",
      "createdAt": "2026-01-29T10:00:00.000Z"
    }
  ]
}
```
