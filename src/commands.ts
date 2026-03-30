import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_map_back.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./cli_command_type.js";

//create commands object
export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays the next 20 locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 locations",
      callback: commandMapBack,
    },
    explore: {
      name: "explore <location name>",
      description: "Displays all the Pokemons in the location",
      callback: commandExplore,
    },
    catch: {
      name: "catch <Pokemon name>",
      description: "Tries to catch and add pokemon to pokedex",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect <pokemon name>",
      description: "Displays information about already caught pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays names of all the caught pokemons",
      callback: commandPokedex,
    }
  }
  // can add more commands here
};

