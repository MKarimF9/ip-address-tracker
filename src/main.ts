import { fetchData } from "./services/apiServices.ts";
import { initMap, showLocation } from "./map.ts";
import { CustomError, handleError } from "./services/errorHandler.ts";

const ip_address = document.getElementById("ip-address");

const search_form = document.getElementById("search-form");
const search_input = document.getElementById(
  "search-input",
) as HTMLInputElement;

search_form?.addEventListener("submit", handleFormSubmit);

//set text to 4 fields
function setText(id: string, text: string) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}

function main() {
  initMap();
}

main();

async function handleFormSubmit(event: Event) {
  event.preventDefault();
  console.log("Form submitted");
  if (search_input?.value.trim() === "" || search_input?.value === null) {
    console.error("Input is empty");
    return;
  } else {
    const fetchedData = await fetchData(search_input.value);
    if (!fetchedData) return;
    console.log(fetchedData);
    setText("ip-address", fetchedData.ip);
    setText(
      "location",
      `${fetchedData.location.city}, ${fetchedData.location.region}, ${fetchedData.location.postalCode}`,
    );
    setText("timezone", `UTC ${fetchedData.location.timezone}`);
    setText("isp", fetchedData.isp);
    showLocation(fetchedData.location.lat, fetchedData.location.lng);
    search_input.value = "";
  }
}
