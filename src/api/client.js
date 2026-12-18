import axios from "axios";

export const api = axios.create({
  baseURL: "https://dawan.org/public",
  timeout: 10000,
});