export const countOccurrences = (arrays) => {
  return arrays.flat().reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
};

const input = [["apple", "banana", "apple"], ["cherry", "banana", "banana"]];
const output = countOccurrences(input);
console.log(output);  // { apple: 2, banana: 3, cherry: 1 }
