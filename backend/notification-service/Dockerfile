FROM node:18

WORKDIR /app

# Copy package.json files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 4004

CMD ["npm", "start"]
