import { useEffect, useState } from 'react';
import { getCharacter, type Character } from '../api/charactersApi';

export function useCharacter(characterId: string | undefined) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!characterId) return;

    async function fetchCharacter() {
      setIsLoading(true);
      setError(null);
      setCharacter(null);

      try {
        const data = await getCharacter(Number(characterId));
        setCharacter(data);
      } catch {
        setError('Failed to load character');
      } finally {
        setIsLoading(false);
      }
    }

    void fetchCharacter();
  }, [characterId]);

  return { character, isLoading, error };
}
