const RANKS = ["1ST", "2ND", "3RD", "4TH", "5TH", "6TH", "7TH", "8TH"];

// Headline numbers laid out like an arcade score table: name, dotted leader, score.
// rows:   [{ value, label, note? }]
// ranked: adds the RANK column and header row of a high-score table
// colors: one color per row, cycled. Without it every row uses the page accent.
export default function ScoreTally({ rows, ranked = false, colors }) {
  return (
    <dl className="tally">
      {ranked && (
        <div className="tally-head px" aria-hidden="true">
          <span className="tally-rank">RANK</span>
          <span style={{ flex: 1 }}>NAME</span>
          <span>SCORE</span>
        </div>
      )}
      {rows.map((r, i) => (
        <div
          key={r.label}
          className="tally-row"
          style={colors ? { "--row": colors[i % colors.length] } : undefined}
        >
          <dt className="tally-name">
            {ranked && <span className="tally-rank px" aria-hidden="true">{RANKS[i]}</span>}
            <span>
              <b>{r.label}</b>
              {r.note && <span className="tally-note"> {r.note}</span>}
            </span>
            <span className="tally-dots" aria-hidden="true" />
          </dt>
          <dd className="tally-score">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
