import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacter } from '../api/charactersApi';
import { useCharacter } from './useCharacter';

vi.mock('../api/charactersApi', () => ({
  getCharacter: vi.fn(),
}));

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'rick.png',
};

function resetMocks() {
  vi.clearAllMocks();
}

describe('useCharacter initial state', () => {
  beforeEach(resetMocks);

  it('returns initial state when character ID is not provided', () => {
    const { result } = renderHook(() => useCharacter());

    expect(result.current).toEqual({
      character: null,
      isLoading: false,
      error: null,
    });

    expect(getCharacter).not.toHaveBeenCalled();
  });
});

describe('useCharacter data fetching', () => {
  beforeEach(resetMocks);

  it('loads a character successfully', async () => {
    vi.mocked(getCharacter).mockResolvedValue(mockCharacter);

    const { result } = renderHook(() => useCharacter('1'));

    await waitFor(() => {
      expect(result.current.character).toEqual(mockCharacter);
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(getCharacter).toHaveBeenCalledWith(1);
  });

  it('handles loading errors', async () => {
    vi.mocked(getCharacter).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useCharacter('1'));

    await waitFor(() => {
      expect(result.current.error).toBe('Failed to load character');
    });

    expect(result.current.character).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });
});

describe('useCharacter ID changes', () => {
  beforeEach(resetMocks);

  it('loads a new character when ID changes', async () => {
    vi.mocked(getCharacter)
      .mockResolvedValueOnce(mockCharacter)
      .mockResolvedValueOnce({ ...mockCharacter, id: 2, name: 'Morty Smith' });

    const { result, rerender } = renderHook(({ id }) => useCharacter(id), {
      initialProps: { id: '1' },
    });

    await waitFor(() => {
      expect(result.current.character?.name).toBe('Rick Sanchez');
    });

    rerender({ id: '2' });

    await waitFor(() => {
      expect(result.current.character?.name).toBe('Morty Smith');
    });

    expect(getCharacter).toHaveBeenNthCalledWith(1, 1);
    expect(getCharacter).toHaveBeenNthCalledWith(2, 2);
  });
});
