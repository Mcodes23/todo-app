export function generateId() {
  return `todo-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}
export function formatDate(dateStr) {
  if (!dateStr) return "";
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(dateStr).toLocaleDateString(undefined, options);
}

export function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
