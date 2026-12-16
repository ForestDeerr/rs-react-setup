import { Outlet } from 'react-router-dom';

export function CharactersPage() {
  return (
    <main>
      <h1>Characters</h1>
      <Outlet />
    </main>
  );
}
