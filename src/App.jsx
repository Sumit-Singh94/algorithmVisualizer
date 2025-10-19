import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar"
import Controls from "../Components/controls";
import Bars from "../Components/bars";

import { bubbleSort } from "../Algorithms/bubblesort";
import { insertionSort } from "../Algorithms/insertionsort";
import { selectionSort } from "../Algorithms/selectionsort";
import { mergeSort } from "../Algorithms/mergesort";
import { quickSort } from "../Algorithms/quicksort";

export default function App() {
  const [array, setArray] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [speed, setSpeed] = useState(200);
  const [algorithm, setAlgorithm] = useState("bubble");

  useEffect(() => {
    generateArray();
  }, []);

  const generateArray = () => {
    if (isSorting) return;
    const newArr = Array.from({ length: 30 }, () => Math.floor(Math.random() * 250) + 30);
    setArray(newArr);
  };

  const handleSort = async () => {
    setIsSorting(true);
    switch (algorithm) {
      case "bubble":
        await bubbleSort(array, setArray, speed);
        break;
      case "insertion":
        await insertionSort(array, setArray, speed);
        break;
      case "selection":
        await selectionSort(array, setArray, speed);
        break;
      case "merge":
        await mergeSort(array, setArray, speed);
        break;
      case "quick":
        await quickSort(array, setArray, speed);
        break;
      default:
        break;
    }
    setIsSorting(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center px-6">
      <Navbar />
      <Controls
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        generateArray={generateArray}
        handleSort={handleSort}
        speed={speed}
        setSpeed={setSpeed}
        isSorting={isSorting}
      />
      <Bars array={array} />
      <p className="text-gray-400 text-sm mt-6">
        Visualize sorting algorithms step-by-step with adjustable speed.
      </p>
    </div>
  );
}
