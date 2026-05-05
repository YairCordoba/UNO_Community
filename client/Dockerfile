FROM node:18-alpine

WORKDIR /app

# Instalar 'serve' globalmente para facilitar
RUN npm install -g serve

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

# Ejecutar el servidor estático
CMD ["serve", "-s", ".", "-p", "3000"]
