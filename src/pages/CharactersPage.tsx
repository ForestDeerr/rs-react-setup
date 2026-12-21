import { Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { CharactersControls } from '../components/CharactersControls';
import { CharactersList } from '../components/CharactersList';
import { PaginationControls } from '../components/PaginationControls';
import { useCharacters } from '../hooks/useCharacters';

export function CharactersPage() {
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();

  const isDetailsOpen = pathname !== '/characters' && pathname !== '/characters/';

  const page = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('search') ?? '';

  const { totalPages, characters, isLoading, error } = useCharacters(page, search);

  return (
    <main>
      <h1>Characters</h1>

      <CharactersControls key={search} />

      <div className={`characters-layout ${isDetailsOpen ? 'details-open' : ''}`}>
        <section className="characters-list-panel">
          {isLoading && <p>Loading...</p>}
          {error && <p>{error}</p>}

          <PaginationControls totalPages={totalPages} />

          <CharactersList characters={characters} searchParams={`?${searchParams.toString()}`} />
        </section>

        {isDetailsOpen && (
          <section className="characters-details-panel">
            <Outlet />
          </section>
        )}
      </div>
    </main>
  );
}
