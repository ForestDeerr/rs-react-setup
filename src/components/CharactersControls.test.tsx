import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CharactersControls } from './CharactersControls';

function TestPage() {
  const location = useLocation();

  return (
    <>
      <CharactersControls />
      <output>{location.search}</output>
    </>
  );
}

function renderControls(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <TestPage />
    </MemoryRouter>,
  );
}

describe('CharactersControls', () => {
  it('displays the search value from URL', () => {
    renderControls('/characters?search=Rick&page=2');

    expect(screen.getByRole('searchbox', { name: /search characters/iu })).toHaveValue('Rick');
  });

  it('updates search and resets pagination to the first page', () => {
    renderControls('/characters?page=3');

    fireEvent.change(screen.getByRole('searchbox', { name: /search characters/iu }), {
      target: { value: 'Morty' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

    expect(screen.getByText('?page=1&search=Morty')).toBeInTheDocument();
  });

  it('preserves other URL parameters when searching', () => {
    renderControls('/characters?page=4&filter=human');

    fireEvent.change(screen.getByRole('searchbox', { name: /search characters/iu }), {
      target: { value: 'Rick' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

    expect(screen.getByText('?page=1&filter=human&search=Rick')).toBeInTheDocument();
  });
});
