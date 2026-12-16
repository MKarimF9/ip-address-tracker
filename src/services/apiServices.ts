import { CustomError, handleError } from "./errorHandler.ts";

const url = "https://geo.ipify.org/api/v2/country,city?apiKey=" + import.meta.env.VITE_GEO_API_KEY + "&ipAddress=";

export async function fetchData(ipAddress: string): Promise<any> {
  try {
    const response = await fetch(url + ipAddress);
    if (!response.ok) {
      throw new CustomError("Could not fetch data from the API", response.status);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof CustomError) {
      handleError(error);
    } else {
      console.error(`Unexpected Error: ${error}`);
    }
  }
}

