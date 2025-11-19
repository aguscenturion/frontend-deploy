import { httpClient } from "./httpClient";

export const getSuperheroes = async () => await httpClient("/superheroes");
