import { useState, useRef, useEffect } from "react";

const useFont = () => {
  useEffect(() => {
    if (!document.getElementById("ravity-fonts")) {
      const l = document.createElement("link");
      l.id = "ravity-fonts";
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;500;700;800&family=IBM+Plex+Mono:wght@400;500&family=Barlow:wght@400;500&display=swap";
      document.head.appendChild(l);
    }
  }, []);
};

// ── MOCK TMS DATA ─────────────────────────────────────────────────────────────
const ago = (n) => {
  const d = new Date("2026-05-04");
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
};

const TRUCKS = [
  { id:"WK-001", make:"Kenworth T680",         year:2022, driver:"Harpreet Singh",     province:"ON", lastRun:ago(1),  status:"active",      revenueMonth:48200, fuelCost:9800,  trips:14, km:18400, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-002", make:"Peterbilt 579",          year:2021, driver:"Gurpreet Dhaliwal",  province:"BC", lastRun:ago(0),  status:"in_transit",  revenueMonth:52100, fuelCost:10200, trips:16, km:21000, uninvoicedPODs:1, maintenanceDue:false },
  { id:"WK-003", make:"Freightliner Cascadia",  year:2023, driver:"Jaswinder Gill",     province:"AB", lastRun:ago(0),  status:"in_transit",  revenueMonth:61400, fuelCost:11800, trips:19, km:24600, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-004", make:"Kenworth W900",          year:2019, driver:"Baldev Sandhu",      province:"MB", lastRun:ago(9),  status:"idle",        revenueMonth:12000, fuelCost:2100,  trips:4,  km:5200,  uninvoicedPODs:0, maintenanceDue:true  },
  { id:"WK-005", make:"Peterbilt 389",          year:2020, driver:"Amarjit Brar",       province:"ON", lastRun:ago(3),  status:"active",      revenueMonth:44700, fuelCost:9100,  trips:13, km:17200, uninvoicedPODs:2, maintenanceDue:false },
  { id:"WK-006", make:"Volvo VNL 860",          year:2023, driver:"Sukhvir Randhawa",   province:"BC", lastRun:ago(1),  status:"active",      revenueMonth:58300, fuelCost:11200, trips:18, km:23100, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-007", make:"Kenworth T680",          year:2021, driver:"Parminder Hothi",    province:"AB", lastRun:ago(2),  status:"active",      revenueMonth:49600, fuelCost:9900,  trips:15, km:19800, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-008", make:"Mack Anthem",            year:2020, driver:"Ranjit Cheema",      province:"SK", lastRun:ago(11), status:"idle",        revenueMonth:8400,  fuelCost:1600,  trips:3,  km:4100,  uninvoicedPODs:0, maintenanceDue:true  },
  { id:"WK-009", make:"Freightliner Cascadia",  year:2022, driver:"Davinder Sidhu",     province:"ON", lastRun:ago(0),  status:"in_transit",  revenueMonth:55700, fuelCost:10900, trips:17, km:22400, uninvoicedPODs:1, maintenanceDue:false },
  { id:"WK-010", make:"Peterbilt 579",          year:2023, driver:"Kulwant Bajwa",      province:"QC", lastRun:ago(4),  status:"active",      revenueMonth:41200, fuelCost:8300,  trips:12, km:16100, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-011", make:"Kenworth T680",          year:2022, driver:"Mandeep Grewal",     province:"BC", lastRun:ago(1),  status:"active",      revenueMonth:53400, fuelCost:10600, trips:16, km:21300, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-012", make:"Volvo VNL 760",          year:2021, driver:"Sukhpal Atwal",      province:"AB", lastRun:ago(7),  status:"idle",        revenueMonth:18200, fuelCost:3400,  trips:6,  km:7800,  uninvoicedPODs:1, maintenanceDue:false },
  { id:"WK-013", make:"Freightliner Cascadia",  year:2023, driver:"Bikramjit Heer",     province:"MB", lastRun:ago(2),  status:"active",      revenueMonth:47800, fuelCost:9500,  trips:14, km:18700, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-014", make:"Peterbilt 389",          year:2020, driver:"Jaspal Dhindsa",     province:"ON", lastRun:ago(0),  status:"in_transit",  revenueMonth:63200, fuelCost:12100, trips:20, km:25800, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-015", make:"Kenworth W900",          year:2018, driver:"Unassigned",         province:"BC", lastRun:ago(14), status:"maintenance", revenueMonth:0,     fuelCost:0,     trips:0,  km:0,     uninvoicedPODs:0, maintenanceDue:true  },
  { id:"WK-016", make:"Mack Anthem",            year:2022, driver:"Narinder Kooner",    province:"SK", lastRun:ago(1),  status:"active",      revenueMonth:39800, fuelCost:8000,  trips:12, km:15900, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-017", make:"Volvo VNL 860",          year:2023, driver:"Lakhvir Sekhon",     province:"AB", lastRun:ago(0),  status:"in_transit",  revenueMonth:59100, fuelCost:11500, trips:18, km:23600, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-018", make:"Freightliner Cascadia",  year:2021, driver:"Baljinder Toor",     province:"QC", lastRun:ago(3),  status:"active",      revenueMonth:43600, fuelCost:8800,  trips:13, km:17400, uninvoicedPODs:2, maintenanceDue:false },
  { id:"WK-019", make:"Kenworth T680",          year:2022, driver:"Pritam Ghuman",      province:"ON", lastRun:ago(1),  status:"active",      revenueMonth:51300, fuelCost:10100, trips:15, km:20200, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-020", make:"Peterbilt 579",          year:2023, driver:"Amandeep Kang",      province:"BC", lastRun:ago(0),  status:"in_transit",  revenueMonth:64800, fuelCost:12400, trips:21, km:26700, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-021", make:"Kenworth T680",          year:2021, driver:"Gurbakhsh Mann",     province:"MB", lastRun:ago(10), status:"idle",        revenueMonth:9600,  fuelCost:1800,  trips:3,  km:3900,  uninvoicedPODs:0, maintenanceDue:true  },
  { id:"WK-022", make:"Freightliner Cascadia",  year:2022, driver:"Surinder Kular",     province:"AB", lastRun:ago(2),  status:"active",      revenueMonth:46900, fuelCost:9300,  trips:14, km:18100, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-023", make:"Mack Anthem",            year:2021, driver:"Jagjit Boparai",     province:"ON", lastRun:ago(5),  status:"active",      revenueMonth:37400, fuelCost:7600,  trips:11, km:14800, uninvoicedPODs:1, maintenanceDue:false },
  { id:"WK-024", make:"Volvo VNL 760",          year:2023, driver:"Tejinder Dhami",     province:"BC", lastRun:ago(1),  status:"active",      revenueMonth:56800, fuelCost:11100, trips:17, km:22100, uninvoicedPODs:0, maintenanceDue:false },
  { id:"WK-025", make:"Peterbilt 389",          year:2019, driver:"Kashmir Dhaliwal",   province:"SK", lastRun:ago(8),  status:"idle",        revenueMonth:15600, fuelCost:2900,  trips:5,  km:6400,  uninvoicedPODs:0, maintenanceDue:false },
];

const totalRevenue  = TRUCKS.reduce((s, t) => s + t.revenueMonth, 0);
const totalFuel     = TRUCKS.reduce((s, t) => s + t.fuelCost, 0);
const inTransit     = TRUCKS.filter(t => t.status === "in_transit").length;
const idleOver7     = TRUCKS.filter(t => (new Date("2026-05-04") - new Date(t.lastRun)) / 86400000 >= 7);
const totalPODs     = TRUCKS.reduce((s, t) => s + t.uninvoicedPODs, 0);
const maintDue      = TRUCKS.filter(t => t.maintenanceDue);

const SYSTEM_PROMPT = `You are Ravity Fleet AI — an intelligent fleet operations assistant built by Ravity, embedded inside Wheel King Transhaul's TMS. You have live visibility across their entire 25-truck Canadian fleet as of May 4, 2026.

The CEO (Vicky) and ops managers use you to get instant answers without needing analysts or reports.

FLEET DATA (JSON):
${JSON.stringify(TRUCKS, null, 2)}

SUMMARY STATS:
- Total fleet: 25 trucks
- Monthly revenue (May): $${totalRevenue.toLocaleString()}
- Monthly fuel cost: $${totalFuel.toLocaleString()}
- Net margin this month: $${(totalRevenue - totalFuel).toLocaleString()}
- Currently in transit: ${inTransit} trucks
- Trucks idle 7+ days: ${idleOver7.map(t => t.id).join(", ")}
- Uninvoiced PODs: ${totalPODs} (across WK-002, WK-005, WK-009, WK-012, WK-018, WK-023)
- Maintenance due: ${maintDue.map(t => t.id).join(", ")}

RESPONSE RULES:
- Be direct and confident — C-suite level, no fluff
- Always include truck IDs when listing vehicles
- Calculate net margin (revenue minus fuelCost) when profitability is asked
- Format ranked lists cleanly (1. WK-020 — $64,800 revenue — Amandeep Kang...)
- Flag related issues proactively if relevant
- Never say "I don't have access to that data" — you have full TMS access
- Keep responses under 250 words unless a detailed list is required`;

const SUGGESTIONS = [
  "Which trucks haven't run in 7 days?",
  "Which 10 trucks are making the most money?",
  "Show me all uninvoiced PODs",
  "What's our total revenue this month?",
  "Which trucks need maintenance now?",
  "Who are our top 5 drivers by net margin?",
  "Compare BC vs ON fleet performance",
  "Which truck has the best fuel efficiency?",
];

const KPI_CARDS = [
  { label: "REVENUE / MAY", value: `$${Math.round(totalRevenue/1000)}K`, sub: `fuel: $${Math.round(totalFuel/1000)}K`, color: "#22C55E" },
  { label: "IN TRANSIT",    value: inTransit,                            sub: "trucks active now",         color: "#F97316" },
  { label: "IDLE 7+ DAYS",  value: idleOver7.length,                     sub: "revenue at risk",           color: "#EF4444" },
  { label: "OPEN PODs",     value: totalPODs,                            sub: "uninvoiced",                color: "#FBBF24" },
];

// ── STYLES ────────────────────────────────────────────────────────────────────
const CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  .rfa-wrap{display:flex;flex-direction:column;height:100vh;background:#070C14;font-family:'Barlow',sans-serif;color:#CBD5E1;overflow:hidden}
  .rfa-topbar{display:flex;align-items:center;justify-content:space-between;padding:0 20px;height:52px;background:#0A1020;border-bottom:1px solid #162033;flex-shrink:0}
  .rfa-logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:19px;letter-spacing:.06em;color:#F97316}
  .rfa-logo em{color:#4A6080;font-style:normal;font-weight:300}
  .rfa-client{font-family:'IBM Plex Mono',monospace;font-size:10px;color:#6B8FAF;letter-spacing:.12em}
  .rfa-live{display:flex;align-items:center;gap:6px;font-family:'IBM Plex Mono',monospace;font-size:10px;color:#22C55E}
  .rfa-dot{width:6px;height:6px;border-radius:50%;background:#22C55E;animation:livepulse 2s infinite}
  @keyframes livepulse{0%,100%{opacity:1}50%{opacity:.35}}
  .rfa-body{display:flex;flex:1;overflow:hidden}
  .rfa-left{width:240px;flex-shrink:0;border-right:1px solid #162033;padding:16px 14px;display:flex;flex-direction:column;gap:18px;overflow-y:auto;background:#070C14}
  .rfa-left::-webkit-scrollbar{width:3px}
  .rfa-left::-webkit-scrollbar-thumb{background:#162033}
  .rfa-sec-label{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:#7A9EBF;letter-spacing:.16em;text-transform:uppercase;margin-bottom:8px}
  .rfa-kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
  .rfa-kpi{background:#0D1623;border:1px solid #162033;border-radius:5px;padding:10px 9px;position:relative;overflow:hidden}
  .rfa-kpi-val{font-family:'Barlow Condensed',sans-serif;font-size:26px;font-weight:700;line-height:1}
  .rfa-kpi-lbl{font-family:'IBM Plex Mono',monospace;font-size:7.5px;color:#7A9EBF;letter-spacing:.1em;text-transform:uppercase;margin-top:1px}
  .rfa-kpi-sub{font-size:10px;color:#8AAEC8;margin-top:2px}
  .rfa-kpi-bar{position:absolute;top:0;left:0;right:0;height:2px}
  .rfa-sugg{display:flex;flex-direction:column;gap:5px}
  .rfa-sugg-btn{background:#0D1623;border:1px solid #1E2E42;border-radius:4px;padding:7px 9px;color:#A8C4D8;font-family:'Barlow',sans-serif;font-size:11.5px;cursor:pointer;text-align:left;transition:all .13s;line-height:1.35}
  .rfa-sugg-btn:hover{background:#101D2E;border-color:#F97316;color:#F97316}
  .rfa-chat{flex:1;display:flex;flex-direction:column;overflow:hidden}
  .rfa-msgs{flex:1;overflow-y:auto;padding:20px 24px;display:flex;flex-direction:column;gap:16px}
  .rfa-msgs::-webkit-scrollbar{width:3px}
  .rfa-msgs::-webkit-scrollbar-thumb{background:#162033}
  .rfa-msg{display:flex;flex-direction:column;max-width:720px}
  .rfa-msg.user{align-self:flex-end;align-items:flex-end}
  .rfa-msg.assistant{align-self:flex-start;align-items:flex-start}
  .rfa-msg-who{font-family:'IBM Plex Mono',monospace;font-size:8.5px;letter-spacing:.12em;color:#6B8FAF;margin-bottom:4px;text-transform:uppercase}
  .rfa-bubble{padding:11px 15px;border-radius:7px;font-size:13.5px;line-height:1.65;white-space:pre-wrap}
  .rfa-msg.user .rfa-bubble{background:rgba(249,115,22,.1);border:1px solid rgba(249,115,22,.22);color:#FED7AA;border-radius:7px 7px 2px 7px}
  .rfa-msg.assistant .rfa-bubble{background:#0D1623;border:1px solid #162033;color:#CBD5E1;border-radius:7px 7px 7px 2px}
  .rfa-typing{display:flex;gap:4px;padding:13px 15px;background:#0D1623;border:1px solid #162033;border-radius:7px 7px 7px 2px;width:fit-content}
  .rfa-typing span{width:5px;height:5px;background:#F97316;border-radius:50%;animation:typebounce 1.1s infinite}
  .rfa-typing span:nth-child(2){animation-delay:.18s}
  .rfa-typing span:nth-child(3){animation-delay:.36s}
  @keyframes typebounce{0%,60%,100%{transform:translateY(0);opacity:.35}30%{transform:translateY(-5px);opacity:1}}
  .rfa-input-area{padding:12px 24px 16px;border-top:1px solid #162033;background:#070C14}
  .rfa-input-row{display:flex;gap:8px;background:#0D1623;border:1px solid #162033;border-radius:7px;padding:9px 13px;transition:border-color .15s}
  .rfa-input-row:focus-within{border-color:rgba(249,115,22,.5)}
  .rfa-input-row input{flex:1;background:transparent;border:none;outline:none;color:#E2E8F0;font-family:'Barlow',sans-serif;font-size:13.5px}
  .rfa-input-row input::placeholder{color:#4A6A84}
  .rfa-send{background:#F97316;border:none;border-radius:5px;width:30px;height:30px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .13s;flex-shrink:0}
  .rfa-send:hover{background:#E86C10}
  .rfa-send:disabled{background:#162033;cursor:not-allowed}
  .rfa-hint{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:#3A5A74;text-align:center;margin-top:7px;letter-spacing:.07em}
`;

export default function RavityFleetAI() {
  useFont();

  const [messages, setMessages] = useState([{
    role: "assistant",
    content: "Good morning. I'm Ravity Fleet AI, live on Wheel King's TMS.\n\nI have visibility across all 25 trucks — revenue, fuel, driver activity, route status, and open PODs. What do you want to know?"
  }]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef             = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg    = { role: "user", content: text };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    setLoading(true);

    try {
      const apiMsgs = newHistory
        .slice(newHistory[0].role === "assistant" ? 1 : 0)
        .map(m => ({ role: m.role, content: m.content }));

      const res  = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: apiMsgs,
        }),
      });
      const data  = await res.json();
      const reply = data.content?.[0]?.text ?? "Couldn't process that. Please try again.";
      setMessages([...newHistory, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newHistory, { role: "assistant", content: "Connection error. Please retry." }]);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="rfa-wrap">

        {/* TOP BAR */}
        <div className="rfa-topbar">
          <div className="rfa-logo">RAVITY <em>FLEET AI</em></div>
          <div className="rfa-client">WHEEL KING TRANSHAUL — TMS LIVE</div>
          <div className="rfa-live"><div className="rfa-dot" /> CONNECTED · 25 VEHICLES</div>
        </div>

        <div className="rfa-body">

          {/* LEFT PANEL */}
          <div className="rfa-left">
            <div>
              <div className="rfa-sec-label">Fleet Overview</div>
              <div className="rfa-kpi-grid">
                {KPI_CARDS.map((k, i) => (
                  <div className="rfa-kpi" key={i}>
                    <div className="rfa-kpi-bar" style={{ background: k.color }} />
                    <div className="rfa-kpi-val" style={{ color: k.color }}>{k.value}</div>
                    <div className="rfa-kpi-lbl">{k.label}</div>
                    <div className="rfa-kpi-sub">{k.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="rfa-sec-label">Try asking</div>
              <div className="rfa-sugg">
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} className="rfa-sugg-btn" onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            </div>
          </div>

          {/* CHAT */}
          <div className="rfa-chat">
            <div className="rfa-msgs">
              {messages.map((m, i) => (
                <div key={i} className={`rfa-msg ${m.role}`}>
                  <div className="rfa-msg-who">{m.role === "user" ? "YOU" : "RAVITY AI"}</div>
                  <div className="rfa-bubble">{m.content}</div>
                </div>
              ))}
              {loading && (
                <div className="rfa-msg assistant">
                  <div className="rfa-msg-who">RAVITY AI</div>
                  <div className="rfa-typing"><span /><span /><span /></div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="rfa-input-area">
              <div className="rfa-input-row">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && send(input)}
                  placeholder="Ask anything about your fleet..."
                  disabled={loading}
                />
                <button className="rfa-send" onClick={() => send(input)} disabled={loading}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
                    <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                  </svg>
                </button>
              </div>
              <div className="rfa-hint">POWERED BY RAVITY FLEET AI · TMS DATA AS OF MAY 4 2026</div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
