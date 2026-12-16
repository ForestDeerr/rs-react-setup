import { useSearchParams } from 'react-router-dom';
import { PaginationControls } from './PaginationControls';

interface CharactersControlsProps {
  totalPages: number;
}

export function CharactersControls({ totalPages }: CharactersControlsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  const handleSearchChange = (value: string) => {
    setSearchParams((prev) => {
      prev.set('search', value);
      prev.set('page', '1');
      return prev;
    });
  };

  return (
    <>
      <input
        type="search"
        aria-label="Search characters"
        value={search}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Search characters..."
      />
      <PaginationControls totalPages={totalPages} />
    </>
  );
}
