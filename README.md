# Personal Finance & Expense Analytics App

A modern, functional, and student-friendly Personal Finance and Expense Analytics application built with React, Vite, and Tailwind CSS. This application allows users to record income and expenses, categorize transactions, set monthly budgets, and visualize financial data through beautiful charts.

## 🚀 Features

- **Transaction Management**: Easily add, edit, and delete income and expense records.
- **Budgeting**: Set monthly budgets by category and monitor your spending.
- **Analytics & Visualizations**: Interactive charts (Recharts) to visualize income vs. expenses, spending by category, and financial trends over time.
- **Multi-currency Support**: Built-in support for different currencies and formatting.
- **Form Validation**: robust form inputs validated with React Hook Form and Yup.
- **Responsive Design**: fully responsive and accessible UI crafted with Tailwind CSS and Framer Motion for smooth animations.
- **Notifications**: Toast notifications to give clear feedback on user actions.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: React Context API
- **Routing**: [React Router](https://reactrouter.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Yup](https://github.com/jquense/yup)
- **Utilities**: [date-fns](https://date-fns.org/), [uuid](https://github.com/uuidjs/uuid), [axios](https://axios-http.com/)

## 📂 Project Structure

```text
src/
├── components/       # Reusable UI components (BudgetCard, TransactionCard, etc.)
├── context/          # React Context providers for global state
├── hooks/            # Custom React hooks (e.g., useCurrency)
├── pages/            # Application pages/routes
├── utils/            # Helper functions and utilities
├── App.jsx           # Main application entry point
├── index.css         # Global styles (Tailwind directives)
└── main.jsx          # React app rendering
```

## ⚙️ Local Development Setup

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or download the project files.
2. **Navigate to the project directory:**
   ```bash
   cd "Finance tracker"
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```
5. **Open the app** in your browser at `http://localhost:5173`.

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run lint`: Runs ESLint to find and fix problems in your code.
- `npm run preview`: Locally preview the production build.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
