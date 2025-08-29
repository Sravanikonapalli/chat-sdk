import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchResults from "./pages/SearchResults.js";
import ProductDetailPage from "./pages/ProductDetailPage.js";
import HistoryPage from "./pages/HistoryPage.js";
import "./App.css";
export default function App() {
  return (
      <Routes>
        <Route path="/" element={<SearchResults />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
  );
}
