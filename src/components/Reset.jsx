import React from "react";

const Reset = ({ onReset }) => {
  return (
    <button
      onClick={onReset}
      className="py-2 px-4 border-2 rounded-lg bg-gray-300 text-zinc-900 font-bold hover:bg-gray-400 transition-colors cursor-pointer"
    >
      Reset
    </button>
  );
};

export default Reset;
