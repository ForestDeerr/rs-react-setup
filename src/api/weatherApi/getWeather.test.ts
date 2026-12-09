import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getWeather } from './getWeather';

describe('getWeather', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should return weather data when request is successful', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          current: {
            temperature_2m: 0.5,
            weather_code: 71,
          },
        }),
        { status: 200 },
      ),
    );

    const result = await getWeather(53.9, 27.56, 'metric');

    expect(result).toEqual({
      temperature: 0.5,
      code: 71,
      fetchedAt: expect.any(Number),
      unit: '°C',
    });
  });

  it('should throw an error when request fails', async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(null, { status: 500 }));

    await expect(getWeather(53.9, 27.56, 'metric')).rejects.toThrow('Failed to get weather');
  });
});
