import type { State } from "./state.js";

export async function commandMap(state: State) {
  const api = state.api;
  const pageURL = state.nextLocationsURL;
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
