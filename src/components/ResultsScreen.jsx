export default function ResultsScreen({ results, grid, onPlayAgain, onHome }) {
  const onPlay = onPlayAgain;
  const allCells = results.cells.flat();
  const correct = allCells.filter(c => c?.correct);
  const totalScore = correct.reduce((sum, c) => sum + (c.rarityScore || 0), 0);
  const accuracy = Math.round((correct.length / 9) * 100);
  const avgRarity = correct.length > 0 ? Math.round(totalScore / correct.length) : 0;

  const rarityBuckets = {
    legendary: correct.filter(c => c.rarityScore >= 80),
    rare:      correct.filter(c => c.rarityScore >= 60 && c.rarityScore < 80),
    solid:     correct.filter(c => c.rarityScore >= 35 && c.rarityScore < 60),
    common:    correct.filter(c => c.rarityScore < 35),
  };

  const verdicts = [
    { min: 400, text: "You remember the margins.", cls: "verdict-legendary" },
    { min: 250, text: "Solid depth of knowledge.", cls: "verdict-rare" },
    { min: 100, text: "You knew the obvious ones.", cls: "verdict-solid" },
    { min: 0,   text: "Flip through some box scores.", cls: "verdict-common" },
  ];
  const verdict = verdicts.find(v => totalScore >= v.min);

  return (
    <div className="results-screen">
      <div className="results-header">
        <div className="results-header-stripe" />
        <div className="results-title-block">
          <div className="results-eyebrow">NBA GRIDLOCK · RESULTS</div>
          <div className="results-grid-name">{grid.title}</div>
        </div>
        <div className="results-header-stripe" />
      </div>

      <div className="score-hero">
        <div className="score-hero-number">{totalScore}</div>
        <div className="score-hero-label">POINTS</div>
        <div className={`score-verdict ${verdict.cls}`}>{verdict.text}</div>
      </div>

      <div className="stats-trio">
        <div className="stat-card">
          <div className="stat-card-val">{correct.length}<span className="stat-card-denom">/9</span></div>
          <div className="stat-card-label">CORRECT</div>
        </div>
        <div className="stat-card stat-card-mid">
          <div className="stat-card-val">{accuracy}<span className="stat-card-denom">%</span></div>
          <div className="stat-card-label">ACCURACY</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-val">{avgRarity}</div>
          <div className="stat-card-label">AVG RARITY</div>
        </div>
      </div>

      <div className="breakdown-section">
        <div className="section-heading">RARITY BREAKDOWN</div>
        {Object.entries(rarityBuckets).map(([tier, items]) => items.length > 0 && (
          <div key={tier} className={`rarity-block rarity-block-${tier}`}>
            <div className="rarity-block-header">
              <span className={`rarity-pill rarity-pill-${tier}`}>{tier.toUpperCase()}</span>
              <span className="rarity-block-count">{items.length} pick{items.length !== 1 ? 's' : ''}</span>
            </div>
            {items.map((c, i) => (
              <div key={i} className="rarity-row">
                <span className="rarity-row-context">{c.row} × {c.col}</span>
                <span className="rarity-row-name">{c.name}</span>
                <span className="rarity-row-pts">+{c.rarityScore}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="recap-section">
        <div className="section-heading">YOUR GRID</div>
        <div className="recap-grid">
          <div className="recap-corner" />
          {grid.columns.map((col, i) => (
            <div key={i} className="recap-col-hdr">{col}</div>
          ))}
          {grid.rows.map((row, ri) => (
            <>
              <div key={`rh-${ri}`} className="recap-row-hdr">{row}</div>
              {grid.columns.map((_, ci) => {
                const cell = results.cells[ri]?.[ci];
                const cls = cell?.correct ? "recap-cell-correct" : cell?.skipped ? "recap-cell-skip" : "recap-cell-empty";
                return <div key={`${ri}-${ci}`} className={`recap-cell ${cls}`}>{cell?.name || "—"}</div>;
              })}
            </>
          ))}
        </div>
      </div>

      <div className="results-actions">
        <button className="results-play-btn" onClick={onPlay}>PLAY AGAIN</button>
        <button className="results-home-btn" onClick={onHome}>CHOOSE GRID</button>
      </div>
    </div>
  );
}
