import { createInterface, type Interface } from "readline";
import { stdin, stdout } from "node:process";
import { getCommands } from "./commands.js";
import type { CLICommand } from "./cli_command_type.js";
import type { Pokemon } from "./pokeapi.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
  api: PokeAPI;
  readline: Interface;
  commands: Record<string, CLICommand>;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Map<string, Pokemon>;
}

export function initState(interval: number): State {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > "
  })

  const commands = getCommands();

  return {
    api: new PokeAPI(interval),
    readline: rl,
    commands: commands,
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: new Map<string, Pokemon>(),
  }
}
