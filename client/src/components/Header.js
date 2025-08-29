import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const nav = useNavigate();
  return (
    <header className="header">
      <div className="header-container">
        <button className="logo" onClick={() => nav("/")}>
          E-Shop
        </button>
        <nav>
          <Link to="/history">History</Link>
        </nav>
      </div>
    </header>
  );
}
