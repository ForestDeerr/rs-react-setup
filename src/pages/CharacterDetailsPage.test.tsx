import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useCharacter } from '../hooks/useCharacter';
import { CharacterDetailsPage } from './CharacterDetailsPage';

vi.mock('../hooks/useCharacter', () => ({
  useCharacter: vi.fn(),
}));

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'rick.png',
};

function renderDetails(initialEntry = '/characters/1?page=2&search=Rick') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters/:characterId" element={<CharacterDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('CharacterDetailsPage loading states', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays loading indicator', () => {
    vi.mocked(useCharacter).mockReturnValue({
      character: null,
      isLoading: true,
      error: null,
    });

    renderDetails();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays an error message', () => {
    vi.mocked(useCharacter).mockReturnValue({
      character: null,
      isLoading: false,
      error: 'Failed to load character',
    });

    renderDetails();

    expect(screen.getByText('Failed to load character')).toBeInTheDocument();
  });

  it('displays a message when character is unavailable', () => {
    vi.mocked(useCharacter).mockReturnValue({
      character: null,
      isLoading: false,
      error: null,
    });

    renderDetails();

    expect(screen.getByText('Character not found')).toBeInTheDocument();
  });
});

describe('CharacterDetailsPage content', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCharacter).mockReturnValue({
      character: mockCharacter,
      isLoading: false,
      error: null,
    });
  });

  it('displays character details', () => {
    renderDetails();

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute('src', 'rick.png');
    expect(screen.getByText('Status: Alive')).toBeInTheDocument();
    expect(screen.getByText('Species: Human')).toBeInTheDocument();
    expect(screen.getByText('Gender: Male')).toBeInTheDocument();
  });

  it('preserves search parameters in the back link', () => {
    renderDetails();

    expect(screen.getByRole('link', { name: /back to characters/iu })).toHaveAttribute(
      'href',
      '/characters?page=2&search=Rick',
    );
  });
});
