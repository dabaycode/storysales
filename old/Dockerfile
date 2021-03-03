FROM node:12-alpine as build

WORKDIR /app

# COPY package.json /app/package.json
COPY . /app/

RUN npm install
RUN npm run build