/**
 * counts the length of the filtered list, sorts the list
 *  based on where the field is equal to the value
 * @param {Array} list the list to count
 * @param {String} field name of the field to check
 * @param {String} value the required value the filed must have
 * @returns {int} the value where the list matches field and where field is equal to value
 */
export function count(list, field, value) {
  const filteredList = list.filter((item) => item[field] === value);
  return filteredList.length;
}
