# Use official Node image
FROM node:18-bullseye

# Install ffmpeg and other deps
RUN apt-get update && apt-get install -y ffmpeg git ca-certificates && rm -rf /var/lib/apt/lists/*

# Create app directory
WORKDIR /usr/src/app

# Copy package files and install deps
COPY package.json package-lock.json* ./
RUN npm install --production=false

# Copy rest of the app
COPY . .

# Build Next.js app
RUN npm run build

# Expose port (Railway provides PORT env)
EXPOSE 3000

# Start the app using the PORT env (Railway will set PORT)
CMD ["sh", "-c", "npm run start"]
