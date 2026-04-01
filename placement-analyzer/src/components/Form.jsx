import { useState } from "react";

export default function Form() {
  const [cgpa, setCgpa] = useState("");
  const [result, setResult] = useState(null);

  const analyze = () => {
    let score = 50;

    if (cgpa > 8) score += 20;

    setResult(score);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md mx-auto mt-10">
      
      <input
        placeholder="Enter CGPA"
        className="border p-2 w-full mb-4 rounded"
        onChange={(e) => setCgpa(e.target.value)}
      />

      <button
        onClick={analyze}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        Analyze
      </button>

      {result && (
        <h2 className="mt-4 text-xl font-bold">
          Placement Chance: {result}%
        </h2>
      )}
    </div>
  );
}