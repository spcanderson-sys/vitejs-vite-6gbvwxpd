import { useState } from "react";

const INITIAL_DATA = {
  work: {
    label: "Work 💼",
    emoji: "💼",
    score: 14,
    color: "#f59e0b",
    glow: "#f59e0b44",
    doing: ["Updated CV finally", "Started that side project"],
    dragging: ["Doomscrolling instead of deep work", "Saying yes to everything"],
  },
  family: {
    label: "Family 👨‍👩‍👧",
    emoji: "👨‍👩‍👧",
    score: 18,
    color: "#10b981",
    glow: "#10b98144",
    doing: ["Weekly Sunday calls", "Actually replying to texts"],
    dragging: ["Cancelling plans last minute", "Being 'too busy'"],
  },
  friends: {
    label: "Friends 🍺",
    emoji: "🍺",
    score: 11,
    color: "#6366f1",
    glow: "#6366f144",
    doing: ["Organised one actual hangout"],
    dragging: ["Saying 'let's catch up soon' and never doing it", "Flaking on plans"],
  },
  relationships: {
    label: "Relationships ❤️",
    emoji: "❤️",
    score: 8,
    color: "#ec4899",
    glow: "#ec489944",
    doing: ["Deleted the apps (twice)"],
    dragging: ["Terrible communication", "Emotional availability: 2/10"],
  },
};

const JUNE_CHALLENGE = {
  days: 10,
  rules: ["📵 No phone (screen time < 30 min/day)", "🚫 No alcohol", "🙅 No girls"],
  consequence: "🦘 Flies to Australia and drives kids around in the middle of winter. It will be absolutely, categorically, soul-destroyingly miserable.",
  completed: [false, false, false, false, false, false, false, false, false, false],
  planItems: ["Morning run every day", "Cold showers", "Read instead of scroll"],
  sarahApproved: null, // null = pending, true = approved, false = rejected
  sarahNote: "",
};

function Cactusometer({ score }) {
  const pct = Math.round((score / 100) * 100);
  // Cactus goes from totally droopy to proud and tall
  const armAngle = Math.max(0, Math.min(60, pct * 0.6)); // arms lift as score rises
  const bodyHeight = 40 + pct * 0.5; // grows taller
  const color = pct < 30 ? "#86efac" : pct < 60 ? "#4ade80" : pct < 85 ? "#22c55e" : "#16a34a";
  const faceExpression = pct < 20 ? "😵" : pct < 40 ? "😟" : pct < 60 ? "😐" : pct < 80 ? "😊" : "🤩";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "monospace", letterSpacing: 1 }}>
        LIFE SCORE
      </div>
      <div style={{ fontSize: 28, fontWeight: 900, color: pct < 40 ? "#f87171" : pct < 70 ? "#fbbf24" : "#4ade80" }}>
        {pct}%
      </div>

      {/* Cactus SVG */}
      <svg width="80" height="120" viewBox="0 0 80 120" style={{ overflow: "visible" }}>
        {/* Pot */}
        <path d="M25 110 L20 98 L60 98 L55 110 Z" fill="#a16207" />
        <rect x="18" y="94" width="44" height="6" rx="2" fill="#ca8a04" />
        {/* Soil */}
        <ellipse cx="40" cy="95" rx="18" ry="4" fill="#78350f" opacity="0.6" />

        {/* Main body - gets taller */}
        <rect
          x="33"
          y={110 - bodyHeight}
          width="14"
          height={bodyHeight - 2}
          rx="7"
          fill={color}
        />

        {/* Left arm - droops or rises */}
        <path
          d={`M33 ${110 - bodyHeight * 0.55} C${20 - armAngle * 0.2} ${110 - bodyHeight * 0.55 + (30 - armAngle * 0.4)} ${15 - armAngle * 0.1} ${110 - bodyHeight * 0.7 - armAngle * 0.3} ${20} ${110 - bodyHeight * 0.8 - armAngle * 0.4}`}
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        {/* Right arm */}
        <path
          d={`M47 ${110 - bodyHeight * 0.5} C${60 + armAngle * 0.2} ${110 - bodyHeight * 0.5 + (30 - armAngle * 0.4)} ${65 + armAngle * 0.1} ${110 - bodyHeight * 0.65 - armAngle * 0.3} ${60} ${110 - bodyHeight * 0.75 - armAngle * 0.4}`}
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />

        {/* Spines on body */}
        {[0.3, 0.5, 0.7].map((t, i) => (
          <g key={i}>
            <line x1="33" y1={110 - bodyHeight * t} x2="26" y2={110 - bodyHeight * t - 3} stroke="#bbf7d0" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="47" y1={110 - bodyHeight * t} x2="54" y2={110 - bodyHeight * t - 3} stroke="#bbf7d0" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ))}

        {/* Top flower / sad dot */}
        {pct >= 80 ? (
          <text x="40" y={110 - bodyHeight - 6} textAnchor="middle" fontSize="14">🌸</text>
        ) : (
          <circle cx="40" cy={110 - bodyHeight - 4} r="4" fill={pct < 30 ? "#fca5a5" : color} opacity="0.7" />
        )}
      </svg>

      <div style={{ fontSize: 20 }}>{faceExpression}</div>
      <div style={{
        fontSize: 10,
        color: "#64748b",
        textAlign: "center",
        maxWidth: 80,
        lineHeight: 1.4,
        fontStyle: "italic"
      }}>
        {pct < 20 ? "fully drooping" : pct < 40 ? "a bit sad" : pct < 60 ? "hanging in there" : pct < 80 ? "looking decent" : "THRIVING"}
      </div>
    </div>
  );
}

function QuadrantCard({ id, data, onUpdate }) {
  const [newImproving, setNewImproving] = useState("");
  const [newDragging, setNewDragging] = useState("");

  const addItem = (type) => {
    const val = type === "doing" ? newImproving.trim() : newDragging.trim();
    if (!val) return;
    const updated = { ...data, [type]: [...data[type], val] };
    onUpdate(id, updated);
    type === "doing" ? setNewImproving("") : setNewDragging("");
  };

  const removeItem = (type, idx) => {
    const updated = { ...data, [type]: data[type].filter((_, i) => i !== idx) };
    onUpdate(id, updated);
  };

  const setScore = (val) => {
    onUpdate(id, { ...data, score: Math.max(0, Math.min(25, val)) });
  };

  const scorePct = (data.score / 25) * 100;
  const scoreColor = scorePct < 33 ? "#f87171" : scorePct < 66 ? "#fbbf24" : "#4ade80";

  return (
    <div style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      border: `1px solid ${data.color}44`,
      borderRadius: 16,
      padding: 20,
      display: "flex",
      flexDirection: "column",
      gap: 14,
      boxShadow: `0 0 30px ${data.glow}`,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: -20, right: -20,
        width: 100, height: 100,
        borderRadius: "50%",
        background: data.glow,
        filter: "blur(30px)",
        pointerEvents: "none"
      }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Syne', sans-serif" }}>
          {data.label}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => setScore(data.score - 1)} style={{ background: "#1e293b", border: `1px solid ${data.color}66`, color: data.color, borderRadius: 6, width: 24, height: 24, cursor: "pointer", fontSize: 14, lineHeight: 1 }}>−</button>
          <span style={{ color: scoreColor, fontWeight: 900, fontSize: 20, minWidth: 32, textAlign: "center", fontFamily: "monospace" }}>{data.score}</span>
          <span style={{ color: "#475569", fontSize: 12 }}>/25</span>
          <button onClick={() => setScore(data.score + 1)} style={{ background: "#1e293b", border: `1px solid ${data.color}66`, color: data.color, borderRadius: 6, width: 24, height: 24, cursor: "pointer", fontSize: 14, lineHeight: 1 }}>+</button>
        </div>
      </div>

      {/* Score bar */}
      <div style={{ height: 6, background: "#1e293b", borderRadius: 3, overflow: "hidden", border: "1px solid #334155" }}>
        <div style={{ height: "100%", width: `${scorePct}%`, background: `linear-gradient(to right, ${data.color}88, ${data.color})`, borderRadius: 3, transition: "width 0.4s ease" }} />
      </div>

      {/* Improving */}
      <div>
        <div style={{ fontSize: 11, color: "#4ade80", fontWeight: 700, letterSpacing: 1, marginBottom: 6, textTransform: "uppercase" }}>✅ Doing well</div>
        {data.doing.map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "4px 8px", background: "#0f172a", borderRadius: 6, marginBottom: 3, fontSize: 12, color: "#94a3b8" }}>
            <span>{item}</span>
            <button onClick={() => removeItem("doing", i)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 12, padding: 0, marginLeft: 6, flexShrink: 0 }}>✕</button>
          </div>
        ))}
        <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
          <input
            value={newImproving}
            onChange={e => setNewImproving(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addItem("doing")}
            placeholder="Add something good..."
            style={{ flex: 1, background: "#0f172a", border: "1px solid #334155", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "#e2e8f0", outline: "none" }}
          />
          <button onClick={() => addItem("doing")} style={{ background: data.color, border: "none", borderRadius: 6, color: "#0f172a", fontWeight: 700, cursor: "pointer", padding: "4px 8px", fontSize: 11 }}>+</button>
        </div>
      </div>

      {/* Dragging down */}
      <div>
        <div style={{ fontSize: 11, color: "#f87171", fontWeight: 700, letterSpacing: 1, marginBottom: 6, textTransform: "uppercase" }}>💀 Dragging it down</div>
        {data.dragging.map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "4px 8px", background: "#0f172a", borderRadius: 6, marginBottom: 3, fontSize: 12, color: "#94a3b8" }}>
            <span>{item}</span>
            <button onClick={() => removeItem("dragging", i)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 12, padding: 0, marginLeft: 6, flexShrink: 0 }}>✕</button>
          </div>
        ))}
        <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
          <input
            value={newDragging}
            onChange={e => setNewDragging(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addItem("dragging")}
            placeholder="Be honest with yourself..."
            style={{ flex: 1, background: "#0f172a", border: "1px solid #334155", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "#e2e8f0", outline: "none" }}
          />
          <button onClick={() => addItem("dragging")} style={{ background: "#f87171", border: "none", borderRadius: 6, color: "#0f172a", fontWeight: 700, cursor: "pointer", padding: "4px 8px", fontSize: 11 }}>+</button>
        </div>
      </div>
    </div>
  );
}

function JuneChallenge({ challenge, onToggleDay, onUpdateChallenge }) {
  const [newPlanItem, setNewPlanItem] = useState("");
  const [sarahInput, setSarahInput] = useState("");
  const [showSarahPanel, setShowSarahPanel] = useState(false);

  const completed = challenge.completed.filter(Boolean).length;
  const pct = (completed / challenge.days) * 100;

  const addPlanItem = () => {
    const val = newPlanItem.trim();
    if (!val) return;
    onUpdateChallenge({ ...challenge, planItems: [...challenge.planItems, val] });
    setNewPlanItem("");
  };

  const removePlanItem = (idx) => {
    onUpdateChallenge({ ...challenge, planItems: challenge.planItems.filter((_, i) => i !== idx) });
  };

  const sarahDecide = (approved) => {
    onUpdateChallenge({ ...challenge, sarahApproved: approved, sarahNote: sarahInput });
    setShowSarahPanel(false);
    setSarahInput("");
  };

  const sarahStatus = challenge.sarahApproved === null
    ? { label: "⏳ Awaiting Sarah's verdict", color: "#f59e0b", bg: "#451a03" }
    : challenge.sarahApproved
    ? { label: "✅ Sarah approves. No excuses now.", color: "#4ade80", bg: "#052e16" }
    : { label: "❌ Sarah is not convinced. Back to the drawing board.", color: "#f87171", bg: "#450a0a" };

  return (
    <div style={{
      background: "linear-gradient(135deg, #0f172a, #1e293b)",
      border: "1px solid #ef444444",
      borderRadius: 16,
      padding: 24,
      boxShadow: "0 0 40px #ef444422",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", fontFamily: "'Syne', sans-serif" }}>
            ⚔️ June Challenge — The Promise
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
            Lewis said he would. Lewis will. Probably.
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: pct === 100 ? "#4ade80" : "#f59e0b" }}>
            {completed}/{challenge.days} days
          </div>
          <div style={{ fontSize: 11, color: "#64748b" }}>{pct === 100 ? "🏆 LEGEND" : "in progress"}</div>
        </div>
      </div>

      {/* Two columns on wider screens */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginBottom: 16 }}>

        {/* Left: Rules + Days + Progress */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Rules */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {challenge.rules.map((rule, i) => (
              <div key={i} style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "6px 12px", fontSize: 12, color: "#94a3b8" }}>
                {rule}
              </div>
            ))}
          </div>

          {/* Day trackers */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {challenge.completed.map((done, i) => (
              <button key={i} onClick={() => onToggleDay(i)} style={{
                width: 38, height: 38, borderRadius: 8,
                border: done ? "2px solid #4ade80" : "2px solid #334155",
                background: done ? "#14532d" : "#0f172a",
                color: done ? "#4ade80" : "#475569",
                fontWeight: 700, fontSize: 13, cursor: "pointer",
                transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {done ? "✓" : i + 1}
              </button>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ height: 8, background: "#1e293b", borderRadius: 4, overflow: "hidden", border: "1px solid #334155" }}>
            <div style={{
              height: "100%", width: `${pct}%`,
              background: pct === 100 ? "linear-gradient(to right, #4ade80, #22c55e)" : "linear-gradient(to right, #f59e0b, #ef4444)",
              borderRadius: 4, transition: "width 0.4s ease"
            }} />
          </div>

          {/* Consequence */}
          <div style={{ background: "#450a0a", border: "1px solid #ef444444", borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 11, color: "#f87171", fontWeight: 700, letterSpacing: 1, marginBottom: 4, textTransform: "uppercase" }}>☠️ Consequences of failure</div>
            <div style={{ fontSize: 12, color: "#fca5a5", lineHeight: 1.6 }}>{challenge.consequence}</div>
          </div>
        </div>

        {/* Right: What Lewis is doing + Sarah approval */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

          {/* Plan editor */}
          <div style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 11, color: "#a78bfa", fontWeight: 700, letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>
              📋 Lewis's June Plan
            </div>
            {challenge.planItems.map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "5px 8px", background: "#1e293b", borderRadius: 6, marginBottom: 4, fontSize: 12, color: "#94a3b8" }}>
                <span>• {item}</span>
                <button onClick={() => removePlanItem(i)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 12, padding: 0, marginLeft: 8, flexShrink: 0 }}>✕</button>
              </div>
            ))}
            <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
              <input
                value={newPlanItem}
                onChange={e => setNewPlanItem(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addPlanItem()}
                placeholder="Add what you're committing to..."
                style={{ flex: 1, background: "#1e293b", border: "1px solid #334155", borderRadius: 6, padding: "5px 8px", fontSize: 11, color: "#e2e8f0", outline: "none" }}
              />
              <button onClick={addPlanItem} style={{ background: "#a78bfa", border: "none", borderRadius: 6, color: "#0f172a", fontWeight: 700, cursor: "pointer", padding: "5px 10px", fontSize: 11 }}>+</button>
            </div>
          </div>

          {/* Sarah approval section */}
          <div style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 11, color: "#f9a8d4", fontWeight: 700, letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>
              👸 Sarah's Approval
            </div>

            {/* Status badge */}
            <div style={{ background: sarahStatus.bg, border: `1px solid ${sarahStatus.color}44`, borderRadius: 8, padding: "8px 12px", fontSize: 12, color: sarahStatus.color, fontWeight: 600, marginBottom: 10 }}>
              {sarahStatus.label}
            </div>

            {challenge.sarahNote ? (
              <div style={{ background: "#1e293b", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#94a3b8", fontStyle: "italic", marginBottom: 10 }}>
                💬 "{challenge.sarahNote}"
              </div>
            ) : null}

            {!showSarahPanel ? (
              <button onClick={() => setShowSarahPanel(true)} style={{
                width: "100%", background: "#1e293b", border: "1px solid #f9a8d444",
                color: "#f9a8d4", borderRadius: 8, padding: "8px 12px",
                fontSize: 12, cursor: "pointer", fontWeight: 600
              }}>
                {challenge.sarahApproved === null ? "🔐 Sarah — enter your verdict" : "✏️ Update Sarah's verdict"}
              </button>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: 11, color: "#64748b" }}>Leave a note (optional):</div>
                <input
                  value={sarahInput}
                  onChange={e => setSarahInput(e.target.value)}
                  placeholder="e.g. I'll believe it when I see it..."
                  style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 6, padding: "6px 10px", fontSize: 12, color: "#e2e8f0", outline: "none" }}
                />
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => sarahDecide(true)} style={{ flex: 1, background: "#14532d", border: "1px solid #4ade8044", color: "#4ade80", borderRadius: 8, padding: "8px", fontSize: 12, cursor: "pointer", fontWeight: 700 }}>
                    ✅ Approved
                  </button>
                  <button onClick={() => sarahDecide(false)} style={{ flex: 1, background: "#450a0a", border: "1px solid #f8717144", color: "#f87171", borderRadius: 8, padding: "8px", fontSize: 12, cursor: "pointer", fontWeight: 700 }}>
                    ❌ Not buying it
                  </button>
                </div>
                <button onClick={() => setShowSarahPanel(false)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 11 }}>cancel</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {pct === 100 && (
        <div style={{
          background: "#052e16", border: "1px solid #4ade8044",
          borderRadius: 10, padding: 14, textAlign: "center",
          fontSize: 14, color: "#4ade80", fontWeight: 700,
        }}>
          🏆 YOU ACTUALLY DID IT. Australia driving duty AVOIDED. Lewis is a changed man. Maybe.
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [quadrants, setQuadrants] = useState(INITIAL_DATA);
  const [june, setJune] = useState(JUNE_CHALLENGE);

  const totalScore = Object.values(quadrants).reduce((sum, q) => sum + q.score, 0);
  const maxScore = 100;

  const updateQuadrant = (id, updated) => {
    setQuadrants(prev => ({ ...prev, [id]: updated }));
  };

  const toggleDay = (idx) => {
    setJune(prev => {
      const completed = [...prev.completed];
      completed[idx] = !completed[idx];
      return { ...prev, completed };
    });
  };

  const updateChallenge = (updated) => {
    setJune(updated);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#020617",
      fontFamily: "'Inter', system-ui, sans-serif",
      color: "#f1f5f9",
      padding: "24px 16px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;900&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
            a sincere attempt at
          </div>
          <h1 style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 900,
            fontFamily: "'Syne', sans-serif",
            background: "linear-gradient(135deg, #f59e0b, #ec4899, #6366f1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
            lineHeight: 1.1,
          }}>
            Lewis's Life Improvement Project
          </h1>
          <div style={{ fontSize: 13, color: "#64748b", marginTop: 8 }}>
            "Getting it together, one quadrant at a time." 🌵
          </div>
        </div>

        {/* Main layout */}
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>

          {/* Quadrants grid */}
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {Object.entries(quadrants).map(([id, data]) => (
              <QuadrantCard key={id} id={id} data={data} onUpdate={updateQuadrant} />
            ))}
          </div>

          {/* Cactometer sidebar */}
          <div style={{
            width: 120,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            position: "sticky",
            top: 24,
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            border: "1px solid #334155",
            borderRadius: 16,
            padding: 16,
          }}>
            <div style={{ fontSize: 10, color: "#64748b", textAlign: "center", letterSpacing: 1, textTransform: "uppercase" }}>
              The Cactometer™
            </div>
            <Cactusometer score={totalScore} />
            <div style={{ fontSize: 9, color: "#475569", textAlign: "center", lineHeight: 1.4, fontStyle: "italic" }}>
              Max 100pts<br />(25 per area)
            </div>
          </div>
        </div>

        {/* June Challenge */}
        <div style={{ marginTop: 20 }}>
          <JuneChallenge challenge={june} onToggleDay={toggleDay} onUpdateChallenge={updateChallenge} />
        </div>

        <div style={{ textAlign: "center", fontSize: 11, color: "#334155", marginTop: 24, fontStyle: "italic" }}>
          Built with love, shame, and mild optimism. 🌵
        </div>
      </div>
    </div>
  );
}