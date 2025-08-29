import Header from "../components/Header.js";

export default function HistoryPage() {
  const history = [
    { id: 1, text: "Show me running shoes", date: "2025-08-29" },
    { id: 2, text: "Bags under 2000", date: "2025-08-28" },
  ];

  return (
    <div>
      <Header />
      <h2>History</h2>
      <ul className="history-list">
        {history.map((h) => (
          <li key={h.id}>
            <div>{h.text}</div>
            <div>{h.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
