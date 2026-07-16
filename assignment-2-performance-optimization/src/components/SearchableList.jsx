import { useCallback, useMemo, useState } from "react";
import { List } from "react-window";
import { generateItems } from "../data/generateItems";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import ListRow from "./ListRow";
import "./SearchableList.css";

const ALL_ITEMS = generateItems(5000);
const ROW_HEIGHT = 44;
const LIST_HEIGHT = 520;

function SearchableList() {
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearchTerm = useDebouncedValue(searchTerm, 250);

  const handleSearchChange = useCallback((event) => {
    setSearchTerm(event.target.value);
  }, []);

  const filteredItems = useMemo(() => {
    const query = debouncedSearchTerm.trim().toLowerCase();
    if (!query) return ALL_ITEMS;

    return ALL_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query),
    );
  }, [debouncedSearchTerm]);

  const rowProps = useMemo(() => ({ items: filteredItems }), [filteredItems]);

  return (
    <div className="searchable-list">
      <h1>Product List ({ALL_ITEMS.length.toLocaleString()} items)</h1>

      <input
        type="text"
        placeholder="Search by title or category..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="search-input"
      />

      <p className="result-count">
        Showing {filteredItems.length.toLocaleString()} result
        {filteredItems.length === 1 ? "" : "s"}
      </p>

      <div className="list-header">
        <span>ID</span>
        <span>Title</span>
        <span>Category</span>
        <span>Price</span>
      </div>

      {filteredItems.length > 0 ? (
        <List
          rowComponent={ListRow}
          rowCount={filteredItems.length}
          rowHeight={ROW_HEIGHT}
          rowProps={rowProps}
          style={{ height: LIST_HEIGHT }}
        />
      ) : (
        <p className="empty-state">No items match your search.</p>
      )}
    </div>
  );
}

export default SearchableList;
