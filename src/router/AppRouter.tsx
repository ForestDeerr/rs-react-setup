import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { AboutPage } from '../pages/AboutPage';
import { CharacterDetailsPage } from '../pages/CharacterDetailsPage';
import { CharactersPage } from '../pages/CharactersPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/characters" replace />} />

        <Route element={<CharactersPage />}>
          <Route path="characters" element={<Outlet />}>
            <Route path=":characterId" element={<CharacterDetailsPage />} />
          </Route>

          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
