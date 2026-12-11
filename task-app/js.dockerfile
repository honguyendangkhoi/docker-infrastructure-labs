FROM node:20-alpine

WORKDIR /app

COPY package*.json /app

RUN npm install

COPY . .

ARG DEFAULT_PORT=3000

EXPOSE $DEFAULT_PORT

CMD ["npm","start"]
