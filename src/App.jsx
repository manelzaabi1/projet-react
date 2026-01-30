import React from 'react';
import './App.css';
import { findLongestWord } from './Ecmascript/findLongestWord';  // Vérifie que le chemin est correct
import { searchById } from './Ecmascript/fonction';  // Vérifie que le chemin est correct
import { calculateTotalScore } from './Ecmascript/calculateTotalScore';
import { countOccurrences } from './Ecmascript/countOccurrences';
function App() {
  // Exemple pour findLongestWord
  const words = ["apple", "banana", "watermelon", "cherry"];
  const longestWordResult = findLongestWord(words);

  // Exemple pour countOccurrences
  const input = [["apple", "banana", "apple"], ["cherry", "banana", "banana"]];
  const occurrences = countOccurrences(input);

  // Exemple pour calculateTotalScore
  const grades = [40, 60, 35, 75, 80];
  const totalScore = calculateTotalScore(grades);

  // Exemple pour searchById
  let tab = [
    { id: 1, name: "Alice", age: 30 },
    { id: 2, name: "Bob", age: 25 },
  ];
  const searchResult = searchById(1, tab);

  return (
    <div className="App">
      <h1>Test des Fonctions</h1>

      <p>Le mot le plus long est : {longestWordResult.word} avec une longueur de {longestWordResult.length}</p>

      <p>Occurrences des éléments dans le tableau :</p>
      <pre>{JSON.stringify(occurrences, null, 2)}</pre>

      <p>Total des notes des élèves après bonus : {totalScore}</p>

      <p>Résultat de la recherche par ID :</p>
      <pre>{JSON.stringify(searchResult, null, 2)}</pre>
    </div>
  );
}

export default App;
