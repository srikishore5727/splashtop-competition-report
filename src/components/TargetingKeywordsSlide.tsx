import React, { useState } from "react";
import { TrendingUp, Target, ArrowUp, ArrowDown, Minus } from "lucide-react";
import {
  BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ScatterChart, Scatter, ZAxis,
} from "recharts";
import { InsightCard } from "./InsightCard";

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────
interface KW {
  kw: string;
  msv: number;
  kd: number;
  dec: number | null;
  jan: number;
  feb: number;
}

const DATA: KW[] = [
  { kw: "remote desktop",           msv: 74000, kd: 100, dec: 12,   jan: 15, feb: 18 },
  { kw: "remote access",            msv: 8100,  kd: 100, dec: 3,    jan: 10, feb: 4  },
  { kw: "remote support",           msv: 4400,  kd: 100, dec: 10,   jan: 7,  feb: 8  },
  { kw: "remote desktop sw",        msv: 3600,  kd: 98,  dec: 11,   jan: 8,  feb: 5  },
  { kw: "remote access sw",         msv: 3600,  kd: 98,  dec: 10,   jan: 10, feb: 7  },
  { kw: "patch management",         msv: 2900,  kd: 37,  dec: 58,   jan: 55, feb: 58 },
  { kw: "remote support sw",        msv: 1900,  kd: 59,  dec: 9,    jan: 9,  feb: 4  },
  { kw: "teamviewer alternative",   msv: 1900,  kd: 45,  dec: 4,    jan: 4,  feb: 4  },
  { kw: "patch management sw",      msv: 1300,  kd: 25,  dec: 67,   jan: 62, feb: 57 },
  { kw: "teamviewer pricing",       msv: 1000,  kd: 39,  dec: 8,    jan: 8,  feb: 8  },
  { kw: "anydesk alternative",      msv: 590,   kd: 28,  dec: null, jan: 42, feb: 42 },
  { kw: "anydesk pricing",          msv: 590,   kd: 32,  dec: 5,    jan: 5,  feb: 7  },
  { kw: "logmein pricing",          msv: 320,   kd: 37,  dec: 7,    jan: 7,  feb: 7  },
  { kw: "logmein alternative",      msv: 210,   kd: 25,  dec: 2,    jan: 2,  feb: 2  },
  { kw: "autonomous endpoint mgmt", msv: 170,   kd: 18,  dec: 7,    jan: 8,  feb: 7  },
];

type Tab = "volume" | "scatter" | "rankings";

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function kdFill(kd: number) {
  if (kd <= 35) return { fill: "rgba(59,109,17,0.75)",  stroke: "rgba(59,109,17,1)"  };
  if (kd <= 60) return { fill: "rgba(24,95,165,0.75)",  stroke: "rgba(24,95,165,1)"  };
  return             { fill: "rgba(163,45,45,0.75)",    stroke: "rgba(163,45,45,1)"  };
}
function kdBadge(kd: number) {
  if (kd <= 35) return { bg: "#EAF3DE", color: "#27500A" };
  if (kd <= 60) return { bg: "#E6F1FB", color: "#0C447C" };
  return { bg: "#FCEBEB", color: "#791F1F" };
}
function fmtMsv(v: number) {
  if (v >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "K";
  return String(v);
}
function getTrend(dec: number | null, feb: number) {
  if (dec === null) return { type: "new" as const, pos: 0 };
  const d = dec - feb;
  if (d > 0) return { type: "improved" as const, pos: d };
  if (d < 0) return { type: "declined" as const, pos: Math.abs(d) };
  return { type: "stable" as const, pos: 0 };
}

const scatterGroups = [
  { fill: "rgba(59,109,17,0.6)",  stroke: "rgba(59,109,17,1)",  data: DATA.filter(d => d.kd <= 35)              .map(d => ({ x: d.kd, y: d.msv, msv: d.msv, kw: d.kw })) },
  { fill: "rgba(24,95,165,0.6)",  stroke: "rgba(24,95,165,1)",  data: DATA.filter(d => d.kd > 35 && d.kd <= 60).map(d => ({ x: d.kd, y: d.msv, msv: d.msv, kw: d.kw })) },
  { fill: "rgba(163,45,45,0.6)",  stroke: "rgba(163,45,45,1)",  data: DATA.filter(d => d.kd > 60)              .map(d => ({ x: d.kd, y: d.msv, msv: d.msv, kw: d.kw })) },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BubbleDot = (props: any) => {
  const { cx, cy, payload, fill, stroke } = props;
  const r = Math.max(4, Math.sqrt(payload.msv) / 14);
  return <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={0.5} />;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BarTip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload as KW;
  return (
    <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-lg text-xs">
      <p className="font-semibold text-gray-700 mb-1">{d.kw}</p>
      <p className="text-gray-500">{d.msv.toLocaleString()} searches / mo</p>
      <p className="text-gray-400">KD: {d.kd}</p>
    </div>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ScatterTip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-lg text-xs">
      <p className="font-semibold text-gray-700 mb-1">{d.kw}</p>
      <p className="text-gray-500">MSV: {fmtMsv(d.msv)}</p>
      <p className="text-gray-400">KD: {d.x}</p>
    </div>
  );
};

// ─────────────────────────────────────────────
// Sub-views
// ─────────────────────────────────────────────
const RankingsTable = () => (
  <div className="flex flex-col h-full overflow-hidden">
    <p className="text-xs text-gray-400 mb-3 italic flex-shrink-0">
      Lower rank = better position &nbsp;·&nbsp;
      <span className="text-emerald-600">↑ Improved</span> &nbsp;·&nbsp;
      <span className="text-red-500">↓ Dropped</span> &nbsp;·&nbsp;
      <span className="text-gray-400">– Stable</span>
    </p>
    <div className="flex-1 overflow-y-auto min-h-0">
      <table className="w-full text-xs border-collapse" style={{ tableLayout: "fixed" }}>
        <thead className="sticky top-0 bg-white z-10">
          <tr className="border-b border-gray-100">
            {[
              { label: "Keyword", w: "32%", align: "left"   },
              { label: "MSV",     w: "10%", align: "center" },
              { label: "KD",      w: "8%",  align: "center" },
              { label: "Dec",     w: "10%", align: "center" },
              { label: "Jan",     w: "10%", align: "center" },
              { label: "Feb",     w: "10%", align: "center" },
              { label: "Trend",   w: "20%", align: "center" },
            ].map(col => (
              <th
                key={col.label}
                className="py-2 px-2 font-semibold text-gray-500 uppercase tracking-wider"
                style={{ textAlign: col.align as "left" | "center", width: col.w }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DATA.map((row, idx) => {
            const trend = getTrend(row.dec, row.feb);
            const badge = kdBadge(row.kd);
            return (
              <tr
                key={row.kw}
                className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors"
                style={{ background: idx % 2 === 0 ? "transparent" : "rgba(128,128,128,0.03)" }}
              >
                <td className="py-1.5 px-2 font-medium text-gray-700">{row.kw}</td>
                <td className="py-1.5 px-2 text-center text-gray-500">{fmtMsv(row.msv)}</td>
                <td className="py-1.5 px-2 text-center">
                  <span className="inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold" style={{ background: badge.bg, color: badge.color }}>
                    {row.kd}
                  </span>
                </td>
                <td className="py-1.5 px-2 text-center text-gray-500">{row.dec !== null ? row.dec : <span className="text-gray-300">—</span>}</td>
                <td className="py-1.5 px-2 text-center text-gray-500">{row.jan}</td>
                <td className="py-1.5 px-2 text-center font-semibold text-gray-800">{row.feb}</td>
                <td className="py-1.5 px-2 text-center">
                  {trend.type === "improved" && (
                    <span className="inline-flex items-center justify-center gap-0.5 text-emerald-600 font-semibold">
                      <ArrowUp size={10} />{trend.pos}
                    </span>
                  )}
                  {trend.type === "declined" && (
                    <span className="inline-flex items-center justify-center gap-0.5 text-red-500 font-semibold">
                      <ArrowDown size={10} />{trend.pos}
                    </span>
                  )}
                  {trend.type === "stable" && <Minus size={10} className="text-gray-400 mx-auto" />}
                  {trend.type === "new" && (
                    <span className="inline-block px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-600 font-bold">NEW</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
export const TargetingKeywordsSlide: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col gap-4">

      {/* ── Chart area (full width) ───────────── */}
      <div className="relative">

        {/* Chart card */}
        <div className="h-[400px] w-full bg-white rounded-xl border border-gray-100 p-4 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] flex flex-col">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Ranking Trend: Dec → Jan → Feb</h3>
          <div className="flex-1 min-h-0">
            <RankingsTable />
          </div>
        </div>

        {/* Source + KD legend footer */}
        <div className="mt-3 flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-4 ml-auto">
            {[
              { dot: "rgba(59,109,17,0.8)",  label: "KD ≤ 35 — Easy win"    },
              { dot: "rgba(24,95,165,0.8)",  label: "KD 36–60 — Moderate"   },
              { dot: "rgba(163,45,45,0.8)",  label: "KD > 60 — Competitive" },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.dot }} />
                <span className="text-[10px] text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Key Insights (below chart) ───────── */}
      <div className="flex flex-col gap-3">
        <h3 className="text-[11px] font-bold tracking-widest text-gray-400 uppercase">
          Key Insights
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <InsightCard
            type="success"
            icon={TrendingUp}
            title="Rankings Improved Dec → Feb"
            description="6 keywords improved their ranking position from Dec → Feb, including remote support software (+5 positions) and patch management software (+10 positions)."
          />
          <InsightCard
            type="success"
            icon={Target}
            title="Easy Win Opportunities"
            description="5 keywords have KD ≤ 35 (anydesk alt., logmein alt., patch mgmt sw., anydesk pricing, auto endpoint mgmt), offering low-competition traffic gains with ~3K combined monthly searches."
          />
          <InsightCard
            type="warning"
            icon={TrendingUp}
            title="High-Competition Keywords"
            description="9 of 15 tracked keywords have KD > 60, including remote desktop (KD 100, 74K MSV). These require sustained content authority to improve rankings."
          />
        </div>
      </div>

    </div>
  );
};