import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPokemonById } from '../services/pokemonApi';
import { Pokemon } from '../types/Pokemon';
import styles from './DetailView.module.css';

const DetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      if (id) {
        try {
          setLoading(true);
          const data = await getPokemonById(parseInt(id));
          setPokemon(data);
          setLoading(false);
        } catch (error) {
          console.error('Failed to fetch Pokemon details:', error);
          setLoading(false);
        }
      }
    };

    fetchPokemon();
  }, [id]);

  const handlePrevious = () => {
    const currentId = parseInt(id || '1');
    const prevId = currentId > 1 ? currentId - 1 : 1025;
    navigate(`/detail/${prevId}`);
  };

  const handleNext = () => {
    const currentId = parseInt(id || '1');
    const nextId = currentId < 1025 ? currentId + 1 : 1;
    navigate(`/detail/${nextId}`);
  };

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!pokemon) {
    return <div className={styles.error}>Pokemon not found</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.navigation}>
        <button onClick={handlePrevious} className={styles.navButton}>
          ← Previous
        </button>
        <button onClick={handleNext} className={styles.navButton}>
          Next →
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.imageSection}>
          <img
            src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
            alt={pokemon.name}
            className={styles.mainImage}
          />
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.name}>
            <span className={styles.id}>#{pokemon.id}</span>
            {pokemon.name}
          </h1>

          <div className={styles.types}>
            {pokemon.types.map(t => (
              <span key={t.type.name} className={styles.type}>
                {t.type.name}
              </span>
            ))}
          </div>

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.label}>Height:</span>
              <span className={styles.value}>{pokemon.height / 10} m</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.label}>Weight:</span>
              <span className={styles.value}>{pokemon.weight / 10} kg</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.label}>Abilities:</span>
              <span className={styles.value}>
                {pokemon.abilities?.map(a => a.ability.name).join(', ') || 'N/A'}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.label}>Base Experience:</span>
              <span className={styles.value}>{pokemon.base_experience || 'N/A'}</span>
            </div>
          </div>

          <div className={styles.stats}>
            <h3>Stats:</h3>
            {pokemon.stats.map(stat => (
              <div key={stat.stat.name} className={styles.statRow}>
                <span className={styles.statName}>{stat.stat.name}:</span>
                <div className={styles.statBar}>
                  <div
                    className={styles.statFill}
                    style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                  ></div>
                  <span className={styles.statValue}>{stat.base_stat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;

