import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const nav = useNavigate();
  return (
    <article className="product-card" onClick={() => nav(`/product/${product.id}`)}>
      <img src={product.image} alt={product.name}/>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>₹{product.price?.toLocaleString("en-IN")}</p>
      </div>
    </article>
  );
}
