# Imagen de desarrollo
FROM node:22-slim
EXPOSE 3000
WORKDIR /app

# Primero solo las dependencias, para aprovechar la caché de Docker
COPY package*.json ./
RUN npm install

COPY . .
CMD ["npm", "run", "dev"]
