export function getCategories(f) {
  return (f.path ?? "")
    .split("/")
    .filter(Boolean)
    .slice(1, -1)
    .map((slug) => slug.replace(/-/g, " ").toUpperCase());
}