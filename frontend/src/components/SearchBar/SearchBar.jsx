function SearchBar({ search, setSearch }) {
  return (
    <div
      style={{
        textAlign: "center",
        margin: "35px 0",
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search restaurants..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "450px",
          padding: "15px",
          fontSize: "18px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          outline: "none",
        }}
      />
    </div>
  );
}

export default SearchBar;