import { useState } from "react";
import { grids } from "./data/grids.js";
import GameScreen from "./components/GameScreen.jsx";
import ResultsScreen from "./components/ResultsScreen.jsx";
import HomeScreen from "./components/HomeScreen.jsx";

function pickRandomGrid() {
  return grids[Math.floor(Math.random() * grids.length)];
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [currentGrid, setCurrentGrid] = useState(null);
  const [gameResults, setGameResults] = useState(null);

  function startRandom() {
    setCurrentGrid(pickRandomGrid());
    setScreen("game");
  }

  function startSpecific(grid) {
    setCurrentGrid(grid);
    setScreen("game");
  }

  function finishGame(results) {
    setGameResults(results);
    setScreen("results");
  }

  function playAgain() {
    setCurrentGrid(pickRandomGrid());
    setGameResults(null);
    setScreen("game");
  }

  function goHome() {
    setCurrentGrid(null);
    setGameResults(null);
    setScreen("home");
  }

  return (
    <div className="app">
      {screen === "home" && (
        <HomeScreen grids={grids} onRandom={startRandom} onPick={startSpecific} />
      )}
      {screen === "game" && currentGrid && (
        <GameScreen grid={currentGrid} onFinish={finishGame} onHome={goHome} />
      )}
      {screen === "results" && (
        <ResultsScreen results={gameResults} grid={currentGrid} onPlayAgain={playAgain} onHome={goHome} />
      )}
    </div>
  );
}
