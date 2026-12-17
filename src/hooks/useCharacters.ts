import { useEffect, useState } from 'react';
import { getCharacters, type Character } from '../api/charactersApi';

export function useCharacters(page: number, search: string) {
  const [totalPages, setTotalPages] = useState(0);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCharacters() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getCharacters(page, search);
        setTotalPages(data.info.pages);
        setCharacters(data.results);
      } catch {
        setError('Failed to load characters');
      } finally {
        setIsLoading(false);
      }
    }

    void fetchCharacters();
  }, [page, search]);

  return { totalPages, characters, isLoading, error };
}
