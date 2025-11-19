import { httpClient } from "./httpClient";

export const login = async (userData) =>
  await httpClient(`/login`, "POST", userData);

export const register = async (userData) =>
  await httpClient(`/register`, "POST", userData);

export const logout = async () => await httpClient(`/logout`, "POST");
