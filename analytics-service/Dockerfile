# Use official Node.js image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all application files
COPY . .

# Expose analytics service port
EXPOSE 5004

# Start the application
CMD ["node", "app.js"]