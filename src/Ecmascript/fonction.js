// fonction.js
export const searchById = (id, array) => {
  return array.find((obj) => obj.id === id);
};