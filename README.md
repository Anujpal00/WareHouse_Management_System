# Warehouse Management System

A full-stack warehouse management application with a React + Vite frontend and an Express + MongoDB backend. This project supports inventory, orders, billing, dispatch, seller management, analytics, and user authentication.

## Project Structure

- `client/` - React frontend built with Vite and Tailwind CSS
- `server/` - Express backend with REST APIs and MongoDB models

## Key Features

- Inventory management
- Order creation and tracking
- Dispatch and shipment handling
- Billing and invoicing
- Seller and warehouse management
- Analytics and reporting
- User authentication

## Getting Started

### Prerequisites

- Node.js 18+ or compatible
- MongoDB instance

### Run the frontend

```bash
cd client
npm install
npm run dev
```

### Run the backend

```bash
cd server
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in `server/` with values like:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/warehouse
JWT_SECRET=your_jwt_secret
```

## License

This project is provided as-is. Update this README with your own license and author information as needed.
