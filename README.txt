# Сервис управления пользователями

Простой REST API сервис для управления пользователями, реализованный на:
- TypeScript
- Express
- PostgreSQL
- JWT-аутентификация

Соответствует техническому заданию.

---

## 🛠 Технологии

- Node.js + Express
- TypeScript
- PostgreSQL (через `pg`)
- JWT для аутентификации
- Bcrypt для хеширования паролей

---

## 📦 Установка и запуск

### 1. Клонирование репозитория
```bash
git clone <ваш_репозиторий>
cd <папка_проекта>

---

## SQL для БД

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  birth_date TIMESTAMPTZ NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'user')),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Триггер для обновления updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

---

## Регистрация администратора

curl -X POST http://localhost:3000/api/users/register `
  -H "Content-Type: application/json" `
  -d "{`"full_name`":`"Admin User`", `"birth_date`":`"1980-01-01T00:00:00Z`", `"email`":`"admin@example.com`", `"password`":`"admin123`", `"role`":`"admin`"}"

---

## Регистрация пользователя

curl -X POST http://localhost:3000/api/users/register `
  -H "Content-Type: application/json" `
  -d "{`"full_name`":`"John Doe`", `"birth_date`":`"1995-05-05T00:00:00Z`", `"email`":`"john@example.com`", `"password`":`"john123`"}"

---

## Логин администратора

curl -X POST http://localhost:3000/api/users/login `
  -H "Content-Type: application/json" `
  -d "{`"email`":`"admin@example.com`", `"password`":`"admin123`"}"

---

## Логин пользователя

curl -X POST http://localhost:3000/api/users/login `
  -H "Content-Type: application/json" `
  -d "{`"email`":`"john@example.com`", `"password`":`"john123`"}"

---

## Сохранение токена администратора (вручную)

$adminToken = "вставьте_сюда_jwt_токен_админа"

---

## Сохранение токена пользователя (вручную)

$userToken = "вставьте_сюда_jwt_токен_пользователя"

---

## Получение профиля пользователя (пользователь о себе)

curl -X GET http://localhost:3000/api/users/2 `
  -H "Authorization: Bearer $userToken"

---

## Получение списка всех пользователей (только админ)

curl -X GET http://localhost:3000/api/users/ `
  -H "Authorization: Bearer $adminToken"

---

## Блокировка пользователя (через админа)

curl -X PATCH http://localhost:3000/api/users/2/toggle-status `
  -H "Authorization: Bearer $adminToken"

---

## Попытка логина после блокировки

curl -X POST http://localhost:3000/api/users/login `
  -H "Content-Type: application/json" `
  -d "{`"email`":`"john@example.com`", `"password`":`"john123`"}"

---

## Разблокировка пользователя (через админа)

curl -X PATCH http://localhost:3000/api/users/2/toggle-status `
  -H "Authorization: Bearer $adminToken"




