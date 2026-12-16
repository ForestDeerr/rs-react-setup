import { Navigate, Route, Routes } from 'react-router-dom';
import { CharactersPage } from '../pages/CharactersPage';
import { CharacterDetailsPage } from '../pages/CharacterDetailsPage';
import { AboutPage } from '../pages/AboutPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/characters" replace />} />

      <Route path="/characters" element={<CharactersPage />}>
        <Route path=":characterId" element={<CharacterDetailsPage />} />
      </Route>

      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
