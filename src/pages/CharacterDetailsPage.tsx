import { useParams } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';
import { Link, useSearchParams } from 'react-router-dom';

export function CharacterDetailsPage() {
  const { characterId } = useParams();
  const { character, isLoading, error } = useCharacter(characterId);
  const [searchParams] = useSearchParams();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!character) return null;

  return (
    <>
      <Link to={`/characters?${searchParams.toString()}`}>← Back to characters</Link>
      <section>
        <h2>{character.name}</h2>
        <img src={character.image} alt={character.name} />
        <p>Status: {character.status}</p>
        <p>Species: {character.species}</p>
        <p>Gender: {character.gender}</p>
      </section>
    </>
  );
}
