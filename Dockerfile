FROM node:20-alpine
WORKDIR /app
# Inside your Dockerfile
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
CMD ["yarn", "dev"]