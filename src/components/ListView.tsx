import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePokemon } from '../context/PokemonContext';
import { Pokemon } from '../types/Pokemon';
import styles from './ListView.module.css';

const ListView: React.FC = () => {
  const { pokemons, loading } = usePokemon();
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'id' | 'height' | 'weight'>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    setFilteredPokemons(pokemons);
  }, [pokemons]);

  // 搜索过滤
  useEffect(() => {
    let filtered = pokemons.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 排序
    filtered.sort((a, b) => {
      if (sortBy === 'name') {
        return sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      } else if (sortBy === 'height') {
        return sortOrder === 'asc' ? a.height - b.height : b.height - a.height;
      } else if (sortBy === 'weight') {
        return sortOrder === 'asc' ? a.weight - b.weight : b.weight - a.weight;
      } else {
        return sortOrder === 'asc' ? a.id - b.id : b.id - a.id;
      }
    });

    setFilteredPokemons(filtered);
  }, [searchTerm, sortBy, sortOrder, pokemons]);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Pokemon List</h1>
      
      <div className={styles.controls}>
        <input
          type="text"
          placeholder="Search Pokemon..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
        
        <div className={styles.sortControls}>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'id' | 'height' | 'weight')}
            className={styles.select}
          >
            <option value="id">Sort by ID</option>
            <option value="name">Sort by Name</option>
            <option value="height">Sort by Height</option>
            <option value="weight">Sort by Weight</option>
          </select>
          
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            className={styles.select}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <div className={styles.list}>
        {filteredPokemons.map(pokemon => (
          <Link
            key={pokemon.id}
            to={`/detail/${pokemon.id}`}
            className={styles.listItem}
          >
            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
              className={styles.sprite}
            />
            <div className={styles.info}>
              <span className={styles.id}>#{pokemon.id}</span>
              <span className={styles.name}>{pokemon.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ListView;

