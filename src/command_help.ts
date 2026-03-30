import type { State } from "./state.js";
import type { CLICommand } from "./cli_command_type.js";

export async function commandHelp(State: State) {
  console.log("Welcome to the Pokedex!\nUsage:");
  const commands: Record<string, CLICommand> = State.commands;
  for (let key in commands) {
    const command = commands[key];
    console.log(`${command.name}: ${command.description}`)
  }
}
