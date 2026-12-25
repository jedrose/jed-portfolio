import ArcadeCabinet from "./ArcadeCabinet";
import Sprite from "./Sprite";
import { CABINETS } from "../data/content";

// Natural size of an ArcadeCabinet, including its floor glow
const CAB_W = 200;
const CAB_H = 262;

// Phones in portrait can't fit (or steer around) the walkable room,
// so they get the same cabinets as a 2x2 grid of tap targets.
export default function MobileLobby({ width, height, onNavigate }) {
  const zoom = Math.max(0.6, Math.min(
    (width - 44) / 2 / CAB_W,       // two columns
    (height - 230) / 2 / CAB_H,     // two rows plus title and sprite
    1.2,
  ));

  return (
    <div className="m-lobby">
      <div>
        <h1 className="px m-lobby-title">JED ROSEMAN&apos;S VAULT</h1>
        <p className="px m-lobby-sub">TAP A SCREEN TO ENTER</p>
      </div>

      <div className="m-lobby-grid">
        {CABINETS.map(cab => (
          <button
            key={cab.id}
            className="m-cab"
            style={{ "--accent": cab.color }}
            onClick={() => onNavigate(cab.id)}
            aria-label={`Open ${cab.label.toLowerCase()}`}
          >
            <div style={{ zoom }}>
              <ArcadeCabinet cab={cab} />
            </div>
          </button>
        ))}
      </div>

      <div style={{ position: "relative", width: 32, height: 46, flexShrink: 0 }} aria-hidden="true">
        <Sprite x={16} y={40} dir="down" moving={false} frame={0} />
      </div>
    </div>
  );
}
