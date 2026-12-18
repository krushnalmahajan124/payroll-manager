# Payroll Manager — HR Compensation & Salary Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application built for HR administrators to manage employee records, calculate monthly compensation with bonuses and deductions, track payout statuses, and generate print-ready digital payslips.

---

## Problem Statement
Small and growing organizations often rely on manual spreadsheets for monthly payroll processing, leading to calculation errors, duplicate payouts, and unorganized records. **Payroll Manager** solves this by centralizing employee compensation data, automating net-pay math, preventing duplicate monthly entries, and generating instant official payslips.

---

## Core Features & Working Flow
1. **Employee Management (CRUD):** Add, search, edit, and delete employee profiles with validations (unique email enforcement and positive base salary checks).
2. **Executive Dashboard & Analytics:** Real-time summary cards showing Total Employees, Monthly Base Payroll budget, Pending Payouts count, and Department-wise salary distribution.
3. **Automated Monthly Salary Calculation:** Interactive modal with live net-pay calculation (`Net Salary = Base Salary + Bonus - Deductions`) and backend duplicate-month protection.
4. **Payout Status Tracking:** Manage `Pending` vs `Paid` records and mark salaries as paid in one click with payment timestamps.
5. **Digital Payslip Generator:** View and print/download official compensation receipts directly from the browser (`@media print`).

---

## Technologies Used
- **Frontend:** React.js (Vite), Tailwind CSS, Axios, Lucide React Icons, React Hot Toast
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose ODM
- **AI Development Tool:** CodeZero (Code0) VS Code Extension

---

## Application Architecture & Data Flow

```text
payroll-manager/
├── client/                     # React.js Frontend (Port 5173)
│   ├── src/
│   │   ├── components/         # EmployeeModal, SalaryModal, PayslipModal, EmployeesTab, PayrollTab
│   │   ├── services/           # api.js (Axios HTTP client)
│   │   ├── App.jsx             # State management & dashboard layout
│   │   └── index.css           # Tailwind CSS & print media rules
├── server/                     # Node.js + Express Backend (Port 5000)
│   ├── config/                 # db.js (MongoDB Atlas connection)
│   ├── models/                 # Employee.js, Salary.js (Mongoose schemas & compound index)
│   ├── controllers/            # employeeController.js, salaryController.js
│   ├── routes/                 # employeeRoutes.js, salaryRoutes.js
│   └── server.js               # Express entry point & middleware
├── screenshots/                # Application UI screenshots
├── .gitignore
└── README.md
```

**Request-Response Flow:**
`React UI (Modals/Tabs)` ➔ `Axios Service (api.js)` ➔ `Express REST Routes (/api/employees, /api/salaries)` ➔ `Controllers (Validation & Net Pay Logic)` ➔ `MongoDB Atlas (Mongoose Models)`

---

## Setup & Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the Repository
```bash
git clone https://github.com
cd payroll-manager
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file inside `server/` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

---

## Instructions to Run the Application

1. **Start the Backend Server** (from `payroll-manager/server`):
   ```bash
   npx nodemon server.js
   ```
   The API server runs at `http://localhost:5000`.

2. **Start the Frontend Client** (in a separate terminal from `payroll-manager/client`):
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## Screenshots

### 1. Executive Dashboard & Department Analytics
![Dashboard Overview](screenshots/dashboard.png)

### 2. Add Employee Modal
![Add Employee](screenshots/add%20employees.png)

### 3. Employees Directory
![Employees Directory](screenshots/employees%20directory.png)

### 4. Payroll & Slips History
![Payroll History](screenshots/payroll%20%26%20slips.png)

### 5. Official Digital Payslip
![Digital Payslip](screenshots/payslip.png)

---

## AI Development Experience (CodeZero / Code0 Extension)

I used the **CodeZero (Code0)** VS Code extension throughout development to accelerate architecture review, validation design, debugging, and component refactoring:

1. **Architecture & API Data-Flow Understanding**
   - **How Code0 Helped:** Analyzed the end-to-end request flow between `client/src/services/api.js` and Express backend controllers (`employeeController.js`, `salaryController.js`).
   - **Independently Verified:** Checked every route path, HTTP method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and JSON response payload using browser DevTools Network tab.
   - **Outcome:** Achieved a clean, decoupled REST architecture with predictable API responses.

2. **Payroll Calculation & Edge-Case Validation**
   - **How Code0 Helped:** Reviewed `server/controllers/salaryController.js` to identify edge cases such as negative bonuses/deductions, deductions exceeding base pay, and duplicate monthly salary entries.
   - **Independently Verified:** Tested invalid payloads and duplicate employee-month combinations from the UI modal to confirm `400 Bad Request` handling and toast alerts.
   - **Outcome:** Implemented both controller-level checks and a Mongoose compound unique index (`{ employee: 1, month: 1 }`).

3. **Backend Connection & Error-Handling Verification**
   - **How Code0 Helped:** Inspected `server/config/db.js` and `server/server.js` for environment variable handling, CORS setup, and graceful error responses.
   - **Independently Verified:** Tested MongoDB Atlas connectivity and simulated duplicate email creation to confirm user-friendly error messages on the frontend.
   - **Outcome:** Stable database integration with zero unhandled server crashes.

4. **Frontend Component Refactoring & Maintainability**
   - **How Code0 Helped:** Reviewed `client/src/App.jsx` and suggested extracting table sections into modular components (`EmployeesTab.jsx` and `PayrollTab.jsx`) alongside dedicated modals.
   - **Independently Verified:** Tested tab switching, search filtering, live net-salary preview, and print stylesheet formatting (`@media print`).
   - **Outcome:** Maintainable, modular React component hierarchy.

---

## Known Limitations
- **Single-Role Portal:** Currently designed as an HR Admin portal without authentication; JWT-based Role-Based Access Control (HR vs. Employee self-service login) can be added in future versions.
- **Bulk Export:** Payroll history is currently viewable and printable individually; bulk CSV/Excel export for bank transfers is planned as a future enhancement.
