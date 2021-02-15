FROM node:12-alpine

WORKDIR /src

COPY package.json /src/package.json

RUN npm install --only=prod

COPY . /src

RUN npm run build