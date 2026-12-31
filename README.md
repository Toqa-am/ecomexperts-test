# Bundle Builder

A responsive, interactive bundle builder built with React, TypeScript and TailwindCSS (@tailwindcss/vite). Users can configure their security system by selecting products, choosing variants, adjusting quantities, and reviewing their bundle and pricing in real time.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20.19+ or 22.12+
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Toqa-am/ecomexperts-test.git
```

2. Navigate to the project directory:

```bash
cd ecomexperts-test
```

3. Install dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal (usually `http://localhost:5173/`).


## Features

- **Multi-step Builder:** Browse and configure products across different categories.
- **Product Variants:** Select available product variants, such as camera colors.
- **Quantity Management:** Add or remove products using reusable quantity steppers.
- **Live Review Panel:** View selected products grouped by category and keep quantities synchronized between the builder and review panel.
- **Dynamic Pricing:** Automatically calculate subtotals, total price, and savings based on selected products.
- **Bundle Persistence:** Save the selected bundle to LocalStorage and restore it when the application is reopened.
- **Data-driven Product Catalog:** Product information, variants, and pricing are managed through a JSON configuration file.
- **Responsive Layout:** Designed to work across different screen sizes.

## Tech Stack

- **React 19** – UI development and component-based architecture.
- **TypeScript** – Static typing and improved code maintainability.
- **Vite 8** – Development server and build tooling.
- **Tailwind CSS 4** – Styling and responsive layouts.
- **Lucide React** – Icons.
- **Context API & useReducer** – Shared state management.
- **LocalStorage** – Client-side bundle persistence.

## Architecture & Implementation Decisions

### 1. Component-based Architecture

The application is organized into reusable components, separating the builder interface, product selection, quantity management, and review panel.

The `QuantityStepper` component is shared between the product cards and the review panel to keep quantity interactions consistent.

### 2. State Management

The application uses React's Context API and `useReducer` to manage the bundle state centrally.

This approach allows the builder and review panel to access and update the same state without passing props through multiple component levels.

The state keeps track of:

- Selected quantities for each product variant.
- The currently active variant for each product.

### 3. Data-driven Product Catalog

Product information is stored in a JSON configuration file rather than being hardcoded inside UI components.

This separates product data from presentation logic and makes it easier to update the catalog or add products without changing the main component structure.

### 4. Derived Data & Calculations

Selected products, category groupings, and pricing summaries are derived from the current bundle state.

Calculated values are not stored separately in the main state, helping avoid duplicated or inconsistent data.

### 5. Data Persistence

LocalStorage is used to preserve the user's saved bundle.

The saved state is restored when the application initializes, while subsequent changes are managed through the React state.


## Decisions & Trade-offs

- **Context API + useReducer instead of Redux:** The application has a relatively small and focused state scope, so using built-in React state management keeps the implementation simpler without introducing an additional dependency.
- **JSON-based product configuration:** Keeping product data separate from components makes the application easier to maintain and extend.
- **Variant-based quantities:** Quantities are tracked by variant ID rather than product ID, allowing different variants of the same product to maintain independent quantities.
- **Derived summary data:** Product groupings and pricing calculations are generated from the current state instead of being stored as separate state values.


## Known Limitations

- Bundle data is stored locally in the browser and is not synchronized across devices.
- Checkout is a frontend interaction only; no payment gateway or backend order processing is integrated.
- Product catalog information and pricing are provided through local JSON configuration.

## Notes

This project was developed focusing on reusable components, clean state management, data-driven rendering, and a consistent user experience.