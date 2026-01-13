# NextGen Pokedex

A modern, full-stack Pokedex application built with React, Vite, Tailwind CSS, and Node.js. This project features a high-performance interface with advanced caching and comparison tools.

## Features

### Core
- **Comprehensive Pokedex**: Browsable list of Pokemon using the PokeAPI.
- **Detailed Profiles**: In-depth statistics, evolutions, and abilities for each Pokemon.
- **Search System**: Fuzzy search with "Did you mean?" suggestions.
- **Favorites**: User-specific favorites list with persistence.

### Advanced
- **Comparison Tool**: Side-by-side analysis of two Pokemon using radar charts.
- **Performance**: Redis caching for API responses and optimized frontend asset delivery.
- **Design**: Responsive, dark-themed UI with glassmorphism and smooth scrolling (Lenis).

## Technology Stack

### Frontend
- React 19
- Vite
- Tailwind CSS 4
- Framer Motion (Animations)
- Recharts (Data Visualization)
- Fuse.js (Fuzzy Search)

### Backend
- Node.js & Express
- MongoDB (Database)
- Redis (Caching)
- JSON Web Token (Authentication)

## Installation

### Prerequisites
- Node.js
- MongoDB
- Redis (Optional, but recommended for caching features)

### Setup

1.  **Clone the repository**

2.  **Install Server Dependencies**
    ```bash
    cd server
    npm install
    ```

3.  **Configure Environment**
    Create a .env file in the server directory:
    ```
    MONGO_URI=your_mongodb_uri
    PORT=5001
    JWT_SECRET=your_jwt_secret
    REDIS_URL=redis://localhost:6379
    ```

4.  **Install Client Dependencies**
    ```bash
    cd client
    npm install
    ```

5.  **Run Development Servers**
    Server:
    ```bash
    cd server
    node server.js
    ```
    Client:
    ```bash
    cd client
    npm run dev
    ```

## Project Structure

- **client/**: React frontend application.
- **server/**: Express backend API.

## License

This project is open source and available under the MIT License.
