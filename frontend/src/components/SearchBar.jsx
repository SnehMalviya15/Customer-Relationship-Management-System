function SearchBar({ search, setSearch }) {
  return (
    <input
      className="crm-input"
      placeholder="Search Tickets..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
}

export default SearchBar;