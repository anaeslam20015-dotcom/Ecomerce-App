# E-Commerce SPA

An Angular 17 single-page e-commerce application: a product catalog with category filtering, product detail pages, a persistent cart and Firebase email/password authentication.

Live demo: https://ecomerce-app-lzto.vercel.app

## Features

- Product catalog with category filtering and product detail pages
- Persistent shopping cart with quantity and total logic, kept in localStorage
- Firebase email/password authentication with error handling
- Reactive forms with custom validators, including cross-field password confirmation
- Responsive layout built with Bootstrap 5

## Tech stack

- Angular 17 with standalone components, the new control flow, route titles and a wildcard 404 route
- TypeScript in strict mode, including strict template checking
- RxJS and a typed service layer over a REST API with HttpClient
- Firebase Authentication and Bootstrap 5

## Getting started

npm install
npm start

The app runs at http://localhost:4200.

## Data

Products and categories come from the public DummyJSON API.

## What I would improve next

- Move the cart logic out of the component and into CartService
- Add error states with a retry button on every API call
- Add a route guard on the account page
- Real unit tests instead of the generated specs
