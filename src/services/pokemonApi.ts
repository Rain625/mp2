import axios from 'axios';
import { Pokemon, PokemonListResponse } from '../types/Pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

// Get Pokemon list
export const getPokemonList = async (limit: number = 1500): Promise<PokemonListResponse> => {
  const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}`);
  return response.data;
};

// Get single Pokemon by name
export const getPokemonByName = async (name: string): Promise<Pokemon> => {
  const response = await axios.get(`${BASE_URL}/pokemon/${name}`);
  return response.data;
};

// Get Pokemon by ID
export const getPokemonById = async (id: number): Promise<Pokemon> => {
  const response = await axios.get(`${BASE_URL}/pokemon/${id}`);
  return response.data;
};

// Get all Pokemon types
export const getPokemonTypes = async () => {
  const response = await axios.get(`${BASE_URL}/type`);
  return response.data.results;
};

