import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const maxLength = 100;

  const wordCounts = () => {
    if (text.trim() === "") {
      return 0;
    }
    return text.trim().split(/\s+/).length;
  };

  const characterCountWithSpaces = () => {
    return text.length;
  };

  const characterCountWithoutSpaces = () => {
    return text.replace(/\s/g, "").length;
  };

  const remainingCharacters = maxLength - text.length;

  const characterColor =
    remainingCharacters === 0
      ? "text-red-500"
      : text.length >= 80
        ? "text-orange-500"
        : "text-gray-500";

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center p-4 flex-col gap-6">
      <h1 className="text-3xl font-bold text-gray-100 text-center">
        React Word and Character Counter App
      </h1>

      <div className="w-full max-w-xl bg-slate-800 p-6 rounded-2xl shadow-xl">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text..."
          className="w-full h-48 bg-slate-900 text-gray-100 border border-slate-600 rounded-xl p-4 outline-none resize-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-gray-500"
          maxLength={maxLength}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          {/* Word Card */}
          <div className="bg-slate-900 p-4 rounded-xl text-center flex flex-col gap-2">
            <h2 className="text-gray-300">Words</h2>
            <span className="text-2xl font-bold text-white">
              {wordCounts()}
            </span>
          </div>

          {/* Character Card */}
          <div className="bg-slate-900 p-4 rounded-xl text-center flex flex-col gap-2">
            <h2 className="text-gray-300">Characters</h2>
            <span className="text-2xl font-bold text-white">
              {characterCountWithSpaces()}
            </span>
          </div>

          {/* Character Without Spaces Card */}
          <div className="bg-slate-900 p-4 rounded-xl text-center flex flex-col gap-2">
            <h2 className="text-gray-300">Characters (Without Spaces)</h2>
            <span className="text-2xl font-bold text-white">
              {characterCountWithoutSpaces()}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center mt-5 text-sm">
          <span className="text-gray-400">
            {text.length} / {maxLength} characters
          </span>
          <span className={`font-medium ${characterColor}`}>
            {remainingCharacters} remaining
          </span>
        </div>
        <button
          className="w-full mt-5 bg-rose-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl cursor-pointer transition-colors duration-300"
          onClick={() => setText("")}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
