FROM node:14.15.4-alpine as build-stage

WORKDIR /app

COPY package*.json /app/

RUN npm install

COPY ./ /app/

RUN mkdir -p /usr/share/nginx/html/ && env > /usr/share/nginx/html/.env

RUN npm run build

FROM nginx:1.18.0-alpine
COPY --from=build-stage /app/build/ /usr/share/nginx/html
COPY --from=build-stage /app/nginx.conf /etc/nginx/conf.d/default.conf
