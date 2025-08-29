import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header.js";

const API = process.env.REACT_APP_API_BASE || "";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    (async () => {
      const r = await fetch(`${API}/api/products/${id}`);
      setItem(await r.json());
    })();
  }, [id]);

  if (!item) return <div>Loading…</div>;

  return (
    <div>
      <Header />
      <div className="product-detail">
        <img src={item.image} alt={item.name} />
        <h1>{item.name}</h1>
        <p>₹{item.price?.toLocaleString("en-IN")}</p>
        <p>{item.description}</p>
      </div>
    </div>
  );
}
