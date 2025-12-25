# ============================
# Stage 1 — Build
# ============================
FROM node:20-alpine AS builder

# Рабочая директория
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем весь проект
COPY . .

# Сборка проекта
RUN npm run build

# ============================
# Stage 2 — Production (Nginx)
# ============================
FROM nginx:alpine

# Копируем собранный проект в папку Nginx
COPY --from=builder /app/dist/ /usr/share/nginx/html/

# Права на папку
RUN chmod -R 755 /usr/share/nginx/html

# Expose порт
EXPOSE 80

# Запуск Nginx
CMD ["nginx", "-g", "daemon off;"]
