import type { State } from "./state.js";
import type { CLICommand } from "./cli_command_type.js";

export async function startREPL(state: State) {
  const commands: Record<string, CLICommand> = state.commands;
  const rl = state.readline;

  rl.prompt();

  rl.on("line", async (input: string) => {
    const words: string[] = cleanInput(input);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    //handle command
    const command = commands[words[0]];
    const args = words.slice(1)
    if (command) {
      try {
        await command.callback(state, args);
      } catch (err) {
        console.log((err as Error).message)
      }
    } else {
      console.log("Unknown command")
    }

    rl.prompt();
  })
}

//remove spaces from the input
export function cleanInput(input: string): string[] {
  const trimmedInput = input.trim();
  if (trimmedInput.length === 0) return [];
  const words = trimmedInput.toLocaleLowerCase().split(/\s+/);
  return words;
}
