export const findLongestWord = (words) => {
  const wordDetails = words.map((word) => ({
    word,
    length: word.length
  }));

  const longestWord = wordDetails.reduce((longest, current) =>
    current.length > longest.length ? current : longest
  );

  return longestWord;
};

const words = ["apple", "banana", "watermelon", "cherry"];
const result = findLongestWord(words);
console.log(result.word, result.length);  // watermelon 10