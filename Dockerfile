FROM node:lts-alpine

RUN npm install -g serve

EXPOSE 3000

ADD ./build /app

ENTRYPOINT [ "serve", "-p", "3000", "/app" ]