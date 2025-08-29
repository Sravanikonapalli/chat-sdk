export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form className="search-bar" onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }}>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products…"
      />
      <button type="submit">Search</button>
    </form>
  );
}
