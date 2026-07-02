# Web Development - HTML, CSS & JavaScript Review

This repository contains university course work focusing on core frontend web technologies (HTML5, CSS3, and JavaScript). It serves as a review of fundamental and advanced JavaScript APIs, dynamic DOM manipulation, state management, and persistence using browser mechanisms.

---

## 📂 Repository Structure

```text

POS/
├── index.html       # JavaScript Core Review Sandbox HTML
├── POS.html         # Point of Sale (POS) HTML View page
├── css/
│   └── style.css    # Stylesheet (Placeholder stylesheet)
└── js/
    ├── script.js    # JavaScript Fundamentals & Review Code
    └── pos.js       # Point of Sale Core Logic, Local Storage & Event Handlers
```

---

## 🛠️ Components Description

### 1. JavaScript Basics Sandbox (`POS/index.html` & `POS/js/script.js`)
A hands-on script reviewing key concepts in JavaScript required for building reactive web applications.
It covers:
* **Scoping & Declarations**: Distinctions between `var`, `let`, and `const`, block scope, and function scope.
* **Variable Hoisting**: Demos of TDZ (Temporal Dead Zone) and hoisting.
* **Function Types**:
  * Regular functions (`function test()`)
  * Function expressions (`let code = function() {}`)
  * Arrow functions (`let coding = () => {}`) with implicit return mechanics.
* **Callback Functions**: Passing routines dynamically to higher-order functions.
* **Objects & Loops**: Key-value manipulation, accessing properties dynamically via brackets/variables, and iterating properties using `for...in` loops.

### 2. Mini Point of Sale (POS) Mockup (`POS/POS.html` & `POS/js/pos.js`)
An interactive, single-page POS prototype showing a checkout shopping cart mechanism with persistent memory.
* **Dynamic Table Rendering**: Dynamically creates table rows (`tr`, `td`) based on user additions and inserts them via DOM element manipulation APIs (`document.createElement`, `append`).
* **Cart Calculations**: Calculates the line item totals using the product price multiplied by the quantity.
* **Interactive Controls**:
  * **Product Autocomplete**: Typing code and triggering `change` events searches a static database catalog (e.g., Samosa `101`, Bread `102`, Tea `103`, Biscuit `104`) and autofills product names and prices.
  * **Event Triggers**: Adds products standardly by clicking the "+" button or hitting `Enter` inside the quantity field.
  * **Deletion Handling**: Features a dynamic delete button `X` on each cart row to clean elements from both UI and memory array.
* **Browser persistence**: Integrates with `localStorage` utilizing `JSON.stringify` and `JSON.parse` to serialize cart items, ensuring data remains intact on page refreshes.

---

## 📋 POS Product Catalog Map

Type the product code inside the **Code** input field to fetch corresponding details:

| Code | Product Name | Unit Price (INR) |
|---|---|---|
| `101` | Samosa | ₹10 |
| `102` | Bread | ₹60 |
| `103` | Tea | ₹15 |
| `104` | Biscuit | ₹30 |

---

## 🚀 How to Run the Applications

You don't need any complex local server setups or build steps! You can launch these interfaces directly from your local browser:

1. Clone or open the directory.
2. Locate the `.html` files under the `POS` directory.
3. Open them:
   * Double-click **`POS/POS.html`** to test the POS mockup and LocalStorage behavior.
   * Double-click **`POS/index.html`** and open the developer tools console (`F12` or `Ctrl+Shift+I` / `Cmd+Option+I` on Mac) to view logs, variable scope outputs, and callback execution outputs from `script.js`.
