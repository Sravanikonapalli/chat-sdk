# Chat SDK MVP

A simple React + Express MVP for a chat assistant integrated with a product catalog.

## Supports

- Searching products
- Viewing product details
- In-memory chat history
- Chat widget with text, image, and voice messages
- Plain CSS styling

---

## 1. Features

- **Product Catalog** – Mock products with search functionality.
- **Chat Widget** – Floating chat UI for interacting with AI (mock backend).
- **Voice and Image Support** – Record audio and upload images in chat.
- **History Page** – Displays last interactions.
- **Plain CSS**

---

## 2. Project Structure

```
chat-sdk-mvp/
│
├─ client/                # React frontend
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ Header.js
│  │  │  ├─ ProductCard.js
│  │  │  ├─ SearchBar.js
│  │  │  └─ ChatWidget.js
│  │  ├─ pages/
│  │  │  ├─ SearchResults.js
│  │  │  ├─ ProductDetailPage.js
│  │  │  └─ HistoryPage.js
│  │  ├─ App.js
│  │  └─ style.css
│  └─ package.json
│
├─ server/                # Express backend
│  ├─ index.js
│  └─ package.json
│
├─ .env                   # API keys & ports
└─ README.md
```

---

## 3. Prerequisites

- Node.js v18+
- npm

---

## 4. Setup

### Backend (Express)

```bash
cd server
npm install
```

Start the backend:

```bash
npm start
```

API will run at [http://localhost:4000](http://localhost:4000).

---

### Frontend (React)

```bash
cd client
npm install
```

Create `.env` file:

```
REACT_APP_API_BASE=http://localhost:4000
```

Start the frontend:

```bash
npm start
```

React app will run at [http://localhost:4000](http://localhost:4000).

---

## 5. Available Scripts (Client)

- `npm start` – Runs the app in development mode.
- `npm run build` – Builds the app for production.

---

## 6. Features Details

### Product Search

- Access `/` to search products.
- Click on a product to view details.

### Chat Widget

- Floating button opens chat.
- Supports text input, image upload, and voice recording (mock AI responses).

### History

- `/history` page shows previous searches (static or in-memory).

---

## 7. Example API Endpoints

- `GET /api/products?query=shoes` → Search products
- `GET /api/products/:id` → Get product details
- `POST /api/chat` → Send chat message
- `GET /api/history` → Get last 100 chats
