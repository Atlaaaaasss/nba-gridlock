import { useState } from "react";

export default function HomeScreen({ grids, onRandom, onPick }) {
  const [showAll, setShowAll] = useState(false);

  const teamFormats = grids.filter(g => g.subtitle === "Teams · Conditions");
  const teamTeamFormats = grids.filter(g => g.subtitle === "Played For Both Teams");

  return (
    <div className="home-screen">
      <div className="home-header">
        <div className="header-stripe" />
        <div className="logo-block">
          <div className="logo-top-text">OFFICIAL</div>
          <div className="logo-main">
            <span className="logo-nba">NBA</span>
            <span className="logo-gridlock">GRIDLOCK</span>
          </div>
          <div className="logo-bottom-bar">
            <span>CONNECT · SCORE · DOMINATE</span>
          </div>
        </div>
        <div className="header-stripe" />
      </div>

      <div className="tagline-block">
        <p>Anyone can name stars.<br /><strong>This rewards the margins.</strong></p>
      </div>

      {/* Big random play button */}
      <div className="random-play-block">
        <button className="random-play-btn" onClick={onRandom}>
          <span className="random-dice">⚄</span>
          <span className="random-label">RANDOM GRID</span>
          <span className="random-sub">{grids.length} grids · new every time</span>
        </button>
      </div>

      {/* Browse all grids toggle */}
      <div className="browse-section">
        <button className="browse-toggle" onClick={() => setShowAll(v => !v)}>
          {showAll ? "▲ HIDE GRID LIST" : "▼ BROWSE ALL GRIDS"}
        </button>

        {showAll && (
          <div className="grid-list">
            <div className="grid-list-section-label">TEAMS × CONDITIONS ({teamFormats.length})</div>
            {teamFormats.map((grid, i) => (
              <button key={grid.id} className={`grid-list-item card-color-${(i % 4) + 1}`} onClick={() => onPick(grid)}>
                <span className="gli-num">#{String(grid.id).padStart(2,'0')}</span>
                <span className="gli-title">{grid.title}</span>
                <div className="gli-tags">
                  {grid.rows.map((r, j) => <span key={j} className="gli-tag">{r}</span>)}
                  <span className="gli-sep">×</span>
                  {grid.columns.map((c, j) => <span key={j} className="gli-tag">{c}</span>)}
                </div>
                <span className="gli-play">→</span>
              </button>
            ))}

            <div className="grid-list-section-label" style={{marginTop: 20}}>PLAYED FOR BOTH ({teamTeamFormats.length})</div>
            {teamTeamFormats.map((grid, i) => (
              <button key={grid.id} className={`grid-list-item card-color-${(i % 4) + 1}`} onClick={() => onPick(grid)}>
                <span className="gli-num">#{String(grid.id).padStart(2,'0')}</span>
                <span className="gli-title">{grid.title}</span>
                <div className="gli-tags">
                  {grid.rows.map((r, j) => <span key={j} className="gli-tag">{r}</span>)}
                </div>
                <span className="gli-play">→</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="how-block">
        <div className="how-title">HOW TO PLAY</div>
        <div className="how-rules">
          <div className="how-rule"><span className="how-num">01</span>Fill each cell with a player matching BOTH the row and column</div>
          <div className="how-rule"><span className="how-num">02</span>Stars score low. Obscure correct answers score high.</div>
          <div className="how-rule"><span className="how-num">03</span>For "Played For Both" grids — name any player who appeared for both listed teams</div>
        </div>
      </div>
    </div>
  );
}
