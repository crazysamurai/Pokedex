import type { State } from "./state.js";

export async function commandExit(State: State) {
  console.log("Closing the Pokedex... Goodbye!");
  State.readline.close();
  process.exit(0);
}
