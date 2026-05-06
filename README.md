# NexForce E-Commerce Website

NexForce is a full-stack e-commerce web application built with React, TypeScript, Node.js, Express, and MongoDB. It includes product browsing, cart management, authentication, order placement, admin product management, Cloudinary image uploads, and Stripe-based checkout.

## Features

- User sign up and sign in with JWT-based authentication
- Product listing, product detail pages, and search
- Shopping cart with quantity updates and subtotal calculation
- Shipping address and checkout flow
- Stripe checkout integration
- Order history and order detail pages
- Admin-only product creation and product list management
- Cloudinary-based product image upload and delivery

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- React Router
- React Query
- React Bootstrap
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose / Typegoose
- JWT authentication
- Stripe
- Cloudinary

## Project Structure

```text
Ecommerce-website/
|-- backend/
|   |-- src/
|   |   |-- cloudinary/
|   |   |-- models/
|   |   |-- routers/
|   |   |-- types/
|   |   |-- data.ts
|   |   |-- index.ts
|   |   `-- utils.ts
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- hooks/
|   |   |-- pages/
|   |   |-- types/
|   |   |-- App.tsx
|   |   |-- Store.tsx
|   |   `-- main.tsx
|   `-- package.json
`-- README.md
```

## Main Modules

- `frontend/src/pages` contains the customer flow pages such as cart, product, checkout, order history, and admin pages.
- `frontend/src/hooks` contains API hooks for products, users, orders, and Stripe.
- `backend/src/routers` contains REST API routes for products, users, orders, seeding, and Stripe.
- `backend/src/models` defines MongoDB models for users, products, and orders.

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas or local MongoDB
- Stripe test account
- Cloudinary account

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Ecommerce-website
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

```bash
cd ../backend
npm install
```

## Environment Variables

Create a `.env` file inside the `backend` folder and add:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_APIKEY=your_cloudinary_api_key
CLOUDINARY_APISECRET=your_cloudinary_api_secret

STRIPE_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:5173
```

## Run the Project

### Start the backend

```bash
cd backend
npm run dev
```

Backend runs on:

```text
http://localhost:4000
```

### Start the frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Demo Data

You can seed sample products and users by visiting:

```text
http://localhost:4000/api/seed
```

Sample accounts:

- Admin: `admin@example.com` / `123456`
- User: `user@example.com` / `123456`

## Payment Flow

- User adds products to cart
- User enters shipping information
- User confirms the order in the preview step
- An order is created in MongoDB
- User is redirected to the order page
- Stripe checkout is started from the order page
- On successful payment, the order is marked as paid

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

### Backend

```bash
npm run dev
npm run build
```

## Current Highlights

- Built with a full customer checkout flow instead of isolated pages
- Uses role-based access for admin product management
- Uses persistent cart, shipping, and payment state with local storage
- Integrates third-party services for payments and media storage

## Future Improvements

- Product edit and delete APIs for complete admin CRUD
- Better validation and error handling
- Payment webhook verification
- Unit and integration tests
- Deployment configuration
- Responsive UI polish and improved accessibility

