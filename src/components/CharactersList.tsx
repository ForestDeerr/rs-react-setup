import { Link } from 'react-router-dom';
import type { Character } from '../api/charactersApi';

interface CharactersListProps {
  characters: Character[];
  searchParams: string;
}

export function CharactersList({ characters, searchParams }: CharactersListProps) {
  return (
    <ul className="characters-grid">
      {characters.map((character) => (
        <li className="character-card" key={character.id}>
          <Link
            to={{
              pathname: `/characters/${character.id}`,
              search: searchParams,
            }}
          >
            <img src={character.image} alt={character.name} />
            <span>{character.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
