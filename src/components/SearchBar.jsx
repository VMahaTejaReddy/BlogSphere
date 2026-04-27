import "../styles/pages.css";

// value: current search text; onChange: event handler from parent (Home)
export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-bar__input"
        placeholder="Search posts by title…"
        value={value}
        onChange={onChange}
      />

      {/* Show clear button only when there is text in the input */}
      {value && (
        <button
          className="search-bar__clear"
          onClick={() => onChange({ target: { value: "" } })}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}