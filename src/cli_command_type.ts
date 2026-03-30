import type { State } from "./state.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (State: State, args: string[]) => void;
}
