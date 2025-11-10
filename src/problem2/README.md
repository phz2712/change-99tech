# Currency Exchange Application

A modern, responsive currency exchange application built with React, TypeScript, and Vite. This application provides real-time currency conversion with a clean, intuitive interface and wallet management features.

## Features

- 🔄 **Real-time Currency Exchange** - Convert between multiple currencies with live exchange rates
- 💼 **Wallet Management** - Track your balance across multiple currencies
- 🎨 **Modern UI** - Built with Tailwind CSS and Radix UI components
- 🌓 **Theme Support** - Light and dark mode toggle
- 📱 **Responsive Design** - Optimized for desktop and mobile devices
- ✅ **Form Validation** - Powered by React Hook Form and Zod
- 🚀 **Fast Performance** - Utilizing SWR for efficient data fetching

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite (Rolldown)
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI
- **Form Management**: React Hook Form
- **Validation**: Zod
- **Data Fetching**: SWR + Axios
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd src/problem2
```

2. Install dependencies:

```bash
npm install
# or
bun install
```

3. Start the development server:

```bash
npm run dev
# or
bun dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI interface
- `npm run test:coverage` - Run tests with coverage report

## Project Structure

```
src/
├── components/
│   ├── modules/         # Feature-specific components
│   │   ├── BuySection.tsx
│   │   ├── SellSection.tsx
│   │   ├── SwapButton.tsx
│   │   └── WalletModal.tsx
│   └── ui/              # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── select.tsx
├── container/
│   └── ExchangeForm/    # Main exchange form container
├── hooks/               # Custom React hooks
│   ├── useCurrencyData.ts
│   ├── useExchange.ts
│   └── useExchangeForm.ts
├── lib/                 # Utility functions
│   ├── exchange.ts
│   ├── format.ts
│   └── types.ts
└── services/            # API services
    └── currency.ts
```

## Testing

The project uses **Vitest** and **React Testing Library** for testing.

### Running Tests

```bash
# Run tests in watch mode
npm run test

# Run tests with UI interface
npm run test:ui

# Run tests with coverage report
npm run test:coverage
```
