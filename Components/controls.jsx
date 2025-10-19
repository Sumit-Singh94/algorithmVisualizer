import React from "react";
import { FaRedo, FaPlay } from "react-icons/fa";

export default function Controls({
  algorithm,
  setAlgorithm,
  generateArray,
  handleSort,
  speed,
  setSpeed,
  isSorting,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-6">
      <button
        onClick={generateArray}
        disabled={isSorting}
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaRedo /> Reset
      </button>

      <button
        onClick={handleSort}
        disabled={isSorting}
        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaPlay /> Start
      </button>

      <select
        className="bg-gray-800 px-3 py-2 rounded-lg"
        value={algorithm}
        disabled={isSorting}
        onChange={(e) => setAlgorithm(e.target.value)}
      >
        <option value="bubble">Bubble Sort</option>
        <option value="insertion">Insertion Sort</option>
        <option value="selection">Selection Sort</option>
        <option value="merge">Merge Sort</option>
        <option value="quick">Quick Sort</option>
      </select>

      <div className="flex items-center gap-2">
        <label>Speed:</label>
        <input
          type="range"
          min="50"
          max="1000"
          value={speed}
          onChange={(e) => setSpeed(e.target.value)}
          disabled={isSorting}
        />
      </div>
    </div>
  );
}
