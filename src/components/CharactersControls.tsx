import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

function updateSearchParams(
  setSearchParams: ReturnType<typeof useSearchParams>[1],
  search: string,
) {
  setSearchParams((prev) => {
    const next = new URLSearchParams(prev);
    const value = search.trim();

    if (value) {
      next.set('search', value);
    } else {
      next.delete('search');
    }

    next.set('page', '1');
    return next;
  });
}

export function CharactersControls() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get('search') ?? '');

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateSearchParams(setSearchParams, searchValue);
  };

  const handleClear = () => {
    setSearchValue('');
    updateSearchParams(setSearchParams, '');
  };

  return (
    <form className="search-controls" onSubmit={handleSearch}>
      <input
        type="search"
        aria-label="Search characters"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search characters..."
      />
      <button type="submit">Apply</button>
      <button type="button" onClick={handleClear}>
        Clear
      </button>
    </form>
  );
}
