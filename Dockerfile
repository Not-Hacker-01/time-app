# A small machine that already has Node
FROM node:22-slim
# Work inside this folder
WORKDIR /app
# Copy only what the app needs
COPY server.js index.html ./
# Do not run as admin
USER node
# Start the app
CMD ["node", "server.js"]
