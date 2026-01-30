let lastId = 0;
let tab = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 }
];

const addObject = (name, age) => {
  tab.push({ id: ++lastId, name, age });
};

const searchById = (id) => {
  return tab.find((obj) => obj.id === id);
};

addObject("Charlie", 28);
console.log(tab);  // Affiche le tableau avec les nouveaux objets ajoutés

const searchResult = searchById(1);
console.log(searchResult);  // { id: 1, name: "Alice", age: 30 }