function FormatLabel(text) {
  if (!text) {
    return "-";
  }
  return text.replaceAll("_", " ").toUpperCase();
}
export default FormatLabel;
