"use client"
import { useState } from "react";

// Paper definitions
const PAPERS = {
  P1: { name: "Paper 1 – Accounts", short: "P1 · Accounts", color: "#E8A838", emoji: "📊" },
  P2: { name: "Paper 2 – Business Laws", short: "P2 · Laws", color: "#5B8CDB", emoji: "⚖️" },
  P3: { name: "Paper 3 – Maths / LR / Stats", short: "P3 · Maths/LR/Stats", color: "#3AADA8", emoji: "📐" },
  P4: { name: "Paper 4 – Economics & BCK", short: "P4 · Eco/BCK", color: "#7B5DB8", emoji: "💹" },
  TEST: { name: "Test / Revision", short: "Test/Revision", color: "#D4748C", emoji: "📝" },
};

// Helper: build a slot object
const s = (paper, topic) => ({ paper, topic });
const test = (topic) => ({ paper: "TEST", topic });

// Laws subjects: ICA, NI Act, CA (Companies Act), PA (Partnership Act), LLP, IRF, SOGA
// Maths/LR/Stats: LR, ICA (ICA here = Index/Chapters in Maths), Stats, Maths
// Note: ICA in laws = Indian Contract Act, ICA in P3 = chapters of Maths textbook
// From user: Ch numbers alone = P4 Eco, ICA/NI/CA/PA/LLP/IRF/SoGA = P2 Laws
// LR = P3, Stats/Dispersion/Correlation/Probability/Maths of Finance/Permutation/Combination/Ratio/Proportion/Equation = P3
// Accounts topics = P1

const allWeeks = [
  {
    weekOf: "May 4th", weeksLeft: 6,
    days: [
      { day: "Monday",    slots: [ s("P3","LR – Ch 12"), s("P1","Basic Accounts – Types of Accounts, Rules, Accounting Equation") ] },
      { day: "Tuesday",   slots: [ s("P3","LR – Ch 10"), s("P1","Basic Accounts – Journal Rules") ] },
      { day: "Wednesday", slots: [ s("P3","LR – Ch 11"), s("P1","Basic Accounts – Journal, Ledger, Ch 1 & 5") ] },
      { day: "Thursday",  slots: [ s("P3","LR – Ch 9"), s("P1","Basic Accounts – Cash Book, Ch 1 & 5") ] },
      { day: "Friday",    slots: [ s("P3","LR – Buffer"), s("P1","Basic Accounts – Subsidiary Books") ] },
      { day: "Saturday",  slots: [ s("P3","LR – Doubts"), s("P1","Basic Accounts – Bank Reconciliation Statement, Ch 2") ] },
      { day: "Sunday",    slots: [ test("Test – LR"), s("P1","Basic Accounts – Bank Reconciliation, Ch 2") ] },
    ]
  },
  {
    weekOf: "June 1st", weeksLeft: 5,
    days: [
      { day: "Monday",    slots: [ s("P1","BRS – Buffer"), s("P3","MOCT · JRF · Ch 3 (P4 Eco)") ] },
      { day: "Tuesday",   slots: [ test("Test – BRS"), s("P3","MOCT · JRF · Ch 3 (P4 Eco)") ] },
      { day: "Wednesday", slots: [ s("P1","Rectification of Errors"), s("P3","MOCT · JRF") ] },
      { day: "Thursday",  slots: [ s("P1","Rectification of Errors"), s("P3","Stats – Basics · Test JRF · Ch 4 (P4 Eco)") ] },
      { day: "Friday",    slots: [ s("P1","Depreciation"), s("P3","Test MOCT · Maths – ICA Ch 1 · Ch 4 (P4 Eco)") ] },
      { day: "Saturday",  slots: [ s("P1","Company A/cs – Issue of Shares at par & premium"), s("P3","Stats – Dispersion · Maths ICA Ch 1") ] },
      { day: "Sunday",    slots: [ s("P1","Company A/cs – Under/Over Subscription · Dispersion"), test("Test – ICA Ch 1 · Test Micro Ch 1–5 (P4 Eco)") ] },
    ]
  },
  {
    weekOf: "June 2nd", weeksLeft: 4,
    days: [
      { day: "Monday",    slots: [ test("Test – Company A/cs"), s("P3","Stats – Dispersion · Maths ICA Ch 2") ] },
      { day: "Tuesday",   slots: [ test("Test – Measure of Dispersion"), s("P3","Maths – ICA Ch 2") ] },
      { day: "Wednesday", slots: [ s("P1","Company A/cs – Calls in Arrears & Advance"), test("Test – ICA Ch 1 & 2") ] },
      { day: "Thursday",  slots: [ s("P1","Company A/cs – Shares issued for consideration other than cash"), s("P3","Test MOCT · MoDisp · Stats Theory · Maths ICA Ch 3 · Ch 6 (P4 Eco)") ] },
      { day: "Friday",    slots: [ s("P1","Company A/cs – Forfeiture of Shares"), s("P3","Maths ICA Ch 3 · Stats – Correlation · Ch 7 (P4 Eco)") ] },
      { day: "Saturday",  slots: [ test("Test – Company A/cs"), s("P3","Maths ICA Ch 4 · Stats – Correlation · Ch 6 & 7 Buffer (P4 Eco)") ] },
      { day: "Sunday",    slots: [ s("P3","Maths ICA Ch 5 · Stats – Index Numbers · Ch 8 (P4 Eco)"), s("P1","Partnership – Basics · Goodwill") ] },
    ]
  },
  {
    weekOf: "June 3rd", weeksLeft: 3,
    days: [
      { day: "Monday",    slots: [ s("P1","Partnership – Change in Profit Sharing Ratio · ICA Ch 6"), s("P3","Maths – Ratio & Proportion") ] },
      { day: "Tuesday",   slots: [ s("P1","Partnership – Revaluation A/c · ICA Ch 7"), s("P3","Maths – Equations") ] },
      { day: "Wednesday", slots: [ s("P1","Partnership – Revaluation A/c · ICA Ch 6 & 7"), s("P3","Maths – Maths of Finance · Ch 8 (P4 Eco)") ] },
      { day: "Thursday",  slots: [ s("P1","Partnership – Partner's Capital A/c"), s("P3","Test ICA Ch 6 & 7 · Maths of Finance") ] },
      { day: "Friday",    slots: [ s("P1","Partnership – Partner's Capital A/c · ICA Ch 8"), s("P3","Maths – Maths of Finance") ] },
      { day: "Saturday",  slots: [ test("Test – Partnership"), s("P3","Maths ICA Ch 9 · Permutation & Combination · Ch 9 (P4 Eco)") ] },
      { day: "Sunday",    slots: [ s("P1","Partnership – Balance Sheet"), test("Test – ICA · Permutation & Combination · Ch 9 (P4 Eco)") ] },
    ]
  },
  {
    weekOf: "June 4th", weeksLeft: 2,
    days: [
      { day: "Monday",    slots: [ s("P1","Partnership – Admission Questions · SoGA Ch 1 (P2)"), s("P3","Maths – Probability Ch 4 · Relations & Functions") ] },
      { day: "Tuesday",   slots: [ s("P1","Partnership – Retirement Questions"), s("P2","SoGA Ch 2 · SRF") ] },
      { day: "Wednesday", slots: [ s("P1","Partnership – Realisation A/c"), s("P2","SoGA Ch 3 · Probability (P3)") ] },
      { day: "Thursday",  slots: [ s("P1","Partnership – Realisation A/c · AP & GP"), s("P2","SoGA Ch 4") ], extra: test("Test – Stats (P3)") },
      { day: "Friday",    slots: [ test("Test – Goodwill · Admission · Retirement"), s("P2","Companies Act – Ch 10") ] },
      { day: "Saturday",  slots: [ s("P1","Partnership – Interest on Capital & Drawings · P&L App."), s("P2","Partnership Act") ] },
      { day: "Sunday",    slots: [ s("P1","Partnership – Guarantee · Adjustment Table · Partner's Capital A/c"), test("Test – Maths (P3) · Partnership Act (P2)") ] },
    ]
  },
  {
    weekOf: "June (3 wks left)", weeksLeft: 3,
    days: [
      { day: "Monday",    slots: [ s("P1","Partnership – Questions"), test("Test – Partnership · Companies Act (P2)") ] },
      { day: "Tuesday",   slots: [ s("P1","Partnership – Questions"), s("P2","LLP Act") ], extra: test("Test – Ch 6 to 10 (P4 Eco)") },
      { day: "Wednesday", slots: [ s("P1","Partnership – Dissolution Questions"), s("P2","LLP Act") ] },
      { day: "Thursday",  slots: [ s("P1","Partnership – Dissolution Questions"), test("Test – IRF · ICA · SoGA · Partnership Act · LLP · Companies Act (P2)") ] },
      { day: "Friday",    slots: [ test("Test – Partnership (P1)"), s("P2","Negotiable Instruments Act") ] },
      { day: "Saturday",  slots: [ s("P1","Issue of Shares – Revision"), s("P2","Negotiable Instruments Act") ] },
      { day: "Sunday",    slots: [ test("Test – Issue of Shares (P1)"), s("P1","Issue of Debentures") ] },
    ]
  },
  {
    weekOf: "July 2nd", weeksLeft: 0,
    days: [
      { day: "Monday",    slots: [ s("P1","Issue of Debentures") ] },
      { day: "Tuesday",   slots: [ test("Test – Partnership · Companies A/cs (P1)") ] },
      { day: "Wednesday", slots: [ s("P1","Financial Statements – Ratio Analysis + Balance Sheet") ] },
      { day: "Thursday",  slots: [ s("P1","Financial Statements – Common Size Statements") ] },
      { day: "Friday",    slots: [ s("P1","Financial Statements – Comparative Statements") ] },
      { day: "Saturday",  slots: [ s("P1","Revision") ] },
      { day: "Sunday",    slots: [ s("P1","Revision") ] },
    ]
  },
  {
    weekOf: "July 3rd", weeksLeft: 0,
    days: [
      { day: "Monday",    slots: [ s("P1","Inventories") ] },
      { day: "Tuesday",   slots: [ s("P1","Inventories"), test("Test – P2 (Business Laws)") ] },
      { day: "Wednesday", slots: [ s("P1","Bills of Exchange · Final A/cs") ] },
      { day: "Thursday",  slots: [ s("P1","Final Accounts") ] },
      { day: "Friday",    slots: [ s("P1","Manufacturing Accounts"), test("Test – P3 (Maths/LR/Stats)") ] },
      { day: "Saturday",  slots: [ s("P1","Incomplete Records") ] },
      { day: "Sunday",    slots: [ s("P1","NPD (Non-Profit Organisations)"), test("Test – P4 (Economics & BCK)") ] },
    ]
  },
];

const WEEK_ACCENTS = ["#E8A838","#5B8CDB","#3AADA8","#E06B6B","#7B5DB8","#58B86A","#D4748C","#E8A838"];
const DAY_COLORS = {
  Monday:"#E8A838", Tuesday:"#5B8CDB", Wednesday:"#3AADA8",
  Thursday:"#E06B6B", Friday:"#7B5DB8", Saturday:"#58B86A", Sunday:"#D4748C"
};

function SlotPill({ slot, index }) {
  const paper = PAPERS[slot.paper];
  const label = index === 0 ? "Study Slot 1" : "Study Slot 2";
  const isTest = slot.paper === "TEST";
  return (
    <div style={{
      background: `${paper.color}10`,
      border: `1px solid ${paper.color}35`,
      borderRadius: "8px",
      padding: "7px 10px",
    }}>
      <div style={{
        fontSize: "9px", fontWeight: "bold",
        letterSpacing: "1.2px", textTransform: "uppercase",
        color: paper.color, marginBottom: "3px",
        display: "flex", alignItems: "center", gap: "5px",
      }}>
        <span>{paper.emoji}</span>
        <span>{isTest ? "Test / Revision" : label}</span>
        <span style={{
          marginLeft: "auto",
          background: `${paper.color}20`,
          border: `1px solid ${paper.color}40`,
          borderRadius: "10px",
          padding: "1px 6px",
          fontSize: "8px",
          color: paper.color,
        }}>{paper.short}</span>
      </div>
      <div style={{
        fontSize: "12px",
        color: isTest ? "#E8B4C0" : "#E0D8C8",
        lineHeight: 1.5,
      }}>{slot.topic}</div>
    </div>
  );
}

function DayCard({ dayData, accent }) {
  const { day, slots, extra } = dayData;
  const allSlots = extra ? [...slots, extra] : slots;
  return (
    <div style={{
      background: "#161820",
      border: `1px solid ${accent}28`,
      borderRadius: "12px",
      overflow: "hidden",
    }}>
      {/* Day header */}
      <div style={{
        background: `${accent}15`,
        borderBottom: `1px solid ${accent}25`,
        padding: "7px 12px",
        display: "flex", alignItems: "center", gap: "7px",
      }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:accent, flexShrink:0 }}/>
        <span style={{
          fontSize:"13px", fontWeight:"bold", color:accent,
          fontFamily:"'Georgia',serif", fontStyle:"italic",
        }}>{day}</span>
        <span style={{
          marginLeft:"auto", fontSize:"9px",
          color:`${accent}80`, letterSpacing:"0.5px",
        }}>
          {allSlots.map(s => PAPERS[s.paper]?.emoji).join("  ")}
        </span>
      </div>
      {/* Slots */}
      <div style={{ padding:"9px", display:"flex", flexDirection:"column", gap:"7px" }}>
        {allSlots.map((slot, i) => (
          <SlotPill key={i} slot={slot} index={i} />
        ))}
      </div>
    </div>
  );
}

function WeekCard({ week, wIndex, isActive, onToggle }) {
  const accent = WEEK_ACCENTS[wIndex % WEEK_ACCENTS.length];

  // Count subjects covered this week
  const paperSet = new Set();
  week.days.forEach(d => {
    (d.extra ? [...d.slots, d.extra] : d.slots).forEach(s => {
      if (s.paper !== "TEST") paperSet.add(s.paper);
    });
  });

  return (
    <div style={{
      background:"#0D0F14",
      border:`1px solid ${isActive ? accent : "#22252F"}`,
      borderRadius:"16px",
      overflow:"hidden",
      marginBottom:"14px",
      transition:"border-color 0.2s",
    }}>
      {/* Header */}
      <div
        onClick={onToggle}
        style={{
          display:"flex", alignItems:"center", justifyContent:"space-between",
          padding:"14px 18px", cursor:"pointer",
          background: isActive ? `${accent}0D` : "transparent",
          transition:"background 0.2s",
          gap:"10px", flexWrap:"wrap",
        }}
      >
        {/* Left */}
        <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
          <div style={{
            width:"42px", height:"42px", borderRadius:"10px",
            background:`${accent}18`, border:`1px solid ${accent}45`,
            display:"flex", alignItems:"center", justifyContent:"center",
            flexShrink:0,
          }}>
            <span style={{
              fontSize:"15px", fontWeight:"bold",
              color:accent, fontFamily:"monospace",
            }}>W{wIndex+1}</span>
          </div>
          <div>
            <div style={{
              fontSize:"15px", color:"#F5EDD8",
              fontFamily:"'Georgia',serif", fontWeight:"bold", marginBottom:"3px",
            }}>Week of {week.weekOf}</div>
            <div style={{ display:"flex", gap:"6px", flexWrap:"wrap", alignItems:"center" }}>
              <span style={{
                fontSize:"10px", color:accent,
                background:`${accent}15`, border:`1px solid ${accent}30`,
                borderRadius:"20px", padding:"1px 8px",
              }}>
                {week.weeksLeft === 0 ? "🎯 Final Week" : `${week.weeksLeft} weeks left`}
              </span>
              {[...paperSet].map(p => (
                <span key={p} style={{
                  fontSize:"10px",
                  color:PAPERS[p].color,
                  background:`${PAPERS[p].color}12`,
                  border:`1px solid ${PAPERS[p].color}30`,
                  borderRadius:"20px", padding:"1px 8px",
                }}>{PAPERS[p].emoji} {p}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: day preview */}
        <div style={{ display:"flex", gap:"4px", flexWrap:"wrap", flex:1, justifyContent:"flex-end", maxWidth:"320px" }}>
          {week.days.slice(0,4).map(d => (
            <span key={d.day} style={{
              fontSize:"10px", color:"#6A6458",
              background:"#1A1C24", borderRadius:"4px",
              padding:"2px 7px",
              whiteSpace:"nowrap", overflow:"hidden",
              textOverflow:"ellipsis", maxWidth:"130px",
            }}>{d.day.slice(0,3)}: {d.slots[0]?.topic?.slice(0,22)}{d.slots[0]?.topic?.length > 22 ? "…" : ""}</span>
          ))}
        </div>

        <div style={{ color: isActive ? accent : "#444", fontSize:"18px", flexShrink:0 }}>
          {isActive ? "▲" : "▼"}
        </div>
      </div>

      {/* Expanded */}
      {isActive && (
        <div style={{ padding:"0 14px 14px" }}>
          {/* Paper legend for this week */}
          <div style={{
            display:"flex", gap:"6px", flexWrap:"wrap",
            padding:"8px 0 12px",
            borderBottom:"1px solid #1E2028",
            marginBottom:"12px",
          }}>
            {Object.entries(PAPERS).map(([k,v]) => (
              <span key={k} style={{
                fontSize:"10px", color:v.color,
                background:`${v.color}12`,
                border:`1px solid ${v.color}30`,
                borderRadius:"20px", padding:"2px 9px",
                opacity: (k==="TEST" || paperSet.has(k)) ? 1 : 0.25,
              }}>{v.emoji} {v.short}</span>
            ))}
          </div>

          {/* Mon–Sat: 3-col grid */}
          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fill, minmax(260px,1fr))",
            gap:"10px",
            marginBottom:"10px",
          }}>
            {week.days.filter(d=>d.day!=="Sunday").map(d => (
              <DayCard key={d.day} dayData={d} accent={DAY_COLORS[d.day]} />
            ))}
          </div>

          {/* Sunday: full width */}
          {week.days.find(d=>d.day==="Sunday") && (
            <DayCard
              dayData={week.days.find(d=>d.day==="Sunday")}
              accent={DAY_COLORS["Sunday"]}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeWeek, setActiveWeek] = useState(0);
  const toggle = i => setActiveWeek(p => p===i ? null : i);

  return (
    <div style={{
      minHeight:"100vh",
      background:"#0D0F14",
      fontFamily:"'Georgia','Times New Roman',serif",
      color:"#E8E0D0",
      paddingBottom:"60px",
    }}>
      {/* Header */}
      <div style={{
        background:"linear-gradient(135deg,#1A1C24 0%,#0D0F14 100%)",
        borderBottom:"1px solid #2A2D38",
        padding:"36px 24px 28px",
        textAlign:"center",
        position:"relative", overflow:"hidden",
      }}>
        <div style={{
          position:"absolute",inset:0,
          background:"radial-gradient(ellipse 60% 40% at 50% 0%,rgba(232,168,56,0.07) 0%,transparent 70%)",
        }}/>
        <div style={{ position:"relative" }}>
          <div style={{
            fontSize:"11px", letterSpacing:"4px",
            color:"#E8A838", marginBottom:"10px", textTransform:"uppercase",
          }}>CA Foundation · Subject-wise Weekly Plan</div>
          <h1 style={{
            fontSize:"clamp(26px,5vw,44px)",
            fontWeight:"normal", color:"#F5EDD8",
            margin:"0 0 6px", letterSpacing:"-0.5px", lineHeight:1.1,
          }}>Weekly Schedule</h1>
          <p style={{ color:"#6A6458", fontSize:"13px", margin:"0 0 20px" }}>
            {allWeeks.length} weeks · Day-wise · Study Slot 1 & 2 · Subject segregated
          </p>

          {/* Paper colour key */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", justifyContent:"center", marginBottom:"14px" }}>
            {Object.entries(PAPERS).map(([k,v])=>(
              <span key={k} style={{
                fontSize:"11px", color:v.color,
                background:`${v.color}15`,
                border:`1px solid ${v.color}40`,
                borderRadius:"20px", padding:"3px 11px",
              }}>{v.emoji} {v.name}</span>
            ))}
          </div>

          {/* Week jump */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", justifyContent:"center" }}>
            {allWeeks.map((w,i)=>(
              <button key={i} onClick={()=>toggle(i)} style={{
                background: activeWeek===i ? WEEK_ACCENTS[i%WEEK_ACCENTS.length] : "rgba(255,255,255,0.05)",
                color: activeWeek===i ? "#0D0F14" : WEEK_ACCENTS[i%WEEK_ACCENTS.length],
                border:`1px solid ${WEEK_ACCENTS[i%WEEK_ACCENTS.length]}50`,
                borderRadius:"20px", padding:"4px 12px",
                fontSize:"11px", cursor:"pointer", fontFamily:"inherit",
                transition:"all 0.15s",
              }}>W{i+1} · {w.weekOf}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display:"flex", overflowX:"auto",
        background:"#13151C", borderBottom:"1px solid #22252F",
      }}>
        {[["8","Weeks"],["56","Study Days"],["4","Papers"],["Mon–Sun","Coverage"],["No Limit","Days"]].map(([v,l])=>(
          <div key={l} style={{
            flex:"1 0 auto", padding:"10px 18px",
            textAlign:"center", borderRight:"1px solid #22252F",
          }}>
            <div style={{fontSize:"17px",fontWeight:"bold",color:"#E8A838"}}>{v}</div>
            <div style={{fontSize:"10px",color:"#555",letterSpacing:"0.5px",textTransform:"uppercase"}}>{l}</div>
          </div>
        ))}
      </div>

      {/* Weeks */}
      <div style={{ maxWidth:"960px", margin:"0 auto", padding:"22px 14px 0" }}>
        {allWeeks.map((week,i)=>(
          <WeekCard key={i} week={week} wIndex={i}
            isActive={activeWeek===i} onToggle={()=>toggle(i)} />
        ))}
      </div>

      <div style={{
        textAlign:"center", marginTop:"40px",
        fontSize:"11px", color:"#2A2D38", letterSpacing:"1px",
      }}>CA FOUNDATION · ALL PAPERS · ICAI SYLLABUS</div>
    </div>
  );
}