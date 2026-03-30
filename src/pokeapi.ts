import { Cache, type CacheEntry } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;
  constructor(interval: number) {
    this.cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations | undefined> {
    const fullURL = pageURL ?? `${PokeAPI.baseURL}/location-area/`;

    if (this.cache.get(fullURL)) {
      const locations = this.cache.get<Promise<ShallowLocations>>(fullURL)?.val;
      console.log("CACHE USED")
      return locations;
    }

    try {
      const response = await fetch(fullURL, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

      const locations: Promise<ShallowLocations> = await response.json();
      this.cache.add<Promise<ShallowLocations>>(fullURL, locations);
      console.log("FETCHED AND ADDED TO CACHE")
      return locations;
    } catch (err) {
      if (err instanceof Error) {
        throw new Error(`Failed to fetch locations: ${err.message}`)
      } else {
        throw new Error("Unknown Error")
      }
    }
  }

  async fetchLocation(locationName: string): Promise<Location | undefined> {
    const fullURL = `${PokeAPI.baseURL}/location-area/${locationName}`;

    if (this.cache.get(fullURL)) {
      const locations = this.cache.get<Promise<Location>>(fullURL)?.val;
      return locations;
    }

    try {
      const response = await fetch(fullURL, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

      const locationData: Promise<Location> = await response.json();
      this.cache.add<Promise<Location>>(fullURL, locationData);
      return locationData;
    } catch (err) {
      if (err instanceof Error) {
        throw new Error(`Failed to fetch location ${locationName}: ${err.message}`)
      } else {
        throw new Error("Unknown Error")
      }
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon | undefined> {
    const fullURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    if (this.cache.get(fullURL)) {
      const pokemonData = this.cache.get<Promise<Pokemon>>(fullURL)?.val;
      return pokemonData;
    }

    try {
      const response = await fetch(fullURL, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

      const pokemonData: Promise<Pokemon> = await response.json();
      this.cache.add<Promise<Pokemon>>(fullURL, pokemonData);
      return pokemonData;
    } catch (err) {
      if (err instanceof Error) {
        throw new Error(`Failed to fetch pokemon ${pokemonName}: ${err.message}`)
      } else {
        throw new Error("Unknown Error")
      }
    }
  }
}


export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number
  id: number
  location: {
    name: string
    url: string
  }
  name: string
  names: {
    language: {
      name: string
      url: string
    }
    name: string
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string
      url: string
    }
    version_details: {
      encounter_details: {
        chance: number
        condition_values: any[]
        max_level: number
        method: {
          name: string
          url: string
        }
        min_level: number
      }[]
      max_chance: number
      version: {
        name: string
        url: string
      }
    }[]
  }[]
};

export type Pokemon = {
  abilities: Array<{
    ability: {
      name: string
      url: string
    }
    is_hidden: boolean
    slot: number
  }>
  base_experience: number
  cries: {
    latest: string
    legacy: string
  }
  forms: Array<{
    name: string
    url: string
  }>
  game_indices: Array<{
    game_index: number
    version: {
      name: string
      url: string
    }
  }>
  height: number
  held_items: Array<{
    item: {
      name: string
      url: string
    }
    version_details: Array<{
      rarity: number
      version: {
        name: string
        url: string
      }
    }>
  }>
  id: number
  is_default: boolean
  location_area_encounters: string
  moves: Array<{
    move: {
      name: string
      url: string
    }
    version_group_details: Array<{
      level_learned_at: number
      move_learn_method: {
        name: string
        url: string
      }
      order?: number
      version_group: {
        name: string
        url: string
      }
    }>
  }>
  name: string
  order: number
  past_abilities: Array<{
    abilities: Array<{
      ability: any
      is_hidden: boolean
      slot: number
    }>
    generation: {
      name: string
      url: string
    }
  }>
  past_stats: Array<{
    generation: {
      name: string
      url: string
    }
    stats: Array<{
      base_stat: number
      effort: number
      stat: {
        name: string
        url: string
      }
    }>
  }>
  past_types: Array<any>
  species: {
    name: string
    url: string
  }
  sprites: {
    back_default: string
    back_female: string
    back_shiny: string
    back_shiny_female: string
    front_default: string
    front_female: string
    front_shiny: string
    front_shiny_female: string
    other: {
      dream_world: {
        front_default: string
        front_female: any
      }
      home: {
        front_default: string
        front_female: string
        front_shiny: string
        front_shiny_female: string
      }
      "official-artwork": {
        front_default: string
        front_shiny: string
      }
      showdown: {
        back_default: string
        back_female: string
        back_shiny: string
        back_shiny_female: any
        front_default: string
        front_female: string
        front_shiny: string
        front_shiny_female: string
      }
    }
    versions: {
      "generation-i": {
        "red-blue": {
          back_default: string
          back_gray: string
          back_transparent: string
          front_default: string
          front_gray: string
          front_transparent: string
        }
        yellow: {
          back_default: string
          back_gray: string
          back_transparent: string
          front_default: string
          front_gray: string
          front_transparent: string
        }
      }
      "generation-ii": {
        crystal: {
          back_default: string
          back_shiny: string
          back_shiny_transparent: string
          back_transparent: string
          front_default: string
          front_shiny: string
          front_shiny_transparent: string
          front_transparent: string
        }
        gold: {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
          front_transparent: string
        }
        silver: {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
          front_transparent: string
        }
      }
      "generation-iii": {
        emerald: {
          front_default: string
          front_shiny: string
        }
        "firered-leafgreen": {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
        "ruby-sapphire": {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
      }
      "generation-iv": {
        "diamond-pearl": {
          back_default: string
          back_female: string
          back_shiny: string
          back_shiny_female: string
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
        "heartgold-soulsilver": {
          back_default: string
          back_female: string
          back_shiny: string
          back_shiny_female: string
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
        platinum: {
          back_default: string
          back_female: string
          back_shiny: string
          back_shiny_female: string
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
      }
      "generation-ix": {
        "scarlet-violet": {
          front_default: string
          front_female: any
        }
      }
      "generation-v": {
        "black-white": {
          animated: {
            back_default: string
            back_female: string
            back_shiny: string
            back_shiny_female: string
            front_default: string
            front_female: string
            front_shiny: string
            front_shiny_female: string
          }
          back_default: string
          back_female: string
          back_shiny: string
          back_shiny_female: string
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
      }
      "generation-vi": {
        "omegaruby-alphasapphire": {
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
        "x-y": {
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
      }
      "generation-vii": {
        icons: {
          front_default: string
          front_female: any
        }
        "ultra-sun-ultra-moon": {
          front_default: string
          front_female: string
          front_shiny: string
          front_shiny_female: string
        }
      }
      "generation-viii": {
        "brilliant-diamond-shining-pearl": {
          front_default: string
          front_female: any
        }
        icons: {
          front_default: string
          front_female: string
        }
      }
    }
  }
  stats: Array<{
    base_stat: number
    effort: number
    stat: {
      name: string
      url: string
    }
  }>
  types: Array<{
    slot: number
    type: {
      name: string
      url: string
    }
  }>
  weight: number
}

