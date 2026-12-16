export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
}

export interface CharactersResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

const API_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters(page: number, search: string): Promise<CharactersResponse> {
  const params = new URLSearchParams({
    page: String(page),
    name: search,
  });

  const response = await fetch(`${API_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }

  return response.json() as Promise<CharactersResponse>;
}

export async function getCharacter(id: number): Promise<Character> {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch character: ${response.status}`);
  }

  return response.json() as Promise<Character>;
}
