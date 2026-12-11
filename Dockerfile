FROM node:20-slim
WORKDIR /app
COPY src ./src
EXPOSE 8080
CMD ["node", "src/server.js"]
