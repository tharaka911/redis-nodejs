# Local Deployment Guide

This guide will help you set up and run the HNB USD Redis project locally for development.

---

## Prerequisites

- **Node.js** (v18 or above recommended)
- **npm** (comes with Node.js)
- **Docker & Docker Compose** (for Redis)

---

## 1. Clone the Repository

```bash
git clone https://github.com/tharaka911/redis-nodejs.git
cd redis-nodejs
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Start Redis with Docker Compose

Make sure you have Docker and Docker Compose installed.

```bash
docker-compose up -d
```

This will start a Redis server accessible at `localhost:6379`.

---

## 4. Configure Environment (Optional)

If you need to change default ports or Redis URL, create a `.env` file in the project root:

```env
# .env example
PORT=3000
REDIS_URL=redis://localhost:6379
```

---

## 5. Run the Application

### Development Mode (Recommended)

```bash
npm run dev
```

### Production Mode

First, build the TypeScript files:

```bash
npm run build
```

Then start the server:

```bash
npm start
```

---

## 6. API Usage

- **Fetch and Store USD Rate**  
  `POST http://localhost:3000/api/fetch-usd-rate`

- **Get All Stored Rates**  
  `GET http://localhost:3000/api/usd-rates`

You can test with tools like [Postman](https://www.postman.com/) or [curl](https://curl.se/).

---

## 7. Stopping Services

To stop the app, press `Ctrl+C` in your terminal.

To stop Redis:

```bash
docker-compose down
```

---

## 8. Troubleshooting

- Ensure your Redis container is running:  
  `docker ps`

- If you change ports, update your `.env` and restart the app.
- Check logs for errors:  
  `docker-compose logs redis`

---

## 9. Additional Notes

- The app fetches data from https://www.hnb.lk/exchange-rates.
- Rates are stored in Redis hash `usd_rates` with date as the key.
- For feature development or bug fixes, create a branch and follow PR workflow.

---

Happy coding! 🚀