import React, { useEffect, useState } from "react";
import cardsData from "../data/cards";

const GameBoard = ({
  gridSize,
  resetKey,
  setMoveCount,
  setWon,
  won,
  startTimer,
}) => {
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);

  const [disabled, setDisabled] = useState(false);

  const [cards, setCards] = useState(cardsData);

  function initializeGame() {
    const totalCards = gridSize * gridSize; // 16
    const shuffledCards = [...cardsData]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards);

    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setDisabled(false);
    setWon(false);
  }

  useEffect(() => {
    initializeGame();
  }, [gridSize, resetKey]);

  const checkMatch = (secondId) => {
    const [firstId] = flipped;
    const firstCard = cards.find((card) => card.id === firstId);
    const secondCard = cards.find((card) => card.id === secondId);

    if (!firstCard || !secondCard) {
      setFlipped([]);
      setDisabled(false);
      return;
    }

    if (firstCard.emoji === secondCard.emoji) {
      setSolved((prev) => {
        const nextSolved = [...prev, firstId, secondId];
        if (nextSolved.length === cards.length) {
          setWon(true);
        }
        return nextSolved;
      });
      setFlipped([]);
      setDisabled(false);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 1000);
    }
  };

  const handleClick = (id) => {
    if (disabled || won || isFlipped(id)) return;

    if (flipped.length === 0) {
      startTimer?.();
      setFlipped([id]);
      return;
    }

    if (flipped.length === 1) {
      setDisabled(true);
      if (id !== flipped[0]) {
        setMoveCount((prev) => prev + 1);
        setFlipped([...flipped, id]);
        checkMatch(id);
      } else {
        setFlipped([]);
        setDisabled(false);
      }
    }
  };

  const isFlipped = (id) => {
    return flipped.includes(id) || solved.includes(id);
  };

  const isSolved = (id) => {
    return solved.includes(id);
  };

  return (
    <>
      <div
        className={`grid grid-cols-${gridSize} gap-4`}
        style={{
          gridTemplateColumns: `repeat(${gridSize},minmax(0,1fr))`,
          width: `min(100%,${gridSize * 5}rem)`,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleClick(card.id)}
            className={`aspect-square flex justify-center items-center text-4xl font-bold rounded-lg cursor-pointer transition-all duration-300 ${isFlipped(card.id) ? (isSolved(card.id) ? "bg-green-400 text-white" : "bg-blue-400 text-white") : "bg-gray-100 text-gray-300"}`}
          >
            {isFlipped(card.id) ? card.emoji : "?"}
          </div>
        ))}
      </div>
    </>
  );
};

export default GameBoard;
