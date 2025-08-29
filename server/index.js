import express from "express";
import bodyParser from "body-parser";
import crypto from "crypto";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 4000;

// Enable CORS for all localhost origins
app.use(
  cors({
    origin: /http:\/\/localhost:\d+/, // allow any localhost port
  })
);

app.use(bodyParser.json());

// --- Mock catalog ---
const CATALOG = [
  { id: "1", name: "Red Shoes", price: 1200, image: "https://i.postimg.cc/kXJ50QvP/image.jpg", description: "Comfortable red shoes" },
  { id: "2", name: "Blue T-Shirt", price: 799, image: "https://i.postimg.cc/7PVHnC8s/image.jpg", description: "Soft blue t-shirt" },
  { id: "3", name: "Smartphone", price: 15000, image: "https://i.postimg.cc/N0mY9Fkx/image.jpg", description: "Latest smartphone" },
  { id: "4", name: "Headphones", price: 2500, image: "https://i.postimg.cc/Zqc7MhbS/image.jpg", description: "Noise-cancelling headphones" },
];

// --- Simple search utility ---
function searchCatalog(query) {
  const q = query.toLowerCase();
  return CATALOG.filter((item) => item.name.toLowerCase().includes(q));
}

// --- Chat endpoint (mock AI reply + product suggestions) ---
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message is required" });

    // Mock AI response
    const reply = `AI says: You typed "${message}"`;

    // Find matching products
    const found = searchCatalog(message);
    const unique = Array.from(new Map(found.map((p) => [p.id, p])).values());

    res.json({
      reply,
      products: unique,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// --- Products endpoints ---
app.get("/api/products", (req, res) => {
  const q = req.query.query?.toString() || "";
  res.json({ items: q ? searchCatalog(q) : CATALOG });
});

app.get("/api/products/:id", (req, res) => {
  const item = CATALOG.find((p) => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: "not found" });
  res.json(item);
});

// --- History (in-memory) ---
const HISTORY = [];
app.get("/api/history", (_req, res) => res.json(HISTORY.slice(-100)));
app.post("/api/history", (req, res) => {
  const row = { id: crypto.randomUUID?.() || String(Date.now()), ...req.body, ts: Date.now() };
  HISTORY.push(row);
  res.json(row);
});

// --- Start server ---
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
