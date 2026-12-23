# TRANSIT enquiry service — standalone Node service.
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=8787 HOST=0.0.0.0
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY server.mjs ./
COPY lib ./lib
EXPOSE 8787
CMD ["node", "server.mjs"]
