import { useEffect, useState } from "react";
import Header from "../components/Header.js";
import SearchBar from "../components/SearchBar.js";
import ProductCard from "../components/ProductCard.js";
import ChatWidget from "../components/ChatWidget.js";

const API = process.env.REACT_APP_API_BASE || "";

export default function SearchResults() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState([]);

  async function run() {
    const r = await fetch(`${API}/api/products?query=${encodeURIComponent(query)}`);
    const data = await r.json();
    setItems(data.items);
  }

  useEffect(() => { run(); }, []);

  return (
    <div>
      <Header />
      <h2>Search Results</h2>
      <SearchBar value={query} onChange={setQuery} onSubmit={run} />
      <div className="product-grid">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <ChatWidget />
    </div>
  );
}
