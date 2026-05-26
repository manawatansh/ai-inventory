# TechInventory - Angular Inventory Management System

Premium modern inventory management frontend built with Angular 19, TypeScript, Tailwind CSS, and Angular Router.

## Quick Start

```bash
cd inventory-app
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200)

## Admin Login (Demo)

- **Email:** admin@gmail.com
- **Password:** 123456

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/overview` | Platform overview |
| `/products` | All categories |
| `/products/:category` | Category products |
| `/products/:category/:product` | Product detail |
| `/services` | Services |
| `/contact` | Contact |
| `/login` | Admin login |
| `/admin` | Admin dashboard |

## Project Structure

```
src/app/
├── components/     # navbar, footer, chatbot, cards, order-modal
├── pages/          # route-level page components
├── services/       # auth, order, product (API-ready)
├── models/         # TypeScript interfaces
└── data/           # hardcoded products.ts
```

## Future Backend Integration

Services are structured for Spring Boot REST APIs:

- `ProductService` → `GET /api/products`
- `OrderService.placeOrder()` → `POST /api/orders`
- `AuthService` → JWT login flow

## Build

```bash
npm run build
```
