import { useState, useRef, useEffect } from "react";
import { findAnswer } from "../data/grids.js";
import { PLAYERS } from "../data/players.js";

const TOTAL_CELLS = 9;

function normalize(s) {
  return s.trim().toLowerCase().replace(/[.\-''']/g, '').replace(/\s+/g, ' ');
}

function getSuggestions(input) {
  if (!input || input.length < 2) return [];
  const n = normalize(input);
  return PLAYERS.filter(p => normalize(p).includes(n)).slice(0, 8);
}

function getRarityLabel(score) {
  if (score >= 80) return { label: "LEGENDARY", cls: "rarity-legendary" };
  if (score >= 60) return { label: "RARE", cls: "rarity-rare" };
  if (score >= 35) return { label: "SOLID", cls: "rarity-solid" };
  return { label: "COMMON", cls: "rarity-common" };
}

export default function GameScreen({ grid, onFinish, onHome }) {
  const [cells, setCells] = useState(Array(3).fill(null).map(() => Array(3).fill(null)));
  const [activeCell, setActiveCell] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionIdx, setSuggestionIdx] = useState(-1);
  const [shake, setShake] = useState(null);
  const [flash, setFlash] = useState(null);
  const [wrongFlash, setWrongFlash] = useState(null);
  const inputRef = useRef(null);

  const correctCount = cells.flat().filter(c => c?.correct).length;
  const filledCount = cells.flat().filter(Boolean).length;

  useEffect(() => {
    if (activeCell && inputRef.current) inputRef.current.focus();
  }, [activeCell]);

  function selectCell(row, col) {
    if (cells[row][col]) return;
    setActiveCell([row, col]);
    setInputValue("");
    setSuggestions([]);
    setSuggestionIdx(-1);
  }

  function handleInput(val) {
    setInputValue(val);
    setSuggestions(getSuggestions(val));
    setSuggestionIdx(-1);
  }

  function submitAnswer(nameOverride) {
    if (!activeCell) return;
    const name = nameOverride ?? inputValue;
    if (!name.trim()) return;
    const [row, col] = activeCell;
    const cellData = grid.cells[`${row}-${col}`];
    const match = findAnswer(cellData, name);
    if (match) {
      const newCells = cells.map(r => [...r]);
      newCells[row][col] = { name: match.name, rarityScore: match.rarityScore, correct: true };
      setCells(newCells);
      setFlash(`${row}-${col}`);
      setTimeout(() => setFlash(null), 700);
      setActiveCell(null);
      setInputValue("");
      setSuggestions([]);
    } else {
      setShake(`${row}-${col}`);
      setWrongFlash(`${row}-${col}`);
      setTimeout(() => { setShake(null); setWrongFlash(null); }, 500);
    }
  }

  function skipCell() {
    if (!activeCell) return;
    const [row, col] = activeCell;
    const newCells = cells.map(r => [...r]);
    newCells[row][col] = { name: "—", rarityScore: 0, correct: false, skipped: true };
    setCells(newCells);
    setActiveCell(null);
    setInputValue("");
    setSuggestions([]);
  }

  function handleKeyDown(e) {
    if (suggestions.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSuggestionIdx(i => Math.min(i + 1, suggestions.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSuggestionIdx(i => Math.max(i - 1, -1));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (suggestionIdx >= 0) {
          const chosen = suggestions[suggestionIdx];
          setInputValue(chosen);
          setSuggestions([]);
          setSuggestionIdx(-1);
          submitAnswer(chosen);
        } else {
          submitAnswer();
        }
        return;
      }
    } else {
      if (e.key === "Enter") { e.preventDefault(); submitAnswer(); return; }
    }
    if (e.key === "Escape") { setActiveCell(null); setInputValue(""); setSuggestions([]); }
  }

  function pickSuggestion(name) {
    setInputValue(name);
    setSuggestions([]);
    setSuggestionIdx(-1);
    submitAnswer(name);
  }

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" onClick={onHome}>← GRIDS</button>
        <div className="game-title-block">
          <div className="game-title-badge">NBA GRIDLOCK</div>
          <div className="game-subtitle">{grid.title}</div>
        </div>
        <div className="score-badge">
          <div className="score-badge-num">{correctCount}<span className="score-badge-of">/9</span></div>
          <div className="score-badge-label">CORRECT</div>
        </div>
      </div>

      <div className="grid-container">
        <div className="grid-col-headers">
          <div className="grid-corner" />
          {grid.columns.map((col, i) => (
            <div key={i} className={`col-header col-header-${i}`}>{col}</div>
          ))}
        </div>
        {grid.rows.map((rowLabel, ri) => (
          <div key={ri} className="grid-row">
            <div className={`row-header row-header-${ri}`}>{rowLabel}</div>
            {grid.columns.map((_, ci) => {
              const cell = cells[ri][ci];
              const key = `${ri}-${ci}`;
              const isActive = activeCell?.[0] === ri && activeCell?.[1] === ci;
              const isShaking = shake === key;
              const isFlashing = flash === key;
              const isWrong = wrongFlash === key;
              const rarity = cell?.correct ? getRarityLabel(cell.rarityScore) : null;
              return (
                <div
                  key={ci}
                  className={[
                    "grid-cell",
                    cell ? (cell.correct ? "cell-correct" : "cell-skipped") : "cell-empty",
                    isActive ? "cell-active" : "",
                    isShaking ? "cell-shake" : "",
                    isFlashing ? "cell-flash" : "",
                    isWrong ? "cell-wrong" : "",
                  ].filter(Boolean).join(" ")}
                  onClick={() => !cell && selectCell(ri, ci)}
                >
                  {cell ? (
                    <div className="cell-answer">
                      <div className="cell-player-name">{cell.name}</div>
                      {cell.correct && rarity && (
                        <div className={`cell-rarity-badge ${rarity.cls}`}>{rarity.label}</div>
                      )}
                      {cell.correct && (
                        <div className="cell-score-display">+{cell.rarityScore}</div>
                      )}
                    </div>
                  ) : (
                    <div className="cell-empty-inner">
                      {isActive
                        ? <span className="cell-cursor-hint">▶</span>
                        : <span className="cell-plus-icon">+</span>
                      }
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {activeCell && (
        <div className="input-zone">
          <div className="input-context-bar">
            <span className="input-context-row">{grid.rows[activeCell[0]]}</span>
            <span className="input-context-x">✕</span>
            <span className="input-context-col">{grid.columns[activeCell[1]]}</span>
          </div>
          <div className="input-row">
            <div className="input-wrap">
              <input
                ref={inputRef}
                className="player-input"
                value={inputValue}
                onChange={e => handleInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Player name..."
                autoComplete="off"
                spellCheck="false"
              />
              {suggestions.length > 0 && (
                <div className="suggestions-dropdown">
                  {suggestions.map((s, i) => (
                    <div
                      key={s}
                      className={`suggestion-item ${i === suggestionIdx ? "suggestion-active" : ""}`}
                      onMouseDown={() => pickSuggestion(s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button className="submit-btn" onClick={() => submitAnswer()}>LOCK IN</button>
            <button className="skip-btn" onClick={skipCell}>SKIP</button>
          </div>
        </div>
      )}

      <div className="game-footer">
        <button
          className={`finish-btn ${filledCount === TOTAL_CELLS ? "finish-ready" : ""}`}
          onClick={() => onFinish({ cells: cells.map((row, ri) => row.map((cell, ci) => ({ row: grid.rows[ri], col: grid.columns[ci], ...cell }))), correctCount, filledCount })}
        >
          {filledCount === TOTAL_CELLS ? "SEE RESULTS →" : `SUBMIT EARLY (${filledCount}/9)`}
        </button>
      </div>
    </div>
  );
}
