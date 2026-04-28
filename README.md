# 📊 Advanced Expense Tracker | React & TypeScript

A robust, fully typed single-page application (SPA) designed to manage personal finances. This project goes beyond basic CRUD operations, heavily focusing on advanced JavaScript logic, scalable state management, and strict TypeScript interfaces.

## 🧠 Core Architecture & Technical Decisions

This application was built to demonstrate a deep understanding of React's ecosystem and JavaScript's core mechanics.

### 1. Scalable State Management (Context API + useReducer)
Instead of relying on scattered `useState` hooks, the core logic is centralized using a **Reducer**. 
- **Predictable State Transitions:** Complex actions like updating an existing expense are handled immutably by spreading previous states and appending target IDs (`{ expense: { id: state.editingId, ...expense } }`).
- **Strict Typing:** Every Action Type and Payload is strictly defined via TypeScript interfaces, preventing runtime errors when dispatching actions across the app.

### 2. Advanced Form Handling & JavaScript Logic
The expense form (`ExpenseForm`) avoids redundant code by utilizing advanced JS object manipulation:
- **Dynamic Key Assignments:** Utilizing computed property names and ternary operators (`[name]: isAmountField ? +value : value`) to handle both string and numeric inputs in a single, clean `handleChange` function.
- **Array Methods for Scalability:** Replacing long `if/else` chains with `.includes()` (e.g., `['amount'].includes(name)`) to easily scale the form if new numeric fields are added in the future.
- **UX Polish:** Handled edge cases natively, such as preventing the `0` default state from persisting visually when a user focuses on the amount input.

### 3. Performance & Data Processing
- **Memoization (`useMemo`):** Used to prevent unnecessary re-renders when calculating total budgets, percentages, or deriving specific category objects from the master data array using methods like `.find()` or `.filter()[0]`.
- **Seamless React-JS Bridge:** Heavy reliance on `.map()` to reliably transform raw data arrays into rendered UI components.

## 🛠️ Tech Stack

- **Framework:** React 18 (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Context API & `useReducer`
- **Data Persistence:** LocalStorage API

## 🚀 Key Features

- **Dynamic Budget Allocation:** Define an initial budget and watch the progress bar adapt in real-time as expenses are logged.
- **Smart CRUD:** Add, delete, and seamlessly edit existing expenses with pre-filled forms.
- **Category Filtering:** Instantly filter transaction history by category using derived state (without mutating the original data).
- **Type-Safe Payloads:** Guaranteed data integrity across the app thanks to TS interfaces.

