import { Link } from 'react-router-dom';
import type { Character } from '../api/charactersApi';

interface CharactersListProps {
  characters: Character[];
  searchParams: string;
}

export function CharactersList({ characters, searchParams }: CharactersListProps) {
  return (
    <ul>
      {characters.map((character) => (
        <li key={character.id}>
          <Link
            to={{
              pathname: `/characters/${character.id}`,
              search: searchParams,
            }}
          >
            {character.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
