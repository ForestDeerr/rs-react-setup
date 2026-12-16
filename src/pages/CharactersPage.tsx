import { Outlet } from 'react-router-dom';
import { CharactersControls } from '../components/CharactersControls';

export function CharactersPage() {
  return (
    <main>
      <h1>Characters</h1>
      <CharactersControls />
      <Outlet />
    </main>
  );
}
