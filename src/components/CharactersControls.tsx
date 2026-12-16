import { useSearchParams } from 'react-router-dom';

export function CharactersControls() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('search') ?? '';

  const handleSearchChange = (value: string) => {
    setSearchParams((prev) => {
      prev.set('search', value);
      prev.set('page', '1');
      return prev;
    });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set('page', String(newPage));
      return prev;
    });
  };

  return (
    <>
      <input
        type="search"
        value={search}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Search characters..."
      />
      <div>
        <button type="button" disabled={page <= 1} onClick={() => handlePageChange(page - 1)}>
          Previous
        </button>

        <span>Page {page}</span>

        <button type="button" onClick={() => handlePageChange(page + 1)}>
          Next
        </button>
      </div>
    </>
  );
}
