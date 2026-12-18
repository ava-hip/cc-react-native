import { api } from "./client";

export async function getFormations({ signal } = {}) {
  const res = await api.get("/training", { signal });
  return res.data;
}

export async function getFormation(slug, { signal } = {}) {
  const res = await api.get(`/training/show/${slug}`, { signal });
  return res.data;
}