export function truncate(text) {
  if (!text) {
    return ""
  }
  if (text.length > 100) {
    return text.slice(0,100) + "...";
  }
  return text;
};