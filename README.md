# E-commerce Clothing Website

A modern, fully-featured e-commerce clothing storefront built with React, TypeScript, and Vite. The UI is based on the original Figma design available at [E-commerce Clothing Website Design](https://www.figma.com/design/EcaDiejGIyD0ojbKDHVqBB/E-commerce-Clothing-Website-Design).

## Features

- **Product Catalog** – Browse all products with category filtering and search
- **Product Detail** – View detailed product information and related items
- **Shopping Cart** – Add, remove, and update item quantities
- **Checkout** – Multi-step checkout flow with order summary
- **Authentication** – Login and registration with mock user accounts
- **User Profile** – View and edit account information
- **Order History** – Track past orders
- **Admin Dashboard** – Manage products and orders (admin role only)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Build Tool | [Vite 6](https://vite.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) + [MUI 7](https://mui.com/) |
| UI Primitives | [Radix UI](https://www.radix-ui.com/) |
| Routing | [React Router DOM 7](https://reactrouter.com/) |
| Animation | [Motion](https://motion.dev/) |
| Icons | [Lucide React](https://lucide.dev/) + [MUI Icons](https://mui.com/material-ui/material-icons/) |
| Forms | [React Hook Form](https://react-hook-form.com/) |
| Charts | [Recharts](https://recharts.org/) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Production Build

```bash
npm run build
```

## Demo Accounts

The app ships with mock authentication. Use any of the following credentials:

| Role | Email | Password |
|------|-------|----------|
| User | `john@example.com` | `password123` |
| User | `demo@example.com` | `demo123` |
| Admin | `admin@example.com` | `admin123` |

Registering a new account is also supported and persists for the current browser session.

## Project Structure

```
src/
├── app/
│   ├── components/       # Shared UI components (Header, Footer, Hero, ProductCard, …)
│   ├── pages/            # Page-level components
│   │   ├── HomePage.tsx
│   │   ├── AllProductsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── AuthPage.tsx
│   │   ├── MyOrdersPage.tsx
│   │   ├── MyProfilePage.tsx
│   │   └── AdminDashboard.tsx
│   ├── utils/
│   │   └── mockAuth.ts   # Mock authentication helpers
│   └── App.tsx           # Root component and client-side routing
├── styles/               # Global styles
└── main.tsx              # Application entry point
```

## License

This project is licensed under the terms of the [LICENSE](LICENSE) file included in the repository.
