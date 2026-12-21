import {
  ke,
  D,
  De,
  ie,
  O,
  Oe,
  _e,
  le,
  Se,
  he,
  we,
  ce,
  xe,
  ge,
  me,
  Ee,
  fe,
  B,
  ef,
  lf,
  Y,
  w,
  k,
  ve,
  xl,
  Te,
  pe,
  re,
  ue,
  oe,
  Ce,
  ye,
  be,
  se,
  ae,
  de,
  ne,
  uf,
} from "../assets/vendor.js";
import { df as stats, X as content } from "./content.js";
const ff = {
    Zap: ke,
    ShieldCheck: D,
    WalletCards: De,
    BotMessageSquare: ie,
    SlidersHorizontal: O,
    Webhook: Oe,
  },
  pf = { Lightbulb: _e, Code2: le, ShieldCheck: D, Rocket: Se },
  Z = { Landmark: he, SmartphoneNfc: we, CircleDollarSign: ce, QrCode: xe },
  mf = [ge, me, Ee, fe];
function IconBadge({
  Icon: e,
  accentClass:
    t = `from-[#3434d9]/25 via-[#8b5cf6]/15 to-transparent text-violet-300 border-violet-500/35`,
  size: n = `md`,
}) {
  let r =
      n === `sm`
        ? `w-10 h-10 rounded-xl`
        : n === `lg`
          ? `w-14 h-14 rounded-2xl`
          : `w-13 h-13 rounded-2xl`,
    i = n === `sm` ? `w-5 h-5` : n === `lg` ? `w-7 h-7` : `w-6 h-6`;
  return (0, B.jsxs)(`div`, {
    className: `relative ${r} bg-gradient-to-br ${t} border flex items-center justify-center shadow-lg shadow-black/30 group-hover:scale-105 transition-transform duration-200 shrink-0`,
    children: [
      (0, B.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `absolute inset-1 rounded-xl bg-white/[0.03] pointer-events-none`,
      }),
      (0, B.jsx)(e, { className: `${i} relative z-10 stroke-[1.85]` }),
    ],
  });
}
function Background() {
  let { scrollYProgress: e } = ef(),
    t = lf(e, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (0, B.jsx)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-none fixed top-0 inset-x-0 z-50 h-[3px] bg-white/[0.03]`,
    children: (0, B.jsx)(Y.div, {
      style: { scaleX: t },
      className: `h-full w-full origin-right bg-gradient-to-l from-[#3434d9] via-[#7c3aed] to-[#c084fc] shadow-[0_0_12px_rgba(139,92,246,0.85)]`,
    }),
  });
}
function HomeLink() {
  let [e, t] = (0, w.useState)(!1);
  return (0, B.jsx)(`a`, {
    href: `#`,
    "aria-label": `العودة إلى أعلى صفحة ShadowX`,
    className: `inline-flex items-center justify-center h-9 sm:h-12 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded-xl sm:rounded-2xl`,
    children: e
      ? (0, B.jsxs)(`span`, {
          dir: `ltr`,
          className: `font-display font-extrabold text-base sm:text-xl leading-none tracking-tight text-white group-hover:text-violet-200 transition-colors`,
          children: [
            `Sʜᴀᴅᴏᴡ`,
            (0, B.jsx)(`span`, { className: `text-[#8b5cf6]`, children: `𝐗` }),
          ],
        })
      : (0, B.jsx)(`div`, {
          className: `h-7 sm:h-11 w-25 sm:w-42 flex items-center justify-center overflow-hidden`,
          children: (0, B.jsx)(`img`, {
            src: content.brand.wordmarkLogo,
            alt: content.brand.name,
            referrerPolicy: `no-referrer`,
            onError: () => t(!0),
            className: `w-full h-full object-cover object-center scale-[1.22] sm:scale-125 transition-transform duration-200 group-hover:scale-[1.3]`,
          }),
        }),
  });
}
function Navbar({ onOpenProjectModal: e }) {
  let [t, n] = (0, w.useState)(!1);
  return (
    (0, w.useEffect)(() => {
      let e = (e) => {
        e.key === `Escape` && t && n(!1);
      };
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, [t]),
    (0, B.jsxs)(`header`, {
      className: `sticky top-0 z-40 w-full bg-[#0b0b14]/85 backdrop-blur-xl border-b border-white/[0.08]`,
      children: [
        (0, B.jsxs)(`div`, {
          className: `max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-20 flex items-center justify-between gap-3 sm:gap-8`,
          children: [
            (0, B.jsxs)(`div`, {
              className: `flex items-center gap-2 sm:gap-3 h-full shrink-0`,
              children: [
                (0, B.jsx)(`button`, {
                  type: `button`,
                  onClick: () => n((e) => !e),
                  "aria-expanded": t,
                  "aria-controls": `mobile-nav-menu`,
                  "aria-label": content.navbar.mobileMenuAriaLabel,
                  className: `md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#14141f] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`,
                  children: t
                    ? (0, B.jsx)(k, { className: `w-4 h-4 stroke-[2.2]` })
                    : (0, B.jsx)(ve, { className: `w-4 h-4 stroke-[2.2]` }),
                }),
                (0, B.jsxs)(`button`, {
                  type: `button`,
                  onClick: e,
                  className: `inline-flex items-center justify-center gap-1.5 sm:gap-2 h-9 sm:h-auto px-3.5 sm:px-5 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm leading-none text-white bg-gradient-to-l from-[#3434d9] to-[#7c3aed] hover:from-[#3e3ee8] hover:to-[#8b5cf6] shadow-md sm:shadow-lg shadow-[#3434d9]/30 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`,
                  children: [
                    (0, B.jsx)(Se, {
                      className: `w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2] shrink-0`,
                    }),
                    (0, B.jsx)(`span`, { children: content.navbar.ctaText }),
                  ],
                }),
              ],
            }),
            (0, B.jsx)(`nav`, {
              "aria-label": `التنقل الرئيسي`,
              className: `hidden md:flex items-center gap-8 text-base font-medium text-slate-300 h-full`,
              children: content.navbar.links.map((e) =>
                (0, B.jsx)(
                  `a`,
                  {
                    href: e.href,
                    className: `inline-flex items-center whitespace-nowrap shrink-0 py-1 hover:text-white relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[2px] after:bg-gradient-to-l after:from-[#3434d9] after:to-[#8b5cf6] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded`,
                    children: e.label,
                  },
                  e.href,
                ),
              ),
            }),
            (0, B.jsx)(`div`, {
              className: `flex items-center h-full shrink-0`,
              children: (0, B.jsx)(HomeLink, {}),
            }),
          ],
        }),
        (0, B.jsx)(xl, {
          children:
            t &&
            (0, B.jsx)(Y.div, {
              id: `mobile-nav-menu`,
              initial: { opacity: 0, y: -8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.16 },
              className: `md:hidden bg-[#14141f]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 pt-2.5 pb-5`,
              children: (0, B.jsxs)(`nav`, {
                "aria-label": `قائمة الموبايل`,
                className: `flex flex-col gap-1.5`,
                children: [
                  content.navbar.links.map((e) =>
                    (0, B.jsx)(
                      `a`,
                      {
                        href: e.href,
                        onClick: () => n(!1),
                        className: `px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/[0.05] transition-colors`,
                        children: e.label,
                      },
                      e.href,
                    ),
                  ),
                  (0, B.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => {
                      (n(!1), e());
                    },
                    className: `mt-2 w-full py-3 px-5 rounded-xl font-bold text-sm text-center text-white bg-gradient-to-l from-[#3434d9] to-[#7c3aed] shadow-lg shadow-[#3434d9]/30 cursor-pointer flex items-center justify-center gap-2`,
                    children: [
                      (0, B.jsx)(Se, { className: `w-4 h-4` }),
                      (0, B.jsx)(`span`, { children: content.navbar.ctaText }),
                    ],
                  }),
                ],
              }),
            }),
        }),
      ],
    })
  );
}
var yf = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  },
  bf = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.08 },
    },
  },
  xf = {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };
function Sf() {
  return (0, B.jsx)(Y.div, {
    variants: bf,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, amount: 0.2 },
    className: `mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6`,
    children: stats.map((e, t) => {
      let n = mf[t % mf.length];
      return (0, B.jsxs)(
        Y.div,
        {
          variants: xf,
          className: `group shadowx-card rounded-2xl p-6 text-center flex flex-col items-center justify-center`,
          children: [
            (0, B.jsx)(`div`, {
              className: `mb-3 w-10 h-10 rounded-xl bg-gradient-to-br from-[#3434d9]/20 to-[#8b5cf6]/15 border border-violet-500/25 flex items-center justify-center text-violet-300 group-hover:scale-105 transition-transform duration-200`,
              children: (0, B.jsx)(n, { className: `w-5 h-5 stroke-[1.85]` }),
            }),
            (0, B.jsx)(`span`, {
              dir: `ltr`,
              className: `font-display font-extrabold text-3xl sm:text-4xl bg-gradient-to-l from-white via-violet-200 to-[#8b5cf6] bg-clip-text text-transparent tabular-nums`,
              children: e.value,
            }),
            (0, B.jsx)(`span`, {
              className: `mt-2 text-sm sm:text-base font-medium text-slate-400`,
              children: e.label,
            }),
          ],
        },
        t,
      );
    }),
  });
}
var Cf = content.hero.titlePrefix.split(` `),
  wf = content.hero.subtitle.split(` `);
function Hero({ onOpenProjectModal: e }) {
  return (0, B.jsxs)(`section`, {
    className: `relative pt-12 pb-18 sm:pt-20 sm:pb-28 overflow-hidden`,
    children: [
      (0, B.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[600px] sm:h-[380px] rounded-full bg-gradient-to-tr from-[#3434d9]/30 via-[#6d28d9]/20 to-transparent blur-3xl -z-10`,
      }),
      (0, B.jsxs)(`div`, {
        className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `max-w-4xl mx-auto text-center`,
            children: [
              (0, B.jsxs)(Y.div, {
                initial: { opacity: 0, y: -10, scale: 0.96 },
                animate: { opacity: 1, y: 0, scale: 1 },
                transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                className: `inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#14141f] border border-white/[0.08] text-violet-300 text-sm font-medium mb-7 shadow-sm`,
                children: [
                  (0, B.jsx)(Te, {
                    className: `w-4 h-4 text-[#8b5cf6] shrink-0`,
                  }),
                  (0, B.jsx)(`span`, { children: content.hero.badge }),
                ],
              }),
              (0, B.jsxs)(Y.h1, {
                initial: `hidden`,
                animate: `visible`,
                variants: {
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.045, delayChildren: 0.05 },
                  },
                },
                style: { textWrap: `balance` },
                className: `font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.26] tracking-tight text-white flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-2`,
                children: [
                  Cf.map((e, t) =>
                    (0, B.jsx)(
                      Y.span,
                      {
                        variants: {
                          hidden: { opacity: 0, y: 16 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.38,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          },
                        },
                        className: `inline-block will-change-transform`,
                        children: e,
                      },
                      t,
                    ),
                  ),
                  (0, B.jsx)(Y.span, {
                    variants: {
                      hidden: { opacity: 0, y: 16, scale: 0.94 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
                      },
                    },
                    className: `inline-block bg-gradient-to-l from-[#3434d9] via-[#7c3aed] to-[#c084fc] bg-clip-text text-transparent will-change-transform`,
                    children: content.hero.titleHighlight,
                  }),
                ],
              }),
              (0, B.jsx)(Y.p, {
                initial: `hidden`,
                animate: `visible`,
                variants: {
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.014, delayChildren: 0.22 },
                  },
                },
                className: `mt-6 text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1`,
                children: wf.map((e, t) =>
                  (0, B.jsx)(
                    Y.span,
                    {
                      variants: {
                        hidden: { opacity: 0, y: 8 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.28, ease: `easeOut` },
                        },
                      },
                      className: `inline-block`,
                      children: e,
                    },
                    t,
                  ),
                ),
              }),
              (0, B.jsxs)(Y.div, {
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  duration: 0.4,
                  delay: 0.38,
                  ease: [0.16, 1, 0.3, 1],
                },
                className: `mt-9 flex flex-col sm:flex-row items-center justify-center gap-4`,
                children: [
                  (0, B.jsxs)(`button`, {
                    type: `button`,
                    onClick: e,
                    className: `w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-base text-white bg-gradient-to-l from-[#3434d9] via-[#4f46e5] to-[#7c3aed] hover:from-[#3f3fe6] hover:to-[#8b5cf6] shadow-xl shadow-[#3434d9]/35 transition-all duration-200 hover:-translate-y-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`,
                    children: [
                      (0, B.jsx)(Se, {
                        className: `w-5 h-5 stroke-[2] shrink-0`,
                      }),
                      (0, B.jsx)(`span`, { children: content.hero.primaryBtn }),
                    ],
                  }),
                  (0, B.jsxs)(`a`, {
                    href: content.hero.secondaryBtnHref,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-base text-slate-100 bg-[#14141f] hover:bg-[#1c1c2e] border border-white/[0.12] hover:border-violet-500/50 transition-all duration-200 hover:-translate-y-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`,
                    children: [
                      (0, B.jsx)(pe, {
                        className: `w-5 h-5 text-violet-400 stroke-[1.9] shrink-0`,
                      }),
                      (0, B.jsx)(`span`, {
                        children: content.hero.secondaryBtn,
                      }),
                      (0, B.jsx)(re, {
                        className: `w-4 h-4 text-violet-400 shrink-0`,
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`a`, {
                    href: content.hero.outlineBtnHref,
                    className: `w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-semibold text-base text-slate-300 hover:text-white border border-white/[0.08] hover:border-white/25 bg-transparent hover:bg-white/[0.03] transition-all duration-200 hover:-translate-y-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`,
                    children: [
                      (0, B.jsx)(ue, {
                        className: `w-5 h-5 text-violet-400 stroke-[1.9] shrink-0`,
                      }),
                      (0, B.jsx)(`span`, { children: content.hero.outlineBtn }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, B.jsx)(Sf, {}),
        ],
      }),
    ],
  });
}
function FeatureCard({ feature: e }) {
  let t = ff[e.iconName],
    [n, r] = (0, w.useState)({ x: 180, y: 120 }),
    [i, a] = (0, w.useState)(!1);
  return (0, B.jsxs)(Y.article, {
    variants: xf,
    onMouseMove: (e) => {
      let t = e.currentTarget.getBoundingClientRect();
      r({ x: e.clientX - t.left, y: e.clientY - t.top });
    },
    onMouseEnter: () => a(!0),
    onMouseLeave: () => a(!1),
    className: `group relative overflow-hidden shadowx-card rounded-2xl p-7 flex flex-col justify-between`,
    children: [
      (0, B.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out`,
        style: {
          background: `radial-gradient(380px circle at ${n.x}px ${n.y}px, rgba(139, 92, 246, 0.22), rgba(52, 52, 217, 0.10) 45%, transparent 80%)`,
        },
      }),
      (0, B.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gradient-to-br from-[#8b5cf6]/25 via-[#3434d9]/20 to-transparent blur-3xl transition-opacity duration-500 ease-out ${i ? `opacity-100` : `opacity-0`}`,
      }),
      (0, B.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-l from-transparent via-violet-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`,
      }),
      (0, B.jsxs)(`div`, {
        className: `relative z-10`,
        children: [
          (0, B.jsx)(`div`, {
            className: `mb-6`,
            children: (0, B.jsx)(IconBadge, {
              Icon: t,
              accentClass: e.accentClass,
              size: `lg`,
            }),
          }),
          (0, B.jsx)(`h3`, {
            className: `font-display font-bold text-xl text-white group-hover:text-violet-100 transition-colors duration-300 mb-3`,
            children: e.title,
          }),
          (0, B.jsx)(`p`, {
            className: `text-slate-300 group-hover:text-slate-200 transition-colors duration-300 text-base leading-relaxed`,
            children: e.description,
          }),
        ],
      }),
    ],
  });
}
function Features() {
  return (0, B.jsx)(Y.section, {
    id: `features`,
    variants: yf,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, amount: 0.12 },
    className: `py-20 sm:py-24 scroll-mt-14 sm:scroll-mt-20 relative`,
    children: (0, B.jsxs)(`div`, {
      className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
      children: [
        (0, B.jsxs)(Y.div, {
          variants: xf,
          className: `text-center max-w-2xl mx-auto mb-14`,
          children: [
            (0, B.jsx)(`h2`, {
              className: `font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight`,
              children: content.features.title,
            }),
            (0, B.jsx)(`p`, {
              className: `mt-4 text-base sm:text-lg text-slate-400 leading-relaxed`,
              children: content.features.subtitle,
            }),
          ],
        }),
        (0, B.jsx)(Y.div, {
          variants: bf,
          className: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`,
          children: content.features.items.map((e, t) =>
            (0, B.jsx)(FeatureCard, { feature: e, index: t }, e.id),
          ),
        }),
      ],
    }),
  });
}
function Process() {
  let [e, t] = (0, w.useState)(!1),
    [n, r] = (0, w.useState)(null),
    i = content.howItWorks.steps.length;
  return (0, B.jsx)(Y.section, {
    id: `how`,
    variants: yf,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, amount: 0.15 },
    className: `py-20 sm:py-24 scroll-mt-14 sm:scroll-mt-20 relative`,
    children: (0, B.jsxs)(`div`, {
      className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
      children: [
        (0, B.jsxs)(Y.div, {
          variants: xf,
          className: `text-center max-w-2xl mx-auto mb-16`,
          children: [
            (0, B.jsx)(`h2`, {
              className: `font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight`,
              children: content.howItWorks.title,
            }),
            (0, B.jsx)(`p`, {
              className: `mt-4 text-base sm:text-lg text-slate-400 leading-relaxed`,
              children: content.howItWorks.subtitle,
            }),
          ],
        }),
        (0, B.jsx)(Y.div, {
          variants: bf,
          className: `relative grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8`,
          children: content.howItWorks.steps.map((a, o) => {
            let s = pf[a.iconName],
              c = e || n === o,
              l = e || n === o || n === o + 1;
            return (0, B.jsxs)(
              Y.div,
              {
                variants: xf,
                className: `relative z-10 flex`,
                children: [
                  o < i - 1 &&
                    (0, B.jsxs)(B.Fragment, {
                      children: [
                        (0, B.jsx)(`div`, {
                          onMouseEnter: () => t(!0),
                          onMouseLeave: () => t(!1),
                          title: `مرّر هنا لتنشيط مسار العمل`,
                          className: `hidden lg:flex items-center justify-center absolute top-1/2 -translate-y-1/2 -left-8 w-8 h-14 z-20 cursor-pointer`,
                          children: (0, B.jsx)(`div`, {
                            className: `w-full rounded-full transition-all duration-300 relative flex items-center justify-center ${l ? `h-[3px] bg-gradient-to-l from-[#3434d9] via-[#a855f7] to-[#3434d9] shadow-[0_0_14px_rgba(139,92,246,0.9)]` : `h-[2px] bg-gradient-to-l from-[#3434d9]/75 via-[#8b5cf6]/80 to-[#3434d9]/75`}`,
                            children: (0, B.jsx)(`span`, {
                              className: `w-2 h-2 rounded-full transition-all duration-300 ${l ? `bg-white scale-125 shadow-[0_0_10px_#a855f7]` : `bg-violet-400/80`}`,
                            }),
                          }),
                        }),
                        (0, B.jsx)(`div`, {
                          onMouseEnter: () => t(!0),
                          onMouseLeave: () => t(!1),
                          className: `lg:hidden flex items-center justify-center absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-6 z-20 cursor-pointer`,
                          children: (0, B.jsx)(`div`, {
                            className: `h-full rounded-full transition-all duration-300 flex items-center justify-center ${l ? `w-[3px] bg-gradient-to-b from-[#3434d9] via-[#a855f7] to-[#3434d9] shadow-[0_0_12px_rgba(139,92,246,0.85)]` : `w-[2px] bg-gradient-to-b from-[#3434d9]/70 via-[#8b5cf6]/75 to-[#3434d9]/70`}`,
                            children: (0, B.jsx)(`span`, {
                              className: `w-1.5 h-1.5 rounded-full bg-violet-400`,
                            }),
                          }),
                        }),
                      ],
                    }),
                  (0, B.jsxs)(Y.div, {
                    animate: e
                      ? { scale: 1.03, y: -4, rotate: [0, -0.6, 0.6, 0] }
                      : n === o
                        ? { scale: 1.025, y: -4 }
                        : { scale: 1, y: 0, rotate: 0 },
                    transition: {
                      duration: 0.3,
                      delay: e ? o * 0.03 : 0,
                      ease: `easeOut`,
                    },
                    onMouseEnter: () => r(o),
                    onMouseLeave: () => r(null),
                    className: `group relative w-full flex flex-col items-center text-center shadowx-card rounded-2xl p-7 ${c ? `border-[#8b5cf6]/65 shadow-[0_16px_38px_-10px_rgba(139,92,246,0.38)]` : ``}`,
                    children: [
                      (0, B.jsx)(`div`, {
                        "aria-hidden": `true`,
                        className: `pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-[#8b5cf6]/12 via-transparent to-transparent transition-opacity duration-300 ${c ? `opacity-100` : `opacity-0`}`,
                      }),
                      (0, B.jsxs)(Y.div, {
                        animate: c
                          ? { scale: [1, 1.1, 1.05], rotate: [0, -4, 4, 0] }
                          : { scale: 1, rotate: 0 },
                        transition: { duration: 0.3 },
                        className: `relative z-10 mb-5`,
                        children: [
                          (0, B.jsx)(`div`, {
                            className: `w-15 h-15 rounded-2xl bg-gradient-to-br from-[#3434d9] to-[#8b5cf6] text-white flex items-center justify-center shadow-lg border-4 border-[#0b0b14] transition-all duration-200 ${c ? `shadow-[#8b5cf6]/60 ring-2 ring-violet-400/50` : `shadow-[#3434d9]/40`}`,
                            children: (0, B.jsx)(s, {
                              className: `w-6 h-6 stroke-[2]`,
                            }),
                          }),
                          (0, B.jsx)(`span`, {
                            className: `absolute -top-2 -right-2 w-6 h-6 rounded-full border font-display font-bold text-xs flex items-center justify-center tabular-nums transition-colors duration-200 ${c ? `bg-[#8b5cf6] border-white/60 text-white shadow-sm shadow-violet-400/50` : `bg-[#14141f] border-violet-400/50 text-violet-200`}`,
                            children: a.number,
                          }),
                        ],
                      }),
                      (0, B.jsx)(`h3`, {
                        className: `relative z-10 font-display font-bold text-xl text-white group-hover:text-violet-100 transition-colors mb-2.5`,
                        children: a.title,
                      }),
                      (0, B.jsx)(`p`, {
                        className: `relative z-10 text-slate-300 text-sm sm:text-base leading-relaxed`,
                        children: a.description,
                      }),
                    ],
                  }),
                ],
              },
              o,
            );
          }),
        }),
      ],
    }),
  });
}
function Payments() {
  return (0, B.jsx)(Y.section, {
    id: `pay`,
    variants: yf,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, amount: 0.15 },
    className: `py-20 sm:py-24 scroll-mt-14 sm:scroll-mt-20`,
    children: (0, B.jsxs)(`div`, {
      className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
      children: [
        (0, B.jsxs)(Y.div, {
          variants: xf,
          className: `text-center max-w-2xl mx-auto mb-14`,
          children: [
            (0, B.jsx)(`h2`, {
              className: `font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight`,
              children: content.payments.title,
            }),
            (0, B.jsx)(`p`, {
              className: `mt-4 text-base sm:text-lg text-slate-400 leading-relaxed`,
              children: content.payments.subtitle,
            }),
          ],
        }),
        (0, B.jsx)(Y.div, {
          variants: bf,
          className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`,
          children: content.payments.items.map((e) => {
            let t = Z[e.iconName];
            return (0, B.jsx)(
              Y.div,
              {
                variants: xf,
                className: `group shadowx-card rounded-2xl p-6 flex flex-col justify-between`,
                children: (0, B.jsxs)(`div`, {
                  children: [
                    (0, B.jsxs)(`div`, {
                      className: `flex items-center justify-between gap-2 mb-5`,
                      children: [
                        (0, B.jsx)(IconBadge, {
                          Icon: t,
                          accentClass: e.accentClass,
                          size: `md`,
                        }),
                        (0, B.jsx)(`span`, {
                          className: `text-xs font-medium text-violet-300`,
                          children: e.badge,
                        }),
                      ],
                    }),
                    (0, B.jsx)(`h3`, {
                      className: `font-display font-bold text-xl text-white mb-2.5`,
                      children: e.title,
                    }),
                    (0, B.jsx)(`p`, {
                      className: `text-slate-300 text-sm sm:text-base leading-relaxed`,
                      children: e.description,
                    }),
                  ],
                }),
              },
              e.id,
            );
          }),
        }),
      ],
    }),
  });
}
function FAQ() {
  let [e, t] = (0, w.useState)(0),
    n = (e) => {
      t((t) => (t === e ? null : e));
    };
  return (0, B.jsx)(Y.section, {
    id: `faq`,
    variants: yf,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, amount: 0.12 },
    className: `py-20 sm:py-24 scroll-mt-14 sm:scroll-mt-20`,
    children: (0, B.jsxs)(`div`, {
      className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
      children: [
        (0, B.jsxs)(Y.div, {
          variants: xf,
          className: `text-center max-w-2xl mx-auto mb-14`,
          children: [
            (0, B.jsx)(`h2`, {
              className: `font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight`,
              children: content.faq.title,
            }),
            (0, B.jsx)(`p`, {
              className: `mt-4 text-base sm:text-lg text-slate-400 leading-relaxed`,
              children: content.faq.subtitle,
            }),
          ],
        }),
        (0, B.jsx)(Y.div, {
          variants: bf,
          className: `max-w-3xl mx-auto space-y-3.5`,
          children: content.faq.items.map((t, r) => {
            let i = e === r,
              a = `faq-answer-${r}`,
              o = `faq-question-${r}`;
            return (0, B.jsxs)(
              Y.div,
              {
                variants: xf,
                className: `rounded-2xl transition-colors duration-200 border ${i ? `bg-[#14141f] border-[#8b5cf6]/50 shadow-lg shadow-[#3434d9]/15` : `bg-[#14141f]/80 border-white/[0.08] hover:border-white/20`}`,
                children: [
                  (0, B.jsx)(`h3`, {
                    children: (0, B.jsxs)(`button`, {
                      id: o,
                      type: `button`,
                      "aria-expanded": i,
                      "aria-controls": a,
                      onClick: () => n(r),
                      className: `w-full px-6 py-5 text-right flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-2xl`,
                      children: [
                        (0, B.jsx)(`span`, { children: t.question }),
                        (0, B.jsx)(oe, {
                          className: `w-5 h-5 text-violet-400 shrink-0 transition-transform duration-200 ${i ? `rotate-180` : `rotate-0`}`,
                        }),
                      ],
                    }),
                  }),
                  (0, B.jsx)(xl, {
                    initial: !1,
                    children:
                      i &&
                      (0, B.jsx)(Y.div, {
                        id: a,
                        role: `region`,
                        "aria-labelledby": o,
                        initial: { height: 0, opacity: 0 },
                        animate: { height: `auto`, opacity: 1 },
                        exit: { height: 0, opacity: 0 },
                        transition: { duration: 0.2 },
                        className: `overflow-hidden`,
                        children: (0, B.jsx)(`div`, {
                          className: `px-6 pb-6 pt-1 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-white/[0.06]`,
                          children: t.answer,
                        }),
                      }),
                  }),
                ],
              },
              r,
            );
          }),
        }),
      ],
    }),
  });
}
function ProjectCTA({ onOpenProjectModal: e }) {
  return (0, B.jsx)(Y.section, {
    variants: yf,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, amount: 0.2 },
    className: `py-16 sm:py-24`,
    children: (0, B.jsx)(`div`, {
      className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
      children: (0, B.jsxs)(Y.div, {
        variants: xf,
        className: `relative rounded-2xl overflow-hidden p-8 sm:p-14 text-center bg-gradient-to-br from-[#3434d9] via-[#4c1d95] to-[#1e1b4b] border border-violet-400/30 shadow-2xl shadow-[#3434d9]/40`,
        children: [
          (0, B.jsx)(`div`, {
            "aria-hidden": `true`,
            className: `pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-violet-400/25 blur-3xl`,
          }),
          (0, B.jsx)(`div`, {
            "aria-hidden": `true`,
            className: `pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#3434d9]/40 blur-3xl`,
          }),
          (0, B.jsxs)(Y.div, {
            variants: bf,
            className: `relative z-10 max-w-2xl mx-auto`,
            children: [
              (0, B.jsx)(Y.h2, {
                variants: xf,
                className: `font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight`,
                children: content.finalCta.title,
              }),
              (0, B.jsx)(Y.p, {
                variants: xf,
                className: `mt-4 text-base sm:text-lg text-violet-100/90 leading-relaxed`,
                children: content.finalCta.subtitle,
              }),
              (0, B.jsxs)(Y.div, {
                variants: xf,
                className: `mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5`,
                children: [
                  (0, B.jsxs)(`a`, {
                    href: content.brand.telegramUrl,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-display font-bold text-base bg-white text-[#1e1b4b] hover:bg-violet-50 shadow-xl transition-all duration-200 hover:-translate-y-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white`,
                    children: [
                      (0, B.jsx)(Ce, { className: `w-5 h-5 text-[#3434d9]` }),
                      (0, B.jsx)(`span`, {
                        children: content.finalCta.buttonText,
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`a`, {
                    href: content.brand.whatsappUrl,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-display font-bold text-base bg-emerald-500/20 hover:bg-emerald-500/30 text-white border border-emerald-400/40 shadow-xl transition-all duration-200 hover:-translate-y-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300`,
                    children: [
                      (0, B.jsx)(ye, { className: `w-5 h-5 text-emerald-300` }),
                      (0, B.jsx)(`span`, {
                        children: content.finalCta.whatsappButtonText,
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`button`, {
                    type: `button`,
                    onClick: e,
                    className: `w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-display font-bold text-sm bg-white/10 hover:bg-white/15 text-violet-100 border border-white/20 transition-all duration-200 hover:-translate-y-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white`,
                    children: [
                      (0, B.jsx)(Te, { className: `w-4 h-4 text-violet-200` }),
                      (0, B.jsx)(`span`, { children: `طلب مشروع مخصّص` }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
function Footer({ onOpenInfoModal: e }) {
  return (0, B.jsx)(`footer`, {
    className: `border-t border-white/[0.08] bg-[#090910] py-12`,
    children: (0, B.jsxs)(`div`, {
      className: `max-w-[1200px] mx-auto px-4 sm:px-6`,
      children: [
        (0, B.jsxs)(`div`, {
          className: `flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/[0.06]`,
          children: [
            (0, B.jsxs)(`div`, {
              className: `flex flex-col items-center md:items-start gap-3 text-center md:text-right`,
              children: [
                (0, B.jsx)(HomeLink, {}),
                (0, B.jsxs)(`p`, {
                  className: `text-sm text-slate-400`,
                  children: [
                    content.footer.tagline,
                    ` —`,
                    ` `,
                    (0, B.jsx)(`a`, {
                      href: content.brand.officialStoreUrl,
                      target: `_blank`,
                      rel: `noopener noreferrer`,
                      className: `text-violet-400 hover:text-violet-300 underline underline-offset-4 transition-colors`,
                      children: `shad-vip.store`,
                    }),
                  ],
                }),
                (0, B.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1`,
                  children: [
                    (0, B.jsxs)(`a`, {
                      href: content.brand.telegramUrl,
                      target: `_blank`,
                      rel: `noopener noreferrer`,
                      className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-[#3434d9]/20 border border-white/[0.08] hover:border-violet-400/40 text-xs font-medium text-slate-300 hover:text-white transition-all`,
                      children: [
                        (0, B.jsx)(Ce, {
                          className: `w-3.5 h-3.5 text-violet-400`,
                        }),
                        (0, B.jsx)(`span`, {
                          children: `قناة تيليجرام الرسمية`,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`a`, {
                      href: content.brand.whatsappUrl,
                      target: `_blank`,
                      rel: `noopener noreferrer`,
                      className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-emerald-500/15 border border-white/[0.08] hover:border-emerald-400/40 text-xs font-medium text-slate-300 hover:text-white transition-all`,
                      children: [
                        (0, B.jsx)(be, {
                          className: `w-3.5 h-3.5 text-emerald-400`,
                        }),
                        (0, B.jsx)(`span`, { children: `واتساب:` }),
                        (0, B.jsx)(`span`, {
                          dir: `ltr`,
                          className: `font-mono text-emerald-300`,
                          children: content.brand.whatsappNumber,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, B.jsx)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-300`,
              children: content.footer.links.map((t) =>
                (0, B.jsx)(
                  `a`,
                  {
                    href: `#${t.key}`,
                    onClick: (n) => {
                      (n.preventDefault(), e(t.key));
                    },
                    className: `hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded px-1 py-0.5`,
                    children: t.label,
                  },
                  t.key,
                ),
              ),
            }),
          ],
        }),
        (0, B.jsx)(`div`, {
          className: `pt-8 text-center text-sm text-slate-400`,
          children: content.footer.copyright,
        }),
      ],
    }),
  });
}
function ProjectModal({ isOpen: e, onClose: t }) {
  let [n, r] = (0, w.useState)(content.projectModal.projectTypes[0]),
    [i, a] = (0, w.useState)([`شام كاش`, `سيرياتيل كاش`, `USDT`]),
    [o, s] = (0, w.useState)(``),
    [c, l] = (0, w.useState)(``),
    [u, d] = (0, w.useState)(!1),
    [f, p] = (0, w.useState)(!1),
    [m, h] = (0, w.useState)(!1),
    [g, _] = (0, w.useState)(!1),
    v = (e) => {
      a((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]));
    },
    y = `مرحباً فريق ShadowX، أرغب ببناء مشروع جديد:
• نوع المشروع: ${n}
• اسم المتجر المقترح: ${o || `قيد التحديد`}
• بوابات الدفع المطلوبة: ${i.join(`، `) || `الكل`}
• معرف التواصل: ${c || `مباشر`}`,
    b = `${content.brand.whatsappUrl}?text=${encodeURIComponent(y)}`;
  return (0, B.jsx)(xl, {
    children:
      e &&
      (0, B.jsx)(`div`, {
        className: `fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-labelledby": `project-modal-title`,
        children: (0, B.jsxs)(Y.div, {
          initial: { opacity: 0, scale: 0.96, y: 10 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.96, y: 10 },
          transition: { duration: 0.18 },
          className: `relative w-full max-w-xl rounded-2xl bg-[#14141f] border border-white/15 p-6 sm:p-8 shadow-2xl text-right max-h-[90vh] overflow-y-auto`,
          children: [
            (0, B.jsxs)(`div`, {
              className: `flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]`,
              children: [
                (0, B.jsxs)(`div`, {
                  className: `flex items-center gap-2.5`,
                  children: [
                    (0, B.jsx)(Te, { className: `w-5 h-5 text-[#8b5cf6]` }),
                    (0, B.jsx)(`h3`, {
                      id: `project-modal-title`,
                      className: `font-display font-bold text-xl text-white`,
                      children: content.projectModal.title,
                    }),
                  ],
                }),
                (0, B.jsx)(`button`, {
                  type: `button`,
                  onClick: t,
                  "aria-label": `إغلاق النافذة`,
                  className: `w-9 h-9 rounded-2xl bg-white/[0.05] hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer`,
                  children: (0, B.jsx)(k, { className: `w-5 h-5` }),
                }),
              ],
            }),
            u
              ? (0, B.jsxs)(`div`, {
                  className: `mt-6 space-y-5`,
                  children: [
                    (0, B.jsxs)(`div`, {
                      className: `p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-sm leading-relaxed flex items-start gap-3`,
                      children: [
                        (0, B.jsx)(se, {
                          className: `w-5 h-5 text-emerald-400 shrink-0 mt-0.5`,
                        }),
                        (0, B.jsx)(`span`, {
                          children: content.projectModal.successMessage,
                        }),
                      ],
                    }),
                    (0, B.jsx)(`div`, {
                      className: `p-4 rounded-2xl bg-[#0b0b14] border border-white/10 text-xs sm:text-sm text-slate-200 whitespace-pre-line leading-relaxed`,
                      children: y,
                    }),
                    (0, B.jsxs)(`div`, {
                      className: `grid grid-cols-1 sm:grid-cols-2 gap-3`,
                      children: [
                        (0, B.jsxs)(Y.a, {
                          href: b,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          whileTap: { scale: 0.96 },
                          className: `py-3 px-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all`,
                          children: [
                            (0, B.jsx)(ye, {
                              className: `w-4 h-4 text-emerald-100`,
                            }),
                            (0, B.jsx)(`span`, {
                              children: `إرسال الطلب عبر واتساب`,
                            }),
                          ],
                        }),
                        (0, B.jsxs)(Y.a, {
                          href: content.brand.telegramUrl,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          whileTap: { scale: 0.96 },
                          className: `py-3 px-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-l from-[#3434d9] to-[#7c3aed] hover:from-[#3f3fe6] hover:to-[#8b5cf6] shadow-lg shadow-[#3434d9]/25 flex items-center justify-center gap-2 transition-all`,
                          children: [
                            (0, B.jsx)(Ce, {
                              className: `w-4 h-4 text-violet-100`,
                            }),
                            (0, B.jsx)(`span`, {
                              children: `فتح قناة تيليجرام`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`div`, {
                      className: `flex flex-col sm:flex-row items-center gap-3`,
                      children: [
                        (0, B.jsxs)(Y.button, {
                          type: `button`,
                          whileTap: { scale: 0.95 },
                          onClick: () => {
                            (navigator.clipboard.writeText(y),
                              p(!0),
                              setTimeout(() => p(!1), 2200));
                          },
                          className: `relative overflow-hidden w-full sm:w-auto flex-1 py-3 px-5 rounded-2xl font-bold text-sm text-white transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border ${f ? `bg-emerald-500/20 border-emerald-400/50 ring-4 ring-emerald-400/25` : `bg-white/[0.06] border-white/10 hover:bg-white/10`}`,
                          children: [
                            (0, B.jsx)(xl, {
                              children:
                                f &&
                                (0, B.jsx)(Y.span, {
                                  "aria-hidden": `true`,
                                  initial: { scale: 0.5, opacity: 0.75 },
                                  animate: { scale: 2.4, opacity: 0 },
                                  exit: { opacity: 0 },
                                  transition: { duration: 0.55 },
                                  className: `pointer-events-none absolute inset-0 rounded-2xl bg-emerald-300/20`,
                                }),
                            }),
                            (0, B.jsx)(xl, {
                              mode: `wait`,
                              initial: !1,
                              children: f
                                ? (0, B.jsxs)(
                                    Y.span,
                                    {
                                      initial: { scale: 0.5, opacity: 0 },
                                      animate: {
                                        scale: [1, 1.25, 1],
                                        opacity: 1,
                                      },
                                      exit: { scale: 0.5, opacity: 0 },
                                      transition: { duration: 0.22 },
                                      className: `inline-flex items-center gap-2`,
                                      children: [
                                        (0, B.jsx)(ae, {
                                          className: `w-4 h-4 text-emerald-300 stroke-[2.5]`,
                                        }),
                                        (0, B.jsx)(`span`, {
                                          children: `تم نسخ تفاصيل المشروع`,
                                        }),
                                      ],
                                    },
                                    `copied`,
                                  )
                                : (0, B.jsxs)(
                                    Y.span,
                                    {
                                      initial: { scale: 0.8, opacity: 0 },
                                      animate: { scale: 1, opacity: 1 },
                                      exit: { scale: 0.8, opacity: 0 },
                                      transition: { duration: 0.16 },
                                      className: `inline-flex items-center gap-2`,
                                      children: [
                                        (0, B.jsx)(de, {
                                          className: `w-4 h-4 text-violet-300`,
                                        }),
                                        (0, B.jsx)(`span`, {
                                          children: `نسخ ملخص المشروع`,
                                        }),
                                      ],
                                    },
                                    `copy`,
                                  ),
                            }),
                          ],
                        }),
                        (0, B.jsxs)(Y.a, {
                          href: content.brand.officialStoreUrl,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          whileTap: { scale: 0.95 },
                          onClick: () => {
                            (_(!0), setTimeout(() => _(!1), 600));
                          },
                          className: `w-full sm:w-auto py-3 px-5 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 border ${g ? `bg-violet-500/20 border-emerald-400/60 text-white ring-4 ring-emerald-400/25` : `text-slate-200 bg-white/[0.06] border-white/10 hover:bg-white/10 hover:border-violet-400/40`}`,
                          children: [
                            (0, B.jsx)(`span`, {
                              children: `زيارة shad-vip.store`,
                            }),
                            (0, B.jsx)(ne, {
                              className: `w-4 h-4 transition-all duration-200 ${g ? `text-emerald-400 scale-125 -translate-x-1` : `text-violet-400`}`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, B.jsx)(`button`, {
                      type: `button`,
                      onClick: () => d(!1),
                      className: `text-xs text-slate-400 hover:text-white underline cursor-pointer`,
                      children: `تعديل بيانات الطلب`,
                    }),
                  ],
                })
              : (0, B.jsxs)(`form`, {
                  onSubmit: (e) => {
                    (e.preventDefault(),
                      h(!0),
                      setTimeout(() => {
                        (h(!1), d(!0));
                      }, 280));
                  },
                  className: `mt-5 space-y-5`,
                  children: [
                    (0, B.jsx)(`p`, {
                      className: `text-sm text-slate-300 leading-relaxed`,
                      children: content.projectModal.subtitle,
                    }),
                    (0, B.jsxs)(`div`, {
                      children: [
                        (0, B.jsx)(`label`, {
                          className: `block text-sm font-bold text-slate-200 mb-2`,
                          children: `نوع النظام المطلوب:`,
                        }),
                        (0, B.jsx)(`div`, {
                          className: `grid grid-cols-1 gap-2`,
                          children: content.projectModal.projectTypes.map((e) =>
                            (0, B.jsxs)(
                              Y.button,
                              {
                                type: `button`,
                                whileTap: { scale: 0.985 },
                                onClick: () => r(e),
                                className: `w-full text-right px-4 py-3 rounded-2xl text-sm font-medium border transition-all cursor-pointer flex items-center justify-between ${n === e ? `bg-[#3434d9]/25 border-[#8b5cf6] text-white` : `bg-[#0b0b14]/60 border-white/[0.08] text-slate-300 hover:border-white/20`}`,
                                children: [
                                  (0, B.jsx)(`span`, { children: e }),
                                  n === e &&
                                    (0, B.jsx)(Y.span, {
                                      initial: { scale: 0.5, opacity: 0 },
                                      animate: { scale: 1, opacity: 1 },
                                      transition: { duration: 0.16 },
                                      children: (0, B.jsx)(se, {
                                        className: `w-4 h-4 text-emerald-400 shrink-0`,
                                      }),
                                    }),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`div`, {
                      children: [
                        (0, B.jsx)(`label`, {
                          className: `block text-sm font-bold text-slate-200 mb-2`,
                          children: `بوابات الدفع التلقائي المطلوبة:`,
                        }),
                        (0, B.jsx)(`div`, {
                          className: `flex flex-wrap gap-2`,
                          children: content.projectModal.paymentOptions.map(
                            (e) => {
                              let t = i.includes(e);
                              return (0, B.jsx)(
                                Y.button,
                                {
                                  type: `button`,
                                  whileTap: { scale: 0.93 },
                                  onClick: () => v(e),
                                  className: `px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${t ? `bg-[#3434d9] border-[#8b5cf6] text-white shadow-sm shadow-[#3434d9]/40` : `bg-[#0b0b14]/60 border-white/[0.08] text-slate-400 hover:text-white`}`,
                                  children: e,
                                },
                                e,
                              );
                            },
                          ),
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`div`, {
                      className: `grid grid-cols-1 sm:grid-cols-2 gap-4`,
                      children: [
                        (0, B.jsxs)(`div`, {
                          children: [
                            (0, B.jsx)(`label`, {
                              htmlFor: `store-name-input`,
                              className: `block text-xs font-bold text-slate-300 mb-1.5`,
                              children: `اسم المتجر أو المشروع (اختياري)`,
                            }),
                            (0, B.jsx)(`input`, {
                              id: `store-name-input`,
                              type: `text`,
                              value: o,
                              onChange: (e) => s(e.target.value),
                              placeholder: `مثال: متجر الشحن السريع`,
                              className: `w-full px-4 py-2.5 rounded-2xl bg-[#0b0b14] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#8b5cf6]`,
                            }),
                          ],
                        }),
                        (0, B.jsxs)(`div`, {
                          children: [
                            (0, B.jsx)(`label`, {
                              htmlFor: `telegram-handle-input`,
                              className: `block text-xs font-bold text-slate-300 mb-1.5`,
                              children: `معرّف تيليجرام أو رقم التواصل`,
                            }),
                            (0, B.jsx)(`input`, {
                              id: `telegram-handle-input`,
                              type: `text`,
                              required: !0,
                              value: c,
                              onChange: (e) => l(e.target.value),
                              placeholder: `اكتب معرّف تيليجرام أو رقمك`,
                              className: `w-full px-4 py-2.5 rounded-2xl bg-[#0b0b14] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#8b5cf6]`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, B.jsxs)(Y.button, {
                      type: `submit`,
                      whileTap: { scale: 0.96 },
                      className: `relative overflow-hidden w-full py-3.5 px-6 rounded-2xl font-display font-bold text-base text-white bg-gradient-to-l from-[#3434d9] to-[#7c3aed] hover:from-[#3e3ee8] hover:to-[#8b5cf6] shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2.5 ${m ? `ring-4 ring-emerald-400/40 shadow-emerald-500/30` : `shadow-[#3434d9]/30`}`,
                      children: [
                        (0, B.jsx)(xl, {
                          children:
                            m &&
                            (0, B.jsx)(Y.span, {
                              "aria-hidden": `true`,
                              initial: { scale: 0.6, opacity: 0.7 },
                              animate: { scale: 2.2, opacity: 0 },
                              exit: { opacity: 0 },
                              transition: { duration: 0.35 },
                              className: `pointer-events-none absolute inset-0 rounded-2xl bg-emerald-400/25`,
                            }),
                        }),
                        (0, B.jsx)(Ce, {
                          className: `w-4 h-4 transition-all duration-200 ${m ? `text-emerald-300 scale-125 -translate-x-1 -translate-y-0.5` : `text-white`}`,
                        }),
                        (0, B.jsx)(`span`, {
                          children: content.projectModal.submitButton,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`div`, {
                      className: `pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-t border-white/[0.06]`,
                      children: [
                        (0, B.jsx)(`span`, {
                          children: `أو تواصل معنا مباشرة:`,
                        }),
                        (0, B.jsxs)(`div`, {
                          className: `flex items-center gap-3`,
                          children: [
                            (0, B.jsxs)(`a`, {
                              href: content.brand.telegramUrl,
                              target: `_blank`,
                              rel: `noopener noreferrer`,
                              className: `inline-flex items-center gap-1 text-violet-300 hover:text-white transition-colors`,
                              children: [
                                (0, B.jsx)(Ce, { className: `w-3.5 h-3.5` }),
                                (0, B.jsx)(`span`, { children: `تيليجرام` }),
                              ],
                            }),
                            (0, B.jsx)(`span`, {
                              className: `text-white/20`,
                              children: `|`,
                            }),
                            (0, B.jsxs)(`a`, {
                              href: content.brand.whatsappUrl,
                              target: `_blank`,
                              rel: `noopener noreferrer`,
                              className: `inline-flex items-center gap-1 text-emerald-300 hover:text-white transition-colors`,
                              children: [
                                (0, B.jsx)(ye, { className: `w-3.5 h-3.5` }),
                                (0, B.jsx)(`span`, {
                                  dir: `ltr`,
                                  children: content.brand.whatsappNumber,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        }),
      }),
  });
}
function InfoModal({ modalKey: e, onClose: t, onOpenProjectModal: n }) {
  let [r, i] = (0, w.useState)(!1),
    a = e ? content.footerModals[e] : void 0;
  return (0, B.jsx)(xl, {
    children:
      a &&
      (0, B.jsx)(`div`, {
        className: `fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-labelledby": `footer-info-title`,
        children: (0, B.jsxs)(Y.div, {
          initial: { opacity: 0, scale: 0.96, y: 10 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.96, y: 10 },
          transition: { duration: 0.18 },
          className: `relative w-full max-w-lg rounded-2xl bg-[#14141f] border border-white/15 p-6 sm:p-8 shadow-2xl text-right`,
          children: [
            (0, B.jsxs)(`div`, {
              className: `flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]`,
              children: [
                (0, B.jsx)(`h3`, {
                  id: `footer-info-title`,
                  className: `font-display font-bold text-xl text-white`,
                  children: a.title,
                }),
                (0, B.jsx)(`button`, {
                  type: `button`,
                  onClick: t,
                  "aria-label": `إغلاق النافذة`,
                  className: `w-9 h-9 rounded-2xl bg-white/[0.05] hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer`,
                  children: (0, B.jsx)(k, { className: `w-5 h-5` }),
                }),
              ],
            }),
            (0, B.jsx)(`p`, {
              className: `mt-4 text-sm text-violet-300 font-medium`,
              children: a.subtitle,
            }),
            (0, B.jsx)(`ul`, {
              className: `mt-5 space-y-3`,
              children: a.points.map((e, t) =>
                (0, B.jsxs)(
                  `li`,
                  {
                    className: `flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed`,
                    children: [
                      (0, B.jsx)(se, {
                        className: `w-5 h-5 text-[#8b5cf6] shrink-0 mt-0.5`,
                      }),
                      (0, B.jsx)(`span`, { children: e }),
                    ],
                  },
                  t,
                ),
              ),
            }),
            (0, B.jsxs)(`div`, {
              className: `mt-7 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3`,
              children: [
                (0, B.jsxs)(Y.button, {
                  type: `button`,
                  whileTap: { scale: 0.95 },
                  onClick: () => {
                    (i(!0),
                      setTimeout(() => {
                        (i(!1), t(), n());
                      }, 240));
                  },
                  className: `relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-l from-[#3434d9] to-[#7c3aed] transition-all cursor-pointer ${r ? `ring-4 ring-emerald-400/40 shadow-lg shadow-emerald-500/30` : ``}`,
                  children: [
                    (0, B.jsx)(Se, {
                      className: `w-4 h-4 transition-all duration-200 ${r ? `text-emerald-300 scale-125 -translate-y-0.5` : `text-violet-200`}`,
                    }),
                    (0, B.jsx)(`span`, { children: `ابدأ مشروعك الآن` }),
                  ],
                }),
                (0, B.jsx)(Y.button, {
                  type: `button`,
                  whileTap: { scale: 0.95 },
                  onClick: t,
                  className: `px-4 py-2.5 rounded-2xl text-sm font-medium text-slate-300 hover:text-white bg-white/[0.05] cursor-pointer`,
                  children: `إغلاق`,
                }),
              ],
            }),
          ],
        }),
      }),
  });
}
function LoadingScreen() {
  let [e, t] = (0, w.useState)(!1);
  return (0, B.jsxs)(
    Y.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0, scale: 0.98, filter: `blur(6px)` },
      transition: { duration: 0.35, ease: `easeInOut` },
      role: `status`,
      "aria-live": `polite`,
      "aria-label": `جاري تحميل موقع ShadowX`,
      className: `relative z-10 flex-1 min-h-[75vh] flex flex-col items-center justify-center px-4 py-16 overflow-hidden`,
      children: [
        (0, B.jsx)(Y.div, {
          "aria-hidden": `true`,
          animate: { scale: [1, 1.22, 1], opacity: [0.35, 0.65, 0.35] },
          transition: { duration: 2.4, repeat: 1 / 0, ease: `easeInOut` },
          className: `pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#3434d9]/40 via-[#7c3aed]/30 to-transparent blur-[95px]`,
        }),
        (0, B.jsxs)(`div`, {
          className: `relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 mb-8`,
          children: [
            (0, B.jsx)(Y.div, {
              "aria-hidden": `true`,
              animate: { rotate: 360 },
              transition: { duration: 2.6, repeat: 1 / 0, ease: `linear` },
              className: `absolute inset-0 rounded-full p-[2px]`,
              style: {
                background: `conic-gradient(from 0deg, transparent 0%, rgba(52,52,217,0.2) 25%, #8b5cf6 65%, #c084fc 85%, transparent 100%)`,
              },
              children: (0, B.jsx)(`div`, {
                className: `w-full h-full rounded-full bg-[#0b0b14]`,
              }),
            }),
            (0, B.jsx)(Y.div, {
              "aria-hidden": `true`,
              animate: { rotate: -360 },
              transition: { duration: 3.4, repeat: 1 / 0, ease: `linear` },
              className: `absolute -inset-2 rounded-full opacity-75 blur-md pointer-events-none`,
              style: {
                background: `conic-gradient(from 180deg, transparent 0%, rgba(139,92,246,0.45) 50%, rgba(52,52,217,0.55) 85%, transparent 100%)`,
              },
            }),
            (0, B.jsx)(Y.div, {
              "aria-hidden": `true`,
              animate: { rotate: -360 },
              transition: { duration: 8, repeat: 1 / 0, ease: `linear` },
              className: `absolute inset-3 rounded-full border border-dashed border-violet-400/35`,
            }),
            (0, B.jsx)(Y.div, {
              animate: { scale: [0.95, 1.06, 0.95] },
              transition: { duration: 1.8, repeat: 1 / 0, ease: `easeInOut` },
              className: `relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#14141f] via-[#1c1c32] to-[#0b0b14] border border-violet-500/30 shadow-[0_0_40px_rgba(52,52,217,0.45)] flex items-center justify-center overflow-hidden`,
              children: e
                ? (0, B.jsx)(`span`, {
                    dir: `ltr`,
                    className: `font-display font-extrabold text-3xl text-white tracking-tight`,
                    children: `SX`,
                  })
                : (0, B.jsx)(`img`, {
                    src: content.brand.emblemLogo,
                    alt: `شعار ShadowX`,
                    referrerPolicy: `no-referrer`,
                    onError: () => t(!0),
                    className: `w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_0_14px_rgba(139,92,246,0.65)]`,
                  }),
            }),
          ],
        }),
        (0, B.jsxs)(Y.div, {
          animate: { opacity: [0.7, 1, 0.7], scale: [0.98, 1.02, 0.98] },
          transition: { duration: 1.8, repeat: 1 / 0, ease: `easeInOut` },
          className: `text-center`,
          children: [
            (0, B.jsxs)(`div`, {
              dir: `ltr`,
              className: `font-display font-extrabold text-3xl sm:text-4xl tracking-wider text-white drop-shadow-[0_0_20px_rgba(139,92,246,0.45)]`,
              children: [
                `Sʜᴀᴅᴏᴡ`,
                (0, B.jsx)(`span`, {
                  className: `bg-gradient-to-tr from-[#3434d9] via-[#8b5cf6] to-[#c084fc] bg-clip-text text-transparent`,
                  children: `𝐗`,
                }),
              ],
            }),
            (0, B.jsx)(`p`, {
              className: `mt-2.5 text-xs sm:text-sm font-medium text-violet-300/80`,
              children: content.hero.badge,
            }),
          ],
        }),
        (0, B.jsx)(`div`, {
          className: `mt-6 w-44 sm:w-56 h-1 rounded-full bg-white/[0.06] overflow-hidden relative`,
          children: (0, B.jsx)(Y.div, {
            initial: { x: `100%` },
            animate: { x: `-100%` },
            transition: { duration: 1.1, repeat: 1 / 0, ease: `easeInOut` },
            className: `w-2/3 h-full rounded-full bg-gradient-to-l from-transparent via-[#8b5cf6] to-transparent shadow-[0_0_12px_#8b5cf6]`,
          }),
        }),
      ],
    },
    `shadowx-brand-loader`,
  );
}
var If = [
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
  Lf = [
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
function Rf() {
  return (0, B.jsxs)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-none fixed inset-0 z-0 overflow-hidden select-none`,
    children: [
      (0, B.jsx)(`div`, {
        className: `absolute inset-0 bg-architectural-grid opacity-75`,
      }),
      (0, B.jsx)(`div`, {
        className: `absolute inset-0 bg-dot-matrix opacity-45`,
      }),
      (0, B.jsx)(`div`, {
        className: `
        absolute -top-28 -right-28 w-72 sm:w-96 h-72 sm:h-96 rounded-full
        bg-gradient-to-br from-[#3434d9]/16 via-[#8b5cf6]/10 to-transparent blur-3xl
      `,
      }),
      (0, B.jsx)(`div`, {
        className: `
        absolute top-[42%] -left-28 w-72 sm:w-96 h-72 sm:h-96 rounded-full
        bg-gradient-to-tr from-[#6d28d9]/14 via-[#3434d9]/10 to-transparent blur-3xl
      `,
      }),
      (0, B.jsxs)(`svg`, {
        className: `hidden sm:block absolute inset-0 w-full h-full opacity-25`,
        viewBox: `0 0 1440 900`,
        fill: `none`,
        preserveAspectRatio: `xMidYMid slice`,
        children: [
          (0, B.jsxs)(`defs`, {
            children: [
              (0, B.jsxs)(`linearGradient`, {
                id: `shadowx-line-grad-1`,
                x1: `0%`,
                y1: `0%`,
                x2: `100%`,
                y2: `100%`,
                children: [
                  (0, B.jsx)(`stop`, {
                    offset: `0%`,
                    stopColor: `#3434d9`,
                    stopOpacity: `0`,
                  }),
                  (0, B.jsx)(`stop`, {
                    offset: `50%`,
                    stopColor: `#8b5cf6`,
                    stopOpacity: `0.55`,
                  }),
                  (0, B.jsx)(`stop`, {
                    offset: `100%`,
                    stopColor: `#3434d9`,
                    stopOpacity: `0`,
                  }),
                ],
              }),
              (0, B.jsxs)(`linearGradient`, {
                id: `shadowx-line-grad-2`,
                x1: `100%`,
                y1: `0%`,
                x2: `0%`,
                y2: `100%`,
                children: [
                  (0, B.jsx)(`stop`, {
                    offset: `0%`,
                    stopColor: `#8b5cf6`,
                    stopOpacity: `0`,
                  }),
                  (0, B.jsx)(`stop`, {
                    offset: `50%`,
                    stopColor: `#3434d9`,
                    stopOpacity: `0.45`,
                  }),
                  (0, B.jsx)(`stop`, {
                    offset: `100%`,
                    stopColor: `#8b5cf6`,
                    stopOpacity: `0`,
                  }),
                ],
              }),
            ],
          }),
          (0, B.jsx)(`path`, {
            d: `M-100 190 C 320 50, 580 350, 1020 150 C 1240 60, 1400 230, 1560 130`,
            stroke: `url(#shadowx-line-grad-1)`,
            strokeWidth: `1.2`,
            strokeDasharray: `8 8`,
          }),
          (0, B.jsx)(`path`, {
            d: `M-80 670 C 340 500, 760 830, 1140 600 C 1310 510, 1420 680, 1540 580`,
            stroke: `url(#shadowx-line-grad-2)`,
            strokeWidth: `1.2`,
            strokeDasharray: `10 10`,
          }),
        ],
      }),
      Lf.map((e) =>
        (0, B.jsxs)(
          Y.div,
          {
            style: { top: e.top, left: e.left, right: e.right },
            animate: { y: [0, -12, 0] },
            transition: {
              duration: e.floatDuration,
              delay: e.delay,
              repeat: 1 / 0,
              ease: `easeInOut`,
            },
            className: `absolute ${e.size} flex items-center justify-center opacity-20 sm:opacity-30 will-change-transform`,
            children: [
              e.type === `hexagon` &&
                (0, B.jsxs)(Y.svg, {
                  viewBox: `0 0 100 100`,
                  className: `w-full h-full overflow-visible`,
                  animate: { rotate: 360 },
                  transition: {
                    duration: e.duration,
                    repeat: 1 / 0,
                    ease: `linear`,
                  },
                  children: [
                    (0, B.jsx)(`polygon`, {
                      points: `50,8 88,30 88,70 50,92 12,70 12,30`,
                      fill: `none`,
                      stroke: `#8b5cf6`,
                      strokeWidth: `2`,
                      strokeOpacity: `0.65`,
                    }),
                    (0, B.jsx)(`circle`, {
                      cx: `50`,
                      cy: `50`,
                      r: `4`,
                      fill: `#a855f7`,
                      fillOpacity: `0.6`,
                    }),
                  ],
                }),
              e.type === `orbit-ring` &&
                (0, B.jsxs)(`div`, {
                  className: `relative w-full h-full flex items-center justify-center`,
                  children: [
                    (0, B.jsx)(Y.div, {
                      animate: { rotate: 360 },
                      transition: {
                        duration: e.duration,
                        repeat: 1 / 0,
                        ease: `linear`,
                      },
                      className: `absolute inset-0 rounded-full border border-dashed border-violet-400/50`,
                    }),
                    (0, B.jsx)(`div`, {
                      className: `w-1.5 h-1.5 rounded-full bg-violet-400/70`,
                    }),
                  ],
                }),
              e.type === `diamond` &&
                (0, B.jsx)(Y.div, {
                  animate: { rotate: [45, 405] },
                  transition: {
                    duration: e.duration,
                    repeat: 1 / 0,
                    ease: `linear`,
                  },
                  className: `w-4/5 h-4/5 rounded-md border border-violet-400/50 bg-[#3434d9]/10`,
                }),
            ],
          },
          e.id,
        ),
      ),
      (0, B.jsx)(`div`, {
        className: `hidden md:block`,
        children: If.map((e, t) =>
          (0, B.jsx)(
            Y.div,
            {
              style: { top: e.top, left: e.left, right: e.right },
              animate: { y: [0, -10, 0], opacity: [0.22, 0.4, 0.22] },
              transition: {
                duration: e.duration,
                delay: e.delay,
                repeat: 1 / 0,
                ease: `easeInOut`,
              },
              className: `absolute px-2 py-0.5 rounded-lg bg-[#14141f]/60 border border-violet-400/20 text-[10px] font-mono font-medium text-violet-300/75 tracking-wider will-change-transform`,
              children: (0, B.jsx)(`span`, { dir: `ltr`, children: e.label }),
            },
            t,
          ),
        ),
      }),
    ],
  });
}
function App() {
  let [e, t] = (0, w.useState)(!1),
    [n, r] = (0, w.useState)(null),
    [i, a] = (0, w.useState)(!0);
  return (
    (0, w.useEffect)(() => {
      let e = setTimeout(() => {
        a(!1);
      }, 950);
      return () => clearTimeout(e);
    }, []),
    (0, B.jsxs)(`div`, {
      dir: `rtl`,
      className: `relative min-h-screen bg-[#0b0b14] text-slate-100 flex flex-col isolate`,
      children: [
        (0, B.jsx)(Background, {}),
        (0, B.jsx)(Rf, {}),
        (0, B.jsx)(Navbar, { onOpenProjectModal: () => t(!0) }),
        (0, B.jsx)(xl, {
          mode: `wait`,
          children: i
            ? (0, B.jsx)(LoadingScreen, {})
            : (0, B.jsxs)(
                Y.main,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.35 },
                  className: `relative z-10 flex-1`,
                  children: [
                    (0, B.jsx)(Hero, { onOpenProjectModal: () => t(!0) }),
                    (0, B.jsx)(Features, {}),
                    (0, B.jsx)(Process, {}),
                    (0, B.jsx)(Payments, {}),
                    (0, B.jsx)(FAQ, {}),
                    (0, B.jsx)(ProjectCTA, { onOpenProjectModal: () => t(!0) }),
                  ],
                },
                `main-content`,
              ),
        }),
        (0, B.jsx)(`div`, {
          className: `relative z-10`,
          children: (0, B.jsx)(Footer, { onOpenInfoModal: (e) => r(e) }),
        }),
        (0, B.jsx)(ProjectModal, { isOpen: e, onClose: () => t(!1) }),
        (0, B.jsx)(InfoModal, {
          modalKey: n,
          onClose: () => r(null),
          onOpenProjectModal: () => t(!0),
        }),
      ],
    })
  );
}
(0, uf.createRoot)(document.getElementById(`root`)).render((0, B.jsx)(App, {}));
