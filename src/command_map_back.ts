import type { State } from "./state.js";

export async function commandMapBack(state: State) {
  const api = state.api;
  const pageURL = state.prevLocationsURL;
  if (!pageURL) {
    if (!state.nextLocationsURL) console.log("Can't go back, You must explore first. Try using map command")
    else console.log("you're on the first page")
    return;
  }

  const response = await api.fetchLocations(pageURL ?? undefined);
  if (response) {
    state.nextLocationsURL = response.next;
    state.prevLocationsURL = response.previous;

    let locationsArray = [];

    for (let location of response.results) {
      locationsArray.push(location.name);
    }

    locationsArray.map(location => console.log(location))
  }


}
