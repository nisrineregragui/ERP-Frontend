# Build Project
FROM node:20 as node
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# Deploy Project
FROM nginx:alpine

COPY ./nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=node /app/dist/MiniERP/browser /usr/share/nginx/html

EXPOSE 4200