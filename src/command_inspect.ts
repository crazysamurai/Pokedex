import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export function commandInspect(state: State, args: string[]) {
  const [pokemonName] = args;
  if (pokemonName === undefined) throw new Error("invalid command, see help for more")
  if (state.pokedex.has(pokemonName)) {
    const pokemon: Pokemon | undefined = state.pokedex.get(pokemonName);
    if (!pokemon) throw new Error("Error getting data from pokedex");
    console.log(`Name: ${pokemon.name}\nHeight: ${pokemon.height}\nWeight: ${pokemon.weight}`);
    console.log("Stats:");
    for (let stat of pokemon.stats) {
      console.log(`  - ${stat.stat.name}: ${stat.base_stat}`)
    }
    console.log("Types:")
    for (let type of pokemon.types) {
      console.log(`  - ${type.type.name}`);
    }

  } else {
    console.log("you have not caught that pokemon yet");
  }
}
