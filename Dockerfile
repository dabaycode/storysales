FROM node:14.15.4-alpine as build-stage
WORKDIR /app
COPY package*.json /app/
RUN npm install
COPY ./ /app/
RUN npm run build && mv build production && rm .env.production
RUN cp .env.staging .env && npm run build && mv build staging

FROM nginx:1.18.0-alpine
COPY --from=build-stage /app/production/ /usr/share/nginx/production
COPY --from=build-stage /app/staging/ /usr/share/nginx/staging
COPY --from=build-stage /app/nginx.conf /etc/nginx/conf.d/default.conf
