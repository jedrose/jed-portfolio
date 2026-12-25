// Single source of truth for fonts and colors.
// The same values are mirrored as CSS variables in styles.css.

// Pixel font: headings, labels and buttons only, never below 10px on a page.
export const PF   = "'Press Start 2P', monospace";
// Body copy.
export const SANS = "'Space Grotesk', 'Helvetica Neue', sans-serif";
// Small metadata: years, tags, captions.
export const MONO = "'Space Mono', ui-monospace, 'Courier New', monospace";

export const C = {
  bgDeep: "#080c10",   // behind the arcade room
  bg:     "#0d1117",   // page background
  card:   "#161b22",
  border: "#21262d",
  line:   "#2d343d",   // pixel frames and dotted rules
  text:   "#e6edf3",
  muted:  "#8b949e",
  dim:    "#6e7681",
  amber:  "#fbbf24",
};

// Row colors for the high-score table, in the order arcade tables usually run
export const SCORE_COLORS = ["#fbbf24", "#fb923c", "#34d399", "#60a5fa", "#a78bfa"];
