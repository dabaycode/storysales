FROM node:12-alpine

WORKDIR /app

COPY package.json /app/package.json
COPY . /app

RUN npm install --only=prod

RUN npm run build