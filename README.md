# Invoice Details Module

A complete full-stack invoice management system with MongoDB, Express.js, React.js, and Node.js.

## Quick Start

### 1. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Local MongoDB (default)
mongod

# Or use MongoDB Atlas cloud connection
```

### 2. Run Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI (default: mongodb://localhost:27017/invoice_db)
npm run dev
```
- Backend runs on: **http://localhost:5000**
 
### 3. Run Frontend
```bash
cd frontend
npm install
npm run dev
```
- Frontend runs on: **http://localhost:5173**

### 4. Open Invoice Page
Navigate to: **http://localhost:5173/invoices/:id**

Replace `:id` with a valid MongoDB ObjectId from your invoices collection.

## Project Structure

```
invoice-detail-page/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── controllers/     # Business logic
│   │   └── routes/          # API routes
│   ├── server.js            # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios service
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   └── styles/          # CSS styles
│   ├── index.html
│   └── package.json
└── README.md
```

## Features

- View invoice details with line items
- Add payments with validation
- Automatic status update (DRAFT → PAID)
- Archive/restore invoices
- Responsive design

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/invoices/:id` | Get invoice details |
| POST | `/api/invoices/:id/payments` | Add payment |
| POST | `/api/invoices/archive/:id` | Archive invoice |
| POST | `/api/invoices/restore/:id` | Restore invoice |

## Business Rules

1. Line total = quantity × unit price
2. Invoice total = sum of all line totals
3. Balance due = total - amount paid
4. Payment amount cannot exceed balance due
5. Status changes to PAID when balance due reaches 0
