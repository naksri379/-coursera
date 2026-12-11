FROM node:20-slim
WORKDIR /app
COPY src ./src
EXPOSE 8000
CMD ["node", "src/server.js"]
