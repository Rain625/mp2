import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { getPokemonList, getPokemonByName } from '../services/pokemonApi';
import { Pokemon } from '../types/Pokemon';

interface PokemonContextType {
  pokemons: Pokemon[];
  loading: boolean;
}

const PokemonContext = createContext<PokemonContextType>({
  pokemons: [],
  loading: true,
});

export const usePokemon = () => useContext(PokemonContext);

export const PokemonProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const listData = await getPokemonList(1500);
        const pokemonDetails = await Promise.all(
          listData.results.map(item => getPokemonByName(item.name))
        );
        
        // Filter out Pokemon without images and keep only ID 1-1025
        const filteredData = pokemonDetails.filter(p => 
          p.id <= 1025 && p.sprites.front_default
        );
        
        setPokemons(filteredData);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch Pokemon data:', error);
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <PokemonContext.Provider value={{ pokemons, loading }}>
      {children}
    </PokemonContext.Provider>
  );
};

