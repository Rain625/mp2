import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePokemon } from '../context/PokemonContext';
import { getPokemonTypes } from '../services/pokemonApi';
import { Pokemon } from '../types/Pokemon';
import styles from './GalleryView.module.css';

const GalleryView: React.FC = () => {
  const { pokemons, loading } = usePokemon();
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const typesData = await getPokemonTypes();
        setTypes(typesData.map((t: any) => t.name));
      } catch (error) {
        console.error('Failed to fetch types:', error);
      }
    };

    fetchTypes();
    setFilteredPokemons(pokemons);
  }, [pokemons]);

  // 类型过滤 (AND逻辑)
  useEffect(() => {
    if (selectedTypes.length === 0) {
      setFilteredPokemons(pokemons);
    } else {
      const filtered = pokemons.filter(pokemon => {
        const pokemonTypes = pokemon.types.map(t => t.type.name);
        return selectedTypes.every(selectedType => pokemonTypes.includes(selectedType));
      });
      setFilteredPokemons(filtered);
    }
  }, [selectedTypes, pokemons]);

  const handleTypeToggle = (type: string) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Pokemon Gallery</h1>
      
      <div className={styles.filterSection}>
        <h3>Filter by Type:</h3>
        <div className={styles.typeFilters}>
          {types.slice(0, 18).map(type => (
            <button
              key={type}
              className={`${styles.typeButton} ${
                selectedTypes.includes(type) ? styles.active : ''
              }`}
              onClick={() => handleTypeToggle(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.gallery}>
        {filteredPokemons.map(pokemon => (
          <Link
            key={pokemon.id}
            to={`/detail/${pokemon.id}`}
            className={styles.card}
          >
            <img
              src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
              alt={pokemon.name}
              className={styles.image}
            />
            <div className={styles.cardInfo}>
              <span className={styles.id}>#{pokemon.id}</span>
              <h3 className={styles.name}>{pokemon.name}</h3>
              <div className={styles.types}>
                {pokemon.types.map(t => (
                  <span key={t.type.name} className={styles.typeBadge}>
                    {t.type.name}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GalleryView;

