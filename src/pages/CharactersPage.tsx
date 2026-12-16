import { useEffect, useState } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { CharactersControls } from '../components/CharactersControls';
import { getCharacters, type Character } from '../api/charactersApi';
import { CharactersList } from '../components/CharactersList';

export function CharactersPage() {
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('search') ?? '';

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

  return (
    <main>
      <h1>Characters</h1>
      <CharactersControls totalPages={totalPages} />

      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <CharactersList characters={characters} searchParams={`?${searchParams.toString()}`} />

      <Outlet />
    </main>
  );
}
