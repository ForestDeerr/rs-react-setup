import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacters } from '../api/charactersApi';
import { CharactersPage } from './CharactersPage';

vi.mock('../api/charactersApi', () => ({
  getCharacters: vi.fn(),
}));

const mockResponse = {
  info: {
    count: 1,
    pages: 3,
    next: 'next-page',
    prev: null,
  },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      image: 'rick.png',
    },
  ],
};

function renderCharactersPage(initialEntry = '/characters') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters" element={<CharactersPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('CharactersPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays the loading indicator while fetching characters', () => {
    vi.mocked(getCharacters).mockReturnValue(new Promise(() => {}));

    renderCharactersPage();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays characters after successful loading', async () => {
    vi.mocked(getCharacters).mockResolvedValue(mockResponse);

    renderCharactersPage();

    expect(await screen.findByRole('link', { name: /Rick Sanchez/u })).toBeInTheDocument();
    expect(screen.getByText('Page 1 / 3')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays an error when loading fails', async () => {
    vi.mocked(getCharacters).mockRejectedValue(new Error('Network error'));

    renderCharactersPage();

    expect(await screen.findByText('Failed to load characters')).toBeInTheDocument();
  });

  it('requests characters using page and search URL parameters', async () => {
    vi.mocked(getCharacters).mockResolvedValue(mockResponse);

    renderCharactersPage('/characters?page=2&search=Rick');

    await waitFor(() => {
      expect(getCharacters).toHaveBeenCalledWith(2, 'Rick');
    });
  });
});
