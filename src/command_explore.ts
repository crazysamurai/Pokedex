import type { State } from "./state.js";

export async function commandExplore(state: State, args: string[]) {
  const [location] = args;
  if (location === undefined) {
    throw new Error("invalid command, see help for more")
  }
  const api = state.api;
  console.log(`Exploring ${location}...`);
  const locationData = await api.fetchLocation(location);
  if (locationData) {
    console.log("Found Pokemon:")
    let pokemonList = locationData.pokemon_encounters;
    for (let pokemonData of pokemonList) {
      console.log(`  - ${pokemonData.pokemon.name}`);
    }
  }





}
