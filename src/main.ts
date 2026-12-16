import { fetchData } from "./services/apiServices.ts";
import { initMap } from "./map.ts";


async function main() {
  console.log(await fetchData("8.8.8.8"));
  initMap();
}

main();
