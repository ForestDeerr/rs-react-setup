import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCharacter, getCharacters } from './charactersApi';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCharacters', () => {
  it('fetches characters with pagination and search parameters', async () => {
    const responseData = {
      info: { count: 1, pages: 1, next: null, prev: null },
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

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(responseData),
    });

    vi.stubGlobal('fetch', fetchMock);

    const result = await getCharacters(2, 'Rick');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=Rick',
    );
    expect(result).toEqual(responseData);
  });

  it('throws an error when the request fails', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    vi.stubGlobal('fetch', fetchMock);

    await expect(getCharacters(1, 'Unknown')).rejects.toThrow('Failed to fetch characters: 404');
  });
});

describe('getCharacter', () => {
  it('fetches a character by ID', async () => {
    const responseData = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      image: 'rick.png',
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(responseData),
    });

    vi.stubGlobal('fetch', fetchMock);

    const result = await getCharacter(1);

    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/1');
    expect(result).toEqual(responseData);
  });

  it('throws an error when the request fails', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    vi.stubGlobal('fetch', fetchMock);

    await expect(getCharacter(999)).rejects.toThrow('Failed to fetch character: 404');
  });
});
