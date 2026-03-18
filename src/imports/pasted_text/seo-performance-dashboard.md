Design a professional SEO keyword performance dashboard slide for a client presentation. 

FRAME: 1440x900px, white background (#FFFFFF), 32px padding all sides, Inter font family.

LAYOUT (top to bottom, Auto Layout vertical, 16px gap):

--- HEADER SECTION ---
Small label: "SPLASHTOP · SEO PERFORMANCE" — 11px, uppercase, letter-spacing 0.08em, color #888780
Title: "Keyword targeting dashboard" — 22px, weight 500, color #2C2C2A
Subtitle: "Dec – Feb rankings · 15 tracked keywords" — 13px, color #5F5E5A

--- METRIC CARDS ROW ---
4 equal cards in a horizontal Auto Layout row, gap 10px, each card:
- Background: #F1EFE8, border-radius 8px, padding 12px 14px
- Label text: 11px, weight 500, color #888780
- Value text: 22px, weight 500, color #2C2C2A
- Sub-label: 11px, color #888780

Card 1: Label="TOTAL MSV", Value="~107K", Sub="monthly searches"
Card 2: Label="AVG KD", Value="56 / 100", Sub="keyword difficulty"
Card 3: Label="IMPROVED RANK", Value="6 keywords", Value color=#3B6D11
Card 4: Label="EASY WINS", Value="5 keywords", Value color=#185FA5

--- MIDDLE ROW (two columns, gap 16px) ---

LEFT COLUMN (flex 1.5) — Horizontal Bar Chart Card:
- White background, 0.5px border #D3D1C7, border-radius 12px, padding 16px
- Card title: "Monthly search volume by keyword" — 13px, weight 500
- Card subtitle: "Bars show opportunity size" — 11px, color #888780
- Horizontal bar chart, 15 bars sorted by MSV descending
- Bar colors by keyword difficulty:
  Green (#639922) if KD ≤ 35
  Blue (#378ADD) if KD 36–60
  Red (#E24B4A) if KD > 60
- Bar data (label : MSV value):
  remote desktop : 74000
  remote access : 8100
  remote support : 4400
  remote desktop software : 3600
  remote access software : 3600
  patch management : 2900
  remote support software : 1900
  teamviewer alternative : 1900
  patch management software : 1300
  teamviewer pricing : 1000
  anydesk alternative : 590
  anydesk pricing : 590
  logmein pricing : 320
  logmein alternative : 210
  autonomous endpoint management : 170
- X-axis labels: 0, 20K, 40K, 60K, 80K — 10px, color #888780
- Bar radius: 3px, border 0.5px same color darker

RIGHT COLUMN (flex 1) — Bubble Chart Card:
- White background, 0.5px border #D3D1C7, border-radius 12px, padding 16px
- Card title: "MSV vs keyword difficulty" — 13px, weight 500
- Card subtitle: "Top-left quadrant = easy wins" — 11px, color #888780
- Bubble/scatter chart:
  X-axis: Keyword Difficulty (0–100), label "Keyword difficulty" 10px
  Y-axis: Monthly Search Volume (0–80K), label "Monthly searches" 10px
  Each keyword is a circle: X=KD, Y=MSV, size proportional to MSV
  Circle fill color: same green/blue/red rule as bar chart
  Grid lines: rgba(128,128,128,0.1)
- Bottom labels row: "← Low difficulty" left, "High difficulty →" right — 10px, color #888780

--- BOTTOM — Ranking Trend Table Card ---
- White background, 0.5px border #D3D1C7, border-radius 12px, padding 16px
- Card title: "Ranking trend: Dec → Jan → Feb" — 13px, weight 500
- Card subtitle: "Lower rank = better position · ↑ Improved (green) · ↓ Dropped (red) · – Stable (gray)" — 11px, color #888780
- Full-width table, alternating row fills (odd rows transparent, even rows rgba(128,128,128,0.04))
- Row height: 36px, font size: 12px
- Column headers (11px, weight 500, color #5F5E5A, bottom border 0.5px):
  Keyword (32% width) | MSV (10%) | KD (8%) | Dec (10%) | Jan (10%) | Feb (10%) | Trend (20%)

TABLE DATA (Keyword | MSV | KD | Dec | Jan | Feb | Trend):
remote desktop | 74K | 100 | 12 | 15 | 18 | ↓ 6 positions [red]
remote access | 8.1K | 100 | 3 | 10 | 4 | ↓ 1 position [red]
remote support | 4.4K | 100 | 10 | 7 | 8 | ↑ 2 positions [green]
remote desktop software | 3.6K | 98 | 11 | 8 | 5 | ↑ 6 positions [green]
remote access software | 3.6K | 98 | 10 | 10 | 7 | ↑ 3 positions [green]
patch management | 2.9K | 37 | 58 | 55 | 58 | – Stable [gray]
remote support software | 1.9K | 59 | 9 | 9 | 4 | ↑ 5 positions [green]
teamviewer alternative | 1.9K | 45 | 4 | 4 | 4 | – Stable [gray]
patch management software | 1.3K | 25 | 67 | 62 | 57 | ↑ 10 positions [green]
teamviewer pricing | 1K | 39 | 8 | 8 | 8 | – Stable [gray]
anydesk alternative | 590 | 28 | — | 42 | 42 | → New [blue]
anydesk pricing | 590 | 32 | 5 | 5 | 7 | ↓ 2 positions [red]
logmein pricing | 320 | 37 | 7 | 7 | 7 | – Stable [gray]
logmein alternative | 210 | 25 | 2 | 2 | 2 | – Stable [gray]
autonomous endpoint mgmt | 170 | 18 | 7 | 8 | 7 | – Stable [gray]

KD badge chips (inside KD column):
- KD ≤ 35: background #EAF3DE, text #27500A, 10px, weight 500, padding 2px 6px, radius 4px
- KD 36–60: background #E6F1FB, text #0C447C
- KD > 60: background #FCEBEB, text #791F1F

--- COLOR LEGEND (bottom of slide, small row) ---
Three inline chips:
🟢 "KD ≤ 35 — Easy win" | 🔵 "KD 36–60 — Moderate" | 🔴 "KD > 60 — Competitive"
Font: 11px, color #5F5E5A

OVERALL STYLE:
- Clean, flat, no drop shadows, no gradients
- Thin 0.5px borders throughout
- Generous whitespace
- All chart axes in 10px, #888780
- Consistent 8px or 12px border-radius on all containers