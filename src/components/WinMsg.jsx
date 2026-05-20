import React from "react";

const WinMsg = ({ won, moveCount }) => {
  if (!won) {
    return (
      <div className="text-sm text-gray-200">
        Keep going to find every pair!
      </div>
    );
  }

  return (
    <div className="text-lg font-semibold text-green-300">
      🎉 You won in {moveCount} move{moveCount === 1 ? "" : "s"}!
    </div>
  );
};

export default WinMsg;
