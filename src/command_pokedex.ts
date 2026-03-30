import type { State } from "./state.js";

export async function commandPokedex(state: State) {
  const pokedex = state.pokedex;
  if (pokedex.size === 0) {
    console.log(`your pokedex is empty, try catching something`);
    return;
  }
  console.log("Your Pokedex:")
  for (let pokemon of pokedex.keys()) console.log(` - ${pokemon}`);
}
