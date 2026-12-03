export function formatDate(text) {
  if (!text) {
    return "-";
  }
  const date = new Date(text);
  return date.toLocaleDateString("da-DK");
}

export function formatLabel(text) {
  if (!text) {
    return "-";
  }
  return text.replaceAll("_", " ").toUpperCase();
}



