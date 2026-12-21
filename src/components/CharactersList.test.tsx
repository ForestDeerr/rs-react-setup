import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import type { Character } from '../api/charactersApi';
import { CharactersList } from './CharactersList';

const characters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    image: 'rick.png',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    image: 'morty.png',
  },
];

function renderCharactersList(searchParams = '') {
  return render(
    <MemoryRouter>
      <CharactersList characters={characters} searchParams={searchParams} />
    </MemoryRouter>,
  );
}

describe('CharactersList', () => {
  it('renders all characters', () => {
    renderCharactersList();

    const list = screen.getByRole('list');

    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('link', { name: /Rick Sanchez/u })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Morty Smith/u })).toBeInTheDocument();
  });

  it('creates links with character IDs', () => {
    renderCharactersList();

    expect(screen.getByRole('link', { name: /Rick Sanchez/u })).toHaveAttribute(
      'href',
      '/characters/1',
    );
    expect(screen.getByRole('link', { name: /Morty Smith/u })).toHaveAttribute(
      'href',
      '/characters/2',
    );
  });

  it('preserves search parameters in character links', () => {
    renderCharactersList('?page=2&search=Rick');

    expect(screen.getByRole('link', { name: /Rick Sanchez/u })).toHaveAttribute(
      'href',
      '/characters/1?page=2&search=Rick',
    );
  });

  it('renders an empty list when there are no characters', () => {
    render(
      <MemoryRouter>
        <CharactersList characters={[]} searchParams="" />
      </MemoryRouter>,
    );

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});
