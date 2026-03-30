import type { State } from "./state.js";

export async function commandCatch(state: State, args: string[]) {
  const [pokemonName] = args;
  if (pokemonName === undefined) {
    throw new Error("invalid command, see help for more")
  }
  const api = state.api;
  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemonData = await api.fetchPokemon(pokemonName);
  if (pokemonData) {
    const baseXP = pokemonData.base_experience;
    const randoomizedXP = Math.random() * baseXP;
    const thresholdXP = 50;
    if (randoomizedXP < thresholdXP) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex.set(pokemonName, pokemonData);
    } else {
      console.log(`${pokemonName} escaped!`)
    }

  }
}
