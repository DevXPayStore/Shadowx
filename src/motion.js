import { B, Y, w } from "../assets/vendor.js";
import { X as content } from "./content.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const seenKey = "shadowx-intro-seen";
function firstVisit() {
  if (reduced.matches || location.hash) return false;
  try {
    return !sessionStorage.getItem(seenKey);
  } catch {
    return true;
  }
}

export function SiteMotion() {
  const [quiet, setQuiet] = w.useState(reduced.matches);
  const [opening, setOpening] = w.useState(firstVisit);
  w.useEffect(() => {
    const update = () => {
      setQuiet(reduced.matches);
      if (reduced.matches) setOpening(false);
    };
    const replay = () => {
      if (!reduced.matches) setOpening(true);
    };
    reduced.addEventListener("change", update);
    window.addEventListener("shadowx:theme-toggle", replay);
    return () => {
      reduced.removeEventListener("change", update);
      window.removeEventListener("shadowx:theme-toggle", replay);
    };
  }, []);
  w.useEffect(() => {
    if (!opening) return;
    try {
      sessionStorage.setItem(seenKey, "1");
    } catch {}
    const skip = () => setOpening(false);
    const timer = setTimeout(skip, 1500);
    window.addEventListener("keydown", skip);
    window.addEventListener("scroll", skip, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("scroll", skip);
    };
  }, [opening]);
  if (quiet) return null;
  return B.jsxs(w.Fragment, {
    children: [
      B.jsx(Geometry, {}),
      opening &&
        B.jsx("div", {
          className: "site-opening",
          onClick: () => setOpening(false),
          onAnimationEnd: (event) => {
            if (event.target === event.currentTarget) setOpening(false);
          },
          "aria-hidden": true,
          children: B.jsx(OpeningMark, {}),
        }),
    ],
  });
}

function OpeningMark() {
  const [logoFailed, setLogoFailed] = w.useState(false);
  return B.jsxs(
    Y.div,
    {
      initial: { opacity: 0, scale: 0.94 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.32, ease: "easeOut" },
      className:
        "opening-mark relative flex flex-col items-center justify-center",
      children: [
        B.jsx(Y.div, {
          "aria-hidden": `true`,
          animate: { scale: [1, 1.22, 1], opacity: [0.35, 0.65, 0.35] },
          transition: { duration: 2.4, repeat: Infinity, ease: `easeInOut` },
          className: `pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#3434d9]/40 via-[#7c3aed]/30 to-transparent blur-[95px]`,
        }),
        B.jsxs(`div`, {
          className: `relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 mb-8`,
          children: [
            B.jsx(Y.div, {
              "aria-hidden": `true`,
              animate: { rotate: 360 },
              transition: { duration: 2.6, repeat: Infinity, ease: `linear` },
              className: `absolute inset-0 rounded-full p-[2px]`,
              style: {
                background: `conic-gradient(from 0deg, transparent 0%, var(--edge) 25%, var(--bright) 65%, var(--light) 85%, transparent 100%)`,
              },
              children: B.jsx(`div`, {
                className: `w-full h-full rounded-full bg-[#0b0b14]`,
              }),
            }),
            B.jsx(Y.div, {
              "aria-hidden": `true`,
              animate: { rotate: -360 },
              transition: { duration: 3.4, repeat: Infinity, ease: `linear` },
              className: `absolute -inset-2 rounded-full opacity-75 blur-md pointer-events-none`,
              style: {
                background: `conic-gradient(from 180deg, transparent 0%, var(--edge) 50%, var(--wash) 85%, transparent 100%)`,
              },
            }),
            B.jsx(Y.div, {
              "aria-hidden": `true`,
              animate: { rotate: -360 },
              transition: { duration: 8, repeat: Infinity, ease: `linear` },
              className: `absolute inset-3 rounded-full border border-dashed border-violet-400/35`,
            }),
            B.jsx(Y.div, {
              animate: { scale: [0.95, 1.06, 0.95] },
              transition: {
                duration: 1.8,
                repeat: Infinity,
                ease: `easeInOut`,
              },
              className: `opening-emblem relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#14141f] via-[#1c1c32] to-[#0b0b14] border border-violet-500/30 shadow-[0_0_40px_rgba(52,52,217,0.45)] flex items-center justify-center overflow-hidden`,
              children: logoFailed
                ? B.jsx(`span`, {
                    dir: `ltr`,
                    className: `font-display font-extrabold text-3xl text-white tracking-tight`,
                    children: `SX`,
                  })
                : B.jsx(`img`, {
                    src: content.brand.emblemLogo,
                    alt: "",
                    fetchPriority: "high",
                    referrerPolicy: `no-referrer`,
                    onError: () => setLogoFailed(true),
                    className: `w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_0_14px_rgba(139,92,246,0.65)]`,
                  }),
            }),
          ],
        }),
        B.jsxs(Y.div, {
          animate: { opacity: [0.7, 1, 0.7], scale: [0.98, 1.02, 0.98] },
          transition: { duration: 1.8, repeat: Infinity, ease: `easeInOut` },
          className: `text-center`,
          children: [
            B.jsxs(`div`, {
              dir: `ltr`,
              className: `font-display font-extrabold text-3xl sm:text-4xl tracking-wider text-white drop-shadow-[0_0_20px_rgba(139,92,246,0.45)]`,
              children: [
                `Sʜᴀᴅᴏᴡ`,
                B.jsx(`span`, {
                  className: `bg-gradient-to-tr from-[#3434d9] via-[#8b5cf6] to-[#c084fc] bg-clip-text text-transparent`,
                  children: `𝐗`,
                }),
              ],
            }),
            B.jsx(`p`, {
              className: `mt-2.5 text-xs sm:text-sm font-medium text-violet-300/80`,
              children: content.hero.badge,
            }),
          ],
        }),
        B.jsx(`div`, {
          className: `mt-6 w-44 sm:w-56 h-1 rounded-full bg-white/[0.06] overflow-hidden relative`,
          children: B.jsx(Y.div, {
            initial: { x: `100%` },
            animate: { x: `-100%` },
            transition: { duration: 1.1, repeat: Infinity, ease: `easeInOut` },
            className: `w-2/3 h-full rounded-full bg-gradient-to-l from-transparent via-[#8b5cf6] to-transparent shadow-[0_0_12px_#8b5cf6]`,
          }),
        }),
      ],
    },
    `shadowx-brand-loader`,
  );
}
const tags = [
    { label: `< API />`, top: `15%`, left: `3%`, delay: 0, duration: 7 },
    { label: `{ USDT }`, top: `23%`, right: `3%`, delay: 1, duration: 8 },
    { label: `Sʜᴀᴅᴏᴡ𝐗`, top: `48%`, left: `2.5%`, delay: 0.5, duration: 8.5 },
    { label: `⚡ ١٠٠٪`, top: `56%`, right: `3%`, delay: 1.4, duration: 7.5 },
    {
      label: `Binance Pay`,
      top: `76%`,
      left: `3.5%`,
      delay: 0.8,
      duration: 8.2,
    },
    { label: `٢٤/٧`, top: `84%`, right: `3.5%`, delay: 1.8, duration: 7.2 },
  ],
  shapes = [
    {
      id: `hex-top-right`,
      type: `hexagon`,
      top: `12%`,
      right: `8%`,
      size: `w-5 h-5 sm:w-8 sm:h-8`,
      duration: 18,
      floatDuration: 6.5,
      delay: 0,
    },
    {
      id: `ring-top-left`,
      type: `orbit-ring`,
      top: `19%`,
      left: `8%`,
      size: `w-6 h-6 sm:w-9 sm:h-9`,
      duration: 22,
      floatDuration: 7.5,
      delay: 0.5,
    },
    {
      id: `diamond-mid-right`,
      type: `diamond`,
      top: `40%`,
      right: `6%`,
      size: `w-5 h-5 sm:w-7 sm:h-7`,
      duration: 16,
      floatDuration: 6,
      delay: 1,
    },
    {
      id: `hex-mid-left`,
      type: `hexagon`,
      top: `63%`,
      left: `7%`,
      size: `w-5 h-5 sm:w-8 sm:h-8`,
      duration: 20,
      floatDuration: 7,
      delay: 0.3,
    },
    {
      id: `ring-bottom-right`,
      type: `orbit-ring`,
      top: `72%`,
      right: `8%`,
      size: `w-6 h-6 sm:w-9 sm:h-9`,
      duration: 24,
      floatDuration: 8,
      delay: 0.9,
    },
    {
      id: `diamond-bottom-left`,
      type: `diamond`,
      top: `87%`,
      left: `9%`,
      size: `w-4 h-4 sm:w-6 sm:h-6`,
      duration: 17,
      floatDuration: 6.2,
      delay: 1.4,
    },
  ];
function Geometry() {
  return B.jsxs(`div`, {
    "aria-hidden": `true`,
    className: `geometry pointer-events-none fixed inset-0 z-0 overflow-hidden select-none`,
    children: [
      B.jsx(`div`, {
        className: `absolute inset-0 bg-architectural-grid opacity-75`,
      }),
      B.jsx(`div`, {
        className: `absolute inset-0 bg-dot-matrix opacity-45`,
      }),
      B.jsx(`div`, {
        className: `
        absolute -top-28 -right-28 w-72 sm:w-96 h-72 sm:h-96 rounded-full
        bg-gradient-to-br from-[#3434d9]/16 via-[#8b5cf6]/10 to-transparent blur-3xl
      `,
      }),
      B.jsx(`div`, {
        className: `
        absolute top-[42%] -left-28 w-72 sm:w-96 h-72 sm:h-96 rounded-full
        bg-gradient-to-tr from-[#6d28d9]/14 via-[#3434d9]/10 to-transparent blur-3xl
      `,
      }),
      B.jsxs(`svg`, {
        className: `absolute inset-0 w-full h-full opacity-25`,
        viewBox: `0 0 1440 900`,
        fill: `none`,
        preserveAspectRatio: `xMidYMid slice`,
        children: [
          B.jsxs(`defs`, {
            children: [
              B.jsxs(`linearGradient`, {
                id: `shadowx-line-grad-1`,
                x1: `0%`,
                y1: `0%`,
                x2: `100%`,
                y2: `100%`,
                children: [
                  B.jsx(`stop`, {
                    offset: `0%`,
                    stopColor: "var(--ink)",
                    stopOpacity: `0`,
                  }),
                  B.jsx(`stop`, {
                    offset: `50%`,
                    stopColor: "var(--bright)",
                    stopOpacity: `0.55`,
                  }),
                  B.jsx(`stop`, {
                    offset: `100%`,
                    stopColor: "var(--ink)",
                    stopOpacity: `0`,
                  }),
                ],
              }),
              B.jsxs(`linearGradient`, {
                id: `shadowx-line-grad-2`,
                x1: `100%`,
                y1: `0%`,
                x2: `0%`,
                y2: `100%`,
                children: [
                  B.jsx(`stop`, {
                    offset: `0%`,
                    stopColor: "var(--bright)",
                    stopOpacity: `0`,
                  }),
                  B.jsx(`stop`, {
                    offset: `50%`,
                    stopColor: "var(--ink)",
                    stopOpacity: `0.45`,
                  }),
                  B.jsx(`stop`, {
                    offset: `100%`,
                    stopColor: "var(--bright)",
                    stopOpacity: `0`,
                  }),
                ],
              }),
            ],
          }),
          B.jsx(`path`, {
            d: `M-100 190 C 320 50, 580 350, 1020 150 C 1240 60, 1400 230, 1560 130`,
            stroke: `url(#shadowx-line-grad-1)`,
            strokeWidth: `1.2`,
            strokeDasharray: `8 8`,
          }),
          B.jsx(`path`, {
            d: `M-80 670 C 340 500, 760 830, 1140 600 C 1310 510, 1420 680, 1540 580`,
            stroke: `url(#shadowx-line-grad-2)`,
            strokeWidth: `1.2`,
            strokeDasharray: `10 10`,
          }),
        ],
      }),
      shapes.map((e) =>
        B.jsxs(
          Y.div,
          {
            style: { top: e.top, left: e.left, right: e.right },
            animate: { y: [0, -12, 0] },
            transition: {
              duration: e.floatDuration,
              delay: e.delay,
              repeat: Infinity,
              ease: `easeInOut`,
            },
            className: `floating-shape ${e.right ? "at-right" : "at-left"} absolute ${e.size} flex items-center justify-center  will-change-transform`,
            children: [
              e.type === `hexagon` &&
                B.jsxs(Y.svg, {
                  viewBox: `0 0 100 100`,
                  className: `w-full h-full overflow-visible`,
                  animate: { rotate: 360 },
                  transition: {
                    duration: e.duration,
                    repeat: Infinity,
                    ease: `linear`,
                  },
                  children: [
                    B.jsx(`polygon`, {
                      points: `50,8 88,30 88,70 50,92 12,70 12,30`,
                      fill: `none`,
                      stroke: `#8b5cf6`,
                      strokeWidth: `2`,
                      strokeOpacity: `0.65`,
                    }),
                    B.jsx(`circle`, {
                      cx: `50`,
                      cy: `50`,
                      r: `4`,
                      fill: `#a855f7`,
                      fillOpacity: `0.6`,
                    }),
                  ],
                }),
              e.type === `orbit-ring` &&
                B.jsxs(`div`, {
                  className: `relative w-full h-full flex items-center justify-center`,
                  children: [
                    B.jsx(Y.div, {
                      animate: { rotate: 360 },
                      transition: {
                        duration: e.duration,
                        repeat: Infinity,
                        ease: `linear`,
                      },
                      className: `absolute inset-0 rounded-full border border-dashed border-violet-400/50`,
                    }),
                    B.jsx(`div`, {
                      className: `w-1.5 h-1.5 rounded-full bg-violet-400/70`,
                    }),
                  ],
                }),
              e.type === `diamond` &&
                B.jsx(Y.div, {
                  animate: { rotate: [45, 405] },
                  transition: {
                    duration: e.duration,
                    repeat: Infinity,
                    ease: `linear`,
                  },
                  className: `w-4/5 h-4/5 rounded-md border border-violet-400/50 bg-[#3434d9]/10`,
                }),
            ],
          },
          e.id,
        ),
      ),
      B.jsx(`div`, {
        className: `geometry-tags`,
        children: tags.map((e, t) =>
          B.jsx(
            Y.div,
            {
              style: { top: e.top, left: e.left, right: e.right },
              animate: { y: [0, -10, 0], opacity: [0.22, 0.4, 0.22] },
              transition: {
                duration: e.duration,
                delay: e.delay,
                repeat: Infinity,
                ease: `easeInOut`,
              },
              className: `absolute px-2 py-0.5 rounded-lg bg-[#14141f]/60 border border-violet-400/20 text-[10px] font-mono font-medium text-violet-300/75 tracking-wider will-change-transform`,
              children: B.jsx(`span`, { dir: `ltr`, children: e.label }),
            },
            t,
          ),
        ),
      }),
    ],
  });
}
