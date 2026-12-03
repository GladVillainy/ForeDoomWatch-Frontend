function FormatDate(text) {
  if (!text) {
    return "-";
  }
  const date = new Date(text);
  return date.toLocaleDateString("da-DK");
}
export default FormatDate;
