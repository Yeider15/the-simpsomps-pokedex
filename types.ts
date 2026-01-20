
export interface PokemonData {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      }
    }
  };
  types: Array<{
    type: {
      name: string;
    }
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    }
  }>;
}

export interface Character {
  id: string;
  name: string;
  pokemonId: number;
  description: string;
  color: string;
  imageUrl: string;
}
