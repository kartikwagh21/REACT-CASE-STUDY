# REACT-CASE-STUDY
# CouponStacker 🛒💸

An advanced e-commerce shopping cart system built with React 18 that handles multiple simultaneous discount types, dynamically resolves rule conflicts, manages cart states, and processes checkout transactions safely.

---

## 📌 Project Overview
**CouponStacker** is a robust front-end case study solving a classic real-world retail problem: **complex multi-discount stacking**. The application allows users to add items to a shopping cart, apply various discount codes concurrently, cross-reference combinations for system breaks, track real-time stock allocations, and utilize advanced timeline history controls.

The architecture strictly follows a **Container-Component pattern**, centralizing global mutable states inside the root layout and driving state-derived rendering via modular, specialized UI modules.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose / Implementation |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 | Component-based interactive UI with React Hooks |
| **Language** | JavaScript (ES6+) | Core logical routines, data manipulation, and state evaluation |
| **Styling** | CSS3 (Custom Classes) | Completely modularized style layers per feature domain |
| **State Management** | React Hooks (`useState`, `useMemo`, `useRef`, `useCallback`) | Local/Global states, performance optimization, and DOM mapping |
| **Data Simulation** | Mock Architecture (`mockData.js`) | Localized dataset arrays (`COUPONS`) and Hashmaps (`LOYALTY_MEMBERS`) |
| **Fault Isolation** | React Error Boundary | Class-based lifecycle captures preventing runtime layout drops |
| **Build System** | Vite / Create React App | Lightning-fast asset compiling and dev-server pooling |

---

## 🚀 Key Features & Architectural Mechanics

### 🔍 a. Smart Discount Code Input (`CouponInput.jsx`)
* **Real-time Type-Ahead:** Filters valid coupons instantly out of a dynamic listing array via `useMemo`.
* **Keyboard Accessibility:** Complete native navigation bindings implemented (Arrow Keys to scroll choices, `Enter` to select, `Escape` to close).
* **Click-Outside Focus Trap:** A custom `useRef` event listener safely dismisses suggestion popups when clicking external viewport coordinates.
* **Auto-Exclusion:** Already applied modifiers are scrubbed from recommendations automatically.

### ⏳ b. Cart Change History (`CartHistory.jsx`)
* Implements a standard **stack-based undo/redo pointer engine**.
* Every mutation deep-clones current parameters, saving snapshots into an array ledger.
* Users can decrement, increment, or fast-forward sequentially across distinct previous states using historical timeline controls.

### 🧑‍🤝‍🧑 c. Checkout Line Organizer (`CheckoutQueue.jsx`)
* Implements a deterministic First-In, First-Out (**FIFO**) processing system managing customer service lines sequentially.
* Utilizes a linear array management loop (`push()` for additions, `shift()` for popping completed customer entities off the front of the queue).

### 🏷️ d. Loyalty Checker (`LoyaltyChecker.jsx`)
* Evaluates customer registration records using custom lookup maps.
* Replaces exhaustive iterative arrays with high-performance **$O(1)$ Hashmap evaluations**.
* Provides single-click eligibility integrations to auto-load pre-assigned vouchers.

### 📊 e. Cart Value Sorter (`Cart.jsx`)
* Interactive matrix headers allow users to re-order shopping listings on command (Item Name, Price, Quantity, Line Totals).
* Powered by memoized sorting configurations, mitigating layout lagging during heavy auditing passes.

### 📦 f. Bundle Deal Center (`Cart.jsx` + `App.jsx`)
* A backend validation rule map tracks complementary product combinations.
* Computes complex conditional discounts instantly and attaches isolated `Set` items to components to add visual activation indicators onto qualifying products.

### 🛡️ g. Discount Math Safety (`OrderSummary.jsx` + `ErrorBoundary.jsx`)
* **Deterministic Calculation Chain:** Processes percentage markdowns first (capped at a combined maximum of 90%), registers bundle markdowns next, and processes flat price subtractions last.
* Multi-layered guard statements ensure item balances can never drop below zero (`Math.max(total, 0)`).
* Wrapped inside custom error boundaries to safeguard display outputs against unforeseen formula calculation faults.

### 🏪 h. Live Stock Keeper (`Cart.jsx`)
* Direct data binding triggers changes instantly, instantly updating product holds during item allocation adjustments.
* Inline threshold checks warn shoppers with contextual error badges when selected item counts exceed actual warehouse availability limits.

---

## 📸 Screenshots

### 1. Main Dashboard Layout
*Visual grid displaying the product catalog, active shopping cart table matrix, and live real-time stock alert thresholds.*

<img width="674" height="704" alt="Screenshot 2026-06-17 at 12 49 54 AM" src="https://github.com/user-attachments/assets/5de19fb5-40c2-456c-9aa2-b716ea21ef8c" />






### 2. Smart Coupons 
*Demonstrates the predictive type-ahead autocomplete overlay, keyboard row selections, and active stacked coupon pills.*

<img width="700" height="327" alt="Screenshot 2026-06-17 at 12 51 27 AM" src="https://github.com/user-attachments/assets/755fc6fe-f827-4c44-bc90-c4dbf7c0ca1a" />





### 3. Change History Control Matrix
*The multi-step history ledger allowing developers and users to undo/redo state modifications on the fly.*

<img width="541" height="338" alt="Screenshot 2026-06-17 at 12 52 03 AM" src="https://github.com/user-attachments/assets/3eea7e05-d498-478c-bf78-f559090c8088" />





### 4. Loyalty Checker & Checkout Line
*High-performance O(1) customer account verification panel running side-by-side with the active linear FIFO sequential processing queue.*

<img width="720" height="576" alt="Screenshot 2026-06-17 at 12 52 56 AM" src="https://github.com/user-attachments/assets/c8fa0c36-0a14-43ca-902a-d9d464ba5676" />


---

## 🧱 Component Architecture Layout

The application utilizes a decoupled, unilateral data-flow structure managed by centralized parent-level states:

```text
               [ErrorBoundary.jsx]
                        │
                  [OrderSummary.jsx] ── (Discount Math / Floor Guard)
                        │
                  [LoyaltyChecker.jsx]
                        │
 [CheckoutQueue.jsx] ───┼─── [CouponInput.jsx]
                        │
                  [App.jsx] (Global State Engine)
                        │
                        ├─── [AppliedCoupons.jsx]
                        │
                        ├─── [Cart.jsx] ── (Table / Sort / Bundle / Stock)
                        │
                  [CartHistory.jsx]
```
## 🎯 Conclusion & Key Learnings

CouponStacker successfully demonstrates how to tackle multi-variable e-commerce calculation logic while maintaining excellent interface responsiveness, data consistency, and robust system stability. 

* **React Hooks in Practice:** The structural implementation of `useMemo` proved critical for preventing expensive re-computation of the suggestion filter dropdown arrays and multi-column sorted cart data on every render loop.
* **Immutable State & History:** Treating the global cart state as completely immutable and capturing deep-cloned snapshots into an internal ledger array allowed for a seamless, bidirectional history rewind (undo/redo timeline engine).
* **Optimized Data Structure Selection:** Replacing traditional iterative array searches with a plain JavaScript object map reduced customer loyalty lookup complexity from a linear $O(n)$ search run down to a high-performance, deterministic $O(1)$ evaluation. Similarly, utilizing an ES6 `Set` collection provided near-instant membership validation checks for bundle-eligible inventory rows.
* **Resilient Safety Sandboxes:** Standardizing visual fallbacks via React `ErrorBoundary` lifecycle blocks ensures that even under unforeseen stacking discount computation faults, customers are presented with a safe baseline fallback price rather than a broken or frozen application interface.
* **User-Centric UI/UX Engineering:** Transitioning the project from a pure state management calculation exercise to a genuinely practical client interface was achieved by implementing advanced features such as interactive type-ahead suggestions, native keyboard bindings, live stock warning indicators, and active bundle badges.

All 8 foundational requirements (features a through h) are fully integrated. Each independent component maintains a single, distinct architectural responsibility—resulting in a clean, production-ready codebase capable of seamlessly navigating retail calculation edge cases.


## 🌐 Live Demo & Deployment Links

Experience the fully functional deployment or review the underlying codebase using the official distribution networks below:

* **Production Sandbox Link:** [Live Deployment on Vercel](https://react-case-study-two.vercel.app/)
* **Source Code Repository:** [GitHub Code Link](https://github.com/kartikwagh21/REACT-CASE-STUDY)

---
