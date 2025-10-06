# Stage 1: Build Angular app
FROM node:20-alpine AS build
WORKDIR /app

# Copy package.json and package-lock.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy all project files
COPY . .

# Build the Angular app in production mode
RUN npm run build --prod

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy built Angular app from Stage 1
COPY --from=build /app/dist/cnifront /usr/share/nginx/html

# Optional: custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
