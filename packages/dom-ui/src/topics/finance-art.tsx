import type { ReactNode } from "react";
import { regional } from "../../../calculators/src/numeric/region";

/*
 * Finance pack tiles (320x180) and operation icons (24x24). House style: accent
 * contours and one key mark, accent-soft main fills, surface paper, line for ground
 * and quiet detail, one mono figure at most.
 */

const accent = "var(--oc-accent)",
  soft = "var(--oc-accent-soft)",
  ink = "var(--oc-ink)",
  line = "var(--oc-line)",
  surface = "var(--oc-surface)";

const outline = {
  stroke: accent,
  strokeWidth: 2.5,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};
const detail = {
  stroke: accent,
  strokeWidth: 1.75,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  fill: "none",
};
const figure = {
  fontFamily: "var(--oc-font-mono)",
  fontWeight: 600,
  textAnchor: "middle" as const,
};
const ground = (
  <line
    x1="48"
    y1="148"
    x2="272"
    y2="148"
    stroke={line}
    strokeWidth="2"
    strokeLinecap="round"
  />
);

export const financeScenes: Record<string, ReactNode> = {
  // A shop receipt: items, the tax line and the total.
  "consumption-tax": (
    <>
      <path
        d="M104 32H216V148L202 138L188 148L174 138L160 148L146 138L132 148L118 138L104 148Z"
        fill={surface}
        {...outline}
      />
      <path d="M120 50H170M188 50H200M120 64H158M188 64H200" {...detail} />
      <rect
        x="116"
        y="76"
        width="88"
        height="28"
        rx="4"
        fill={soft}
        {...outline}
      />
      <text x="160" y="97" fontSize="20" fill={ink} {...figure}>
        10%
      </text>
      <rect x="116" y="114" width="88" height="12" rx="3" fill={accent} />
    </>
  ),

  // An umbrella over a medical cross and a coin: cover for health and pension.
  "social-insurance": (
    <>
      {ground}
      <path
        d="M88 98a72 62 0 0 1 144 0a24 10 0 0 0-48 0a24 10 0 0 0-48 0a24 10 0 0 0-48 0z"
        fill={soft}
        {...outline}
      />
      <path d="M160 36Q138 62 136 98M160 36Q182 62 184 98" {...detail} />
      <path d="M160 30v6M160 89v40a9 9 0 0 1-18 0" fill="none" {...outline} />
      <path
        d="M105 112h10v9h9v10h-9v9h-10v-9h-9v-10h9z"
        fill={accent}
        {...outline}
      />
      <circle cx="208" cy="126" r="16" fill={surface} {...outline} />
      <text x="208" y="132" fontSize="18" fill={accent} {...figure}>
        ¥
      </text>
    </>
  ),

  // Rising tax brackets: each step of income is taxed at a higher rate.
  "japan-income-tax": (
    <>
      {ground}
      <path
        d="M72 148V120H116V96H160V68H204V36H248V148Z"
        fill={soft}
        {...outline}
      />
      <path d="M204 36H248V148H204Z" fill={accent} {...outline} />
      <path d="M116 120V148M160 96V148" {...detail} />
      <text x="112" y="72" fontSize="22" fill={accent} {...figure}>
        %
      </text>
    </>
  ),

  // A town hall with a flag: the tax paid to where you live.
  "resident-tax": (
    <>
      {ground}
      <rect
        x="72"
        y="92"
        width="176"
        height="56"
        rx="4"
        fill={soft}
        {...outline}
      />
      <rect
        x="128"
        y="64"
        width="64"
        height="84"
        rx="4"
        fill={surface}
        {...outline}
      />
      <path d="M160 64V32" fill="none" {...outline} />
      <path d="M160 32H188V48H160Z" fill={accent} {...outline} />
      <circle cx="160" cy="84" r="9" {...detail} />
      <path d="M148 148V116H172V148" fill={soft} {...outline} />
      <path
        d="M86 108H98V124H86ZM106 108H118V124H106ZM202 108H214V124H202ZM222 108H234V124H222Z"
        {...detail}
        fill={surface}
      />
    </>
  ),

  // A pay slip with the part you keep torn off below the deductions.
  "take-home-pay": (
    <>
      <rect
        x="76"
        y="32"
        width="168"
        height="54"
        rx="4"
        fill={surface}
        {...outline}
      />
      <path
        d="M92 47H148M208 47H228M92 59H136M208 59H228M92 71H156M208 71H228"
        {...detail}
      />
      <rect
        x="76"
        y="98"
        width="168"
        height="50"
        rx="4"
        fill={soft}
        {...outline}
      />
      <circle cx="106" cy="123" r="16" fill={surface} {...outline} />
      <text x="106" y="129" fontSize="18" fill={accent} {...figure}>
        ¥
      </text>
      <rect x="138" y="114" width="90" height="18" rx="3" fill={accent} />
    </>
  ),

  // A house on a fixed rate: the roof and door carry the accent.
  mortgage: (
    <>
      {ground}
      <rect
        x="82"
        y="84"
        width="108"
        height="64"
        rx="4"
        fill={soft}
        {...outline}
      />
      <path d="M68 92L136 40L204 92" fill="none" {...outline} />
      <rect x="124" y="108" width="24" height="40" rx="3" fill={accent} />
      <rect
        x="94"
        y="100"
        width="20"
        height="18"
        rx="2.5"
        {...detail}
        fill={surface}
      />
      <rect
        x="158"
        y="100"
        width="20"
        height="18"
        rx="2.5"
        {...detail}
        fill={surface}
      />
      <rect
        x="214"
        y="58"
        width="62"
        height="34"
        rx="4"
        fill={surface}
        {...outline}
      />
      <text x="245" y="82" fontSize="18" fill={ink} {...figure}>
        6.5%
      </text>
    </>
  ),
  // A savings jar filling with coins, one more on the way in.
  savings: (
    <>
      {ground}
      <rect
        x="116"
        y="44"
        width="88"
        height="14"
        rx="4"
        fill={surface}
        {...outline}
      />
      <path
        d="M116 58h88a12 12 0 0 1 12 12v62a16 16 0 0 1-16 16h-80a16 16 0 0 1-16-16V70a12 12 0 0 1 12-12z"
        fill={surface}
        {...outline}
      />
      {[132, 118, 104].map((y, i) => (
        <rect
          key={y}
          x={128 + (i === 2 ? 8 : 0)}
          y={y}
          width={i === 2 ? 48 : 64}
          height="12"
          rx="6"
          fill={i === 0 ? accent : soft}
          {...outline}
        />
      ))}
      <path
        d="M150 51h20"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* A coin on its way to the slot; the path stops short of both shapes. */}
      <circle cx="244" cy="46" r="14" fill={soft} {...outline} />
      <path d="M244 39v14" {...detail} />
      <path d="M226 40c-14-10-36-12-50-2" strokeDasharray="4 4" {...detail} />
    </>
  ),
  // Money in, more money out: a short bar, a tall accent bar and the gain.
  roi: (
    <>
      {ground}
      <rect
        x="84"
        y="98"
        width="44"
        height="50"
        rx="4"
        fill={soft}
        {...outline}
      />
      <rect
        x="150"
        y="58"
        width="44"
        height="90"
        rx="4"
        fill={accent}
        {...outline}
      />
      <path
        d="M106 86C120 58 140 46 168 42"
        strokeDasharray="4 4"
        {...detail}
      />
      <path d="M160 36l9 6-7 8" {...detail} />
      <text x="244" y="84" fontSize="22" fill={accent} {...figure}>
        +24%
      </text>
    </>
  ),
  // A pay slip and a clock: salary and the hourly rate behind it.
  salary: (
    <>
      {ground}
      <rect
        x="64"
        y="66"
        width="152"
        height="74"
        rx="4"
        fill={soft}
        {...outline}
      />
      <rect
        x="76"
        y="78"
        width="128"
        height="50"
        rx="3"
        {...detail}
        fill={surface}
      />
      <circle cx="140" cy="103" r="15" {...detail} fill={soft} />
      <text x="140" y="110" fontSize="19" fill={accent} {...figure}>
        {regional("$", "¥")}
      </text>
      <circle cx="234" cy="64" r="28" fill={surface} {...outline} />
      <path d="M234 48v16l11 7" fill="none" {...outline} />
      <circle cx="234" cy="64" r="2.5" fill={accent} />
    </>
  ),
  // A price tag whose bar splits into cost and profit.
  "margin-markup": (
    <>
      <path
        d="M96 52h132a6 6 0 0 1 6 6v76a6 6 0 0 1-6 6H96L58 96z"
        fill={surface}
        {...outline}
      />
      <circle cx="84" cy="96" r="6" fill="none" {...outline} />
      <text x="166" y="92" fontSize="22" fill={ink} {...figure}>
        40%
      </text>
      <rect
        x="110"
        y="106"
        width="108"
        height="16"
        rx="4"
        fill={soft}
        {...outline}
      />
      <path d="M176 106h38a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-38z" fill={accent} />
      <rect
        x="110"
        y="106"
        width="108"
        height="16"
        rx="4"
        fill="none"
        {...outline}
      />
    </>
  ),
  // The same bag of shopping costs more: a ghost price behind the new one.
  // The same shopping bag, now with a higher price on its tag.
  inflation: (
    <>
      {ground}
      <path d="M116 70v-8a22 22 0 0 1 44 0v8" fill="none" {...outline} />
      <path d="M98 70h80l8 78H90z" fill={soft} {...outline} />
      <path d="M116 70v10M160 70v10" {...detail} />
      <path d="M160 56c14 4 24 10 34 14" {...detail} />
      <path
        d="M210 52h52a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4h-52l-14-18z"
        fill={surface}
        {...outline}
      />
      <circle cx="206" cy="70" r="3" fill={accent} />
      <text x="239" y="76" fontSize="18" fill={accent} {...figure}>
        {regional("$134", "¥980")}
      </text>
    </>
  ),
  // A nest egg: savings that grow into retirement.
  retirement: (
    <>
      {ground}
      <ellipse cx="160" cy="80" rx="40" ry="50" fill={soft} {...outline} />
      <path d="M143 54a20 26 0 0 1 14-14" {...detail} />
      <path
        d="M72 106c6 26 40 40 88 40s82-14 88-40"
        fill={surface}
        {...outline}
      />
      <path d="M72 106h176" {...outline} />
      <path
        d="M90 120h140M108 133h104"
        stroke={line}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  // A conference table seen from above, chairs around it, its price on top.
  "meeting-cost": (
    <>
      {[124, 160, 196].map((x) => (
        <g key={x}>
          <rect
            x={x - 13}
            y="44"
            width="26"
            height="16"
            rx="8"
            {...detail}
            fill={surface}
          />
          <rect
            x={x - 13}
            y="120"
            width="26"
            height="16"
            rx="8"
            {...detail}
            fill={surface}
          />
        </g>
      ))}
      <rect
        x="62"
        y="77"
        width="16"
        height="26"
        rx="8"
        {...detail}
        fill={surface}
      />
      <rect
        x="242"
        y="77"
        width="16"
        height="26"
        rx="8"
        {...detail}
        fill={surface}
      />
      <rect
        x="86"
        y="66"
        width="148"
        height="48"
        rx="24"
        fill={soft}
        {...outline}
      />
      <text x="160" y="97" fontSize="21" fill={accent} {...figure}>
        {regional("$237", "¥23,700")}
      </text>
    </>
  ),
};

/** Each operation answers a different question, so each has its own drawing. */
export const financeOperationPaths: Record<string, ReactNode> = {
  // Receipt with the tax added.
  "add-tax": (
    <path d="M4 3h11v17l-2.75-2-2.75 2-2.75-2L4 20zM7 7.5h5M7 11h3M19.5 9v6M16.5 12h6" />
  ),
  // Receipt with the tax taken out.
  "remove-tax": (
    <path d="M4 3h11v17l-2.75-2-2.75 2-2.75-2L4 20zM7 7.5h5M7 11h3M16.5 12h6" />
  ),
  // A shield with a cross: health cover out of monthly pay.
  "kyokai-monthly": (
    <path d="M12 3l7.5 2.5v6c0 4.5-3 7.5-7.5 9.5-4.5-2-7.5-5-7.5-9.5v-6zM12 8.5v6M9 11.5h6" />
  ),
  // An envelope with a coin above it: a bonus.
  "kyokai-bonus": (
    <>
      <rect x="3.5" y="10" width="17" height="10.5" rx="1.5" />
      <path d="M4 11l8 5.5 8-5.5" />
      <circle cx="12" cy="5.5" r="2.5" />
    </>
  ),
  // A company building: the employer's own insurer.
  "union-monthly": (
    <path d="M5 20.5V4h9v16.5M14 10h5v10.5M3 20.5h18M8 8h3M8 12h3M8 16h3" />
  ),
  // Steps going up: higher brackets, higher rates.
  "income-tax-year": <path d="M4 20V16h4v-4h4V8h4V4h4v16z" />,
  // A town hall under its flag.
  "resident-tax-year": (
    <path d="M4 20.5V12h16v8.5M3 20.5h18M12 12V3.5h5v4h-5M10 20.5v-4h4v4" />
  ),
  // A pay envelope under a health shield's cross.
  "kyokai-year": (
    <path d="M3.5 11h17v9.5h-17zM3.5 11l8.5 5.5 8.5-5.5M12 3v5M9.5 5.5h5" />
  ),
  // A pay envelope in front of a company building.
  "union-year": (
    <path d="M3.5 13h17v7.5h-17zM3.5 13l8.5 4.5 8.5-4.5M8 10V3.5h8V10M11 6.5h2" />
  ),
  // Balance stepping down to zero.
  amortize: <path d="M4 4v16h16M7 7h3v4h3v4h4v3" />,
  // A jar with a coin going in.
  save: (
    <>
      <path d="M8 8h8a3 3 0 0 1 3 3v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a3 3 0 0 1 3-3z" />
      <path d="M10 5h4M12 12v4" />
    </>
  ),
  // A coin and an arrow climbing away from it.
  return: (
    <>
      <circle cx="8.5" cy="15.5" r="4.5" />
      <path d="M13 11l7-7M15 4h5v5" />
    </>
  ),
  // A clock: the hourly answer.
  "annual-to-hourly": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  // A calendar: the yearly answer.
  "hourly-to-annual": (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 14h2M14 14h2M8 17h2" />
    </>
  ),
  // A price tag: profit as a share of the price.
  margin: (
    <>
      <path d="M3.5 12.5L12 4h8v8l-8.5 8.5z" />
      <circle cx="16" cy="8" r="1.4" />
    </>
  ),
  // A box with a plus: profit added on top of cost.
  markup: (
    <>
      <rect x="4" y="12" width="11" height="8" rx="1.5" />
      <path d="M18 4v7M14.5 7.5h7" />
    </>
  ),
  // A price tag with a rising arrow.
  "future-cost": (
    <>
      <path d="M3 13.5L10 6.5h5.5V12l-7 7z" />
      <circle cx="12.5" cy="9.5" r="1.2" />
      <path d="M18.5 20V8M16 10.5l2.5-2.5 2.5 2.5" />
    </>
  ),
  // A coin with a falling arrow: the same cash buys less.
  "purchasing-power": (
    <>
      <circle cx="9" cy="12" r="6" />
      <path d="M9 9v6M18.5 4v13M16 14.5l2.5 2.5 2.5-2.5" />
    </>
  ),
  // A table with people on both sides: what this meeting costs.
  "meeting-cost": (
    <>
      <rect x="5" y="10" width="14" height="4" rx="2" />
      <circle cx="8.5" cy="5.5" r="1.75" />
      <circle cx="15.5" cy="5.5" r="1.75" />
      <circle cx="8.5" cy="18.5" r="1.75" />
      <circle cx="15.5" cy="18.5" r="1.75" />
    </>
  ),
  // An hourglass: how long a budget lasts.
  "budget-minutes": (
    <path d="M7 3.5h10M7 20.5h10M8 3.5v2.5l4 6-4 6v2.5M16 3.5v2.5l-4 6 4 6v2.5" />
  ),
  // A growth line reaching a flag.
  project: (
    <>
      <path d="M4 20l5-5 3 3 6-7" />
      <path d="M18 11V3.5l3.5 1.75L18 7" />
    </>
  ),
};
