import { NavLink, Outlet, useMatch, useSearchParams } from 'react-router-dom';

export function Layout() {
  const [searchParams] = useSearchParams();
  const characterMatch = useMatch('/characters/:characterId');

  const characterId = characterMatch?.params.characterId ?? searchParams.get('characterId');

  const queryParams = new URLSearchParams(searchParams);
  queryParams.delete('characterId');

  const query = queryParams.toString();
  const search = query ? `?${query}` : '';

  const charactersPath = characterId
    ? `/characters/${characterId}${search}`
    : `/characters${search}`;

  const aboutParams = new URLSearchParams(queryParams);

  if (characterId) {
    aboutParams.set('characterId', characterId);
  }

  const aboutQuery = aboutParams.toString();

  return (
    <>
      <header>
        <nav>
          <NavLink to={charactersPath}>Characters</NavLink>
          <NavLink to={`/about${aboutQuery ? `?${aboutQuery}` : ''}`}>About</NavLink>
        </nav>
      </header>

      <Outlet />
    </>
  );
}
