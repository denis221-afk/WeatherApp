import { useState } from "react";

export default function SearchBar({onSelect}) {

  const [value, setValue] = useState(''); 
  
  function onEnter(e) {
    if(e.code == 'Enter' && value !== '') {
      onSelect(value)
    }
  }

  function onSearch(event) {
    event.preventDefault();
    onSelect(value)
  }

  return (
    <div className="search-row">
      <div className="search">
        <input
          id="searchInput"
          placeholder="Search for a place..."
          aria-label="search place"
          value={value}
          onChange={(event) => {
            event.preventDefault();
            setValue(event.target.value);
          }}
          onKeyDown={(e) => onEnter(e)}
        />
        <button id="searchBtn" type="submit" className="btn" onClick={(e) => onSearch(e) }>
          Search
        </button>
      </div>

      <div
        style={{ width: 120, textAlign: "right", color: "var(--muted)" }}
        id="days1"
      >
        {new Date().toLocaleDateString('EN', {weekday: 'long'})}
      </div>

      <div className="other-list"></div>
    </div>
  );
}
