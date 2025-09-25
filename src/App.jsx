import React, { useState } from "react";

export default function App() {
  const [name, setName] = useState("red");
  const [color, setColor] = useState("red");

  const names = ["red", "blue", "orange"];
  const colors = ["red", "blue", "orange"];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold cursor-pointer">FN 42</h1>
        <nav>
          <ul className="flex gap-6">
            {names.map((n) => (
              <li key={n}>
                <button
                  onClick={() => setName(n)}
                  className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-md text-white transition"
                >
                  {n}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="mb-6 flex gap-4">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`px-4 py-2 rounded-md text-white font-medium transition`}
              style={{ backgroundColor: c }}
            >
              {c}
            </button>
          ))}
        </div>

        <div
          className="text-4xl font-extrabold px-8 py-6 rounded-xl shadow-lg"
          style={{ backgroundColor: color, color: "white" }}
        >
          {name}
        </div>
      </main>

      <footer className="bg-gray-900 text-center text-white py-4">FN 42</footer>
    </div>
  );
}
