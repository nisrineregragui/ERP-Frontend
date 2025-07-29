# Build Project
FROM node:20 as node
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# Deploy Project
FROM nginx:alpine

# Copie du fichier NGINX personnalisé
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# Copie des fichiers Angular buildés
COPY --from=node /app/dist/MiniERP /usr/share/nginx/html

# Expose le port standard HTTP
EXPOSE 80

# Commande de démarrage par défaut (déjà dans l'image nginx)
