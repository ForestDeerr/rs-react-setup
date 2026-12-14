import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { searchCity } from './searchCity';

describe('searchCity', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should return cities when request is successful', async () => {
    const cities = [
      {
        id: 625144,
        name: 'Minsk',
        country: 'Belarus',
        latitude: 53.9,
        longitude: 27.56,
      },
    ];

    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ results: cities }), { status: 200 }),
    );

    const result = await searchCity('Minsk');

    expect(result).toEqual(cities);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it('should return an empty array when no cities are found', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ results: [] }), { status: 200 }),
    );

    const result = await searchCity('UnknownCity');

    expect(result).toEqual([]);
  });

  it('should throw an error when request fails', async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(null, { status: 500 }));

    await expect(searchCity('Minsk')).rejects.toThrow('Failed to search for city');
  });
});
