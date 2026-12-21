const ns = "http://www.w3.org/2000/svg";
function draw(parent, tag, attrs, text) {
  const n = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text != null) n.textContent = text;
  parent.append(n);
  return n;
}
function canvas(box, w, h) {
  box.replaceChildren();
  return draw(box, "svg", {
    viewBox: "0 0 " + w + " " + h,
    class: "graph",
    preserveAspectRatio: "none",
    "aria-hidden": true,
  });
}
export function startOfPeriod(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return +d.setDate(d.getDate() - days + 1);
}
const dayIndex = (d) =>
  Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
export function charts(rows, days) {
  const today = dayIndex(new Date());
  const count = days === 1 ? 8 : days === 365 ? 12 : days;
  const buckets = Array.from({ length: count }, () => ({
    all: 0,
    active: 0,
    done: 0,
    new: 0,
  }));
  const hours = Array.from({ length: 6 }, () => Array(7).fill(0));
  const selected = [];
  for (const row of rows) {
    const date = new Date(row.created);
    const age = today - dayIndex(date);
    if (age < 0) continue;
    if (age < 7) hours[Math.floor(date.getHours() / 4)][6 - age]++;
    if (age >= days) continue;
    selected.push(row);
    const index =
      days === 1
        ? Math.floor(date.getHours() / 3)
        : Math.floor(((days - age - 1) * count) / days);
    buckets[index].all++;
    buckets[index][row.status]++;
  }
  const totals = (key) => buckets.reduce((s, b) => s + b[key], 0);
  document.querySelectorAll("#stats button").forEach((button, i) => {
    const key = button.dataset.filter || "all";
    button.querySelector("strong").textContent = totals(key);
    const svg = canvas(button.querySelector(".spark"), 300, 40);
    const max = Math.max(1, ...buckets.map((b) => b[key]));
    const step = 300 / count;
    buckets.forEach((b, j) => {
      const height = 3 + (35 * b[key]) / max;
      draw(svg, "rect", {
        x: step * j + 1,
        y: 39 - height,
        rx: 3,
        width: step - 3,
        height,
        fill: ["var(--hot)", "var(--accent)", "var(--green)"][i],
        opacity: b[key] ? 1 : 0.38,
      });
    });
  });
  const plot = document.getElementById("plot");
  const width = Math.max(250, plot.clientWidth);
  const svg = canvas(plot, width, 220);
  const max = Math.max(
    4,
    4 * Math.ceil(Math.max(...buckets.map((b) => b.all)) / 4),
  );
  const x = (i) => 28 + ((width - 40) * i) / (count - 1);
  const y = (n) => 186 - (172 * n) / max;
  for (let i = 0; i <= 4; i++) {
    const n = (i * max) / 4;
    draw(svg, "line", {
      x1: 26,
      x2: width - 5,
      y1: y(n),
      y2: y(n),
      stroke: "var(--line)",
    });
    draw(
      svg,
      "text",
      {
        x: 18,
        y: y(n) + 4,
        fill: "var(--muted)",
        "font-size": 11,
        direction: "ltr",
        "text-anchor": "end",
      },
      n,
    );
  }
  const labels = buckets.map((b, i) => {
    const d = new Date();
    d.setDate(d.getDate() - days + 1 + Math.floor((i * days) / count));
    return days === 1
      ? String(i * 3) + ":00"
      : d.getDate() + "/" + (d.getMonth() + 1);
  });
  const ticks = Math.min(count, Math.floor(width / 49));
  for (let j = 0; j < ticks; j++) {
    const i = Math.round((j * (count - 1)) / (ticks - 1));
    draw(
      svg,
      "text",
      {
        x: x(i),
        y: 209,
        fill: "var(--muted)",
        "font-size": 11,
        "text-anchor": "middle",
        direction: "ltr",
      },
      labels[i],
    );
  }
  for (const key of ["all", "done"]) {
    const color = key === "all" ? "var(--hot)" : "var(--green)";
    const points = buckets.map((b, i) => x(i) + "," + y(b[key])).join(" ");
    if (key === "all")
      draw(svg, "polygon", {
        points: x(0) + ",186 " + points + " " + x(count - 1) + ",186",
        fill: color,
        opacity: 0.12,
      });
    draw(svg, "polyline", {
      points,
      stroke: color,
      "stroke-width": 2.6,
      "stroke-dasharray": key === "done" ? "4 5" : "none",
    });
  }
  buckets.forEach((b, i) => {
    const rect = draw(svg, "rect", {
      x: x(i) - (width - 40) / (count - 1) / 2,
      y: 0,
      width: (width - 40) / (count - 1),
      height: 190,
      fill: "transparent",
    });
    draw(
      rect,
      "title",
      {},
      labels[i] + " • الطلبات " + b.all + " • المكتملة " + b.done,
    );
  });
  plot.setAttribute(
    "aria-label",
    "الطلبات حسب الفترة " + buckets.map((b) => b.all).join("، "),
  );
  const heat = document.getElementById("heat"),
    cell = document.getElementById("cell");
  heat.replaceChildren();
  const names = ["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"];
  const add = (tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    heat.append(el);
    return el;
  };
  const day = (i) => names[(new Date().getDay() + 1 + i) % 7];
  for (let i = 0; i < 7; i++) add("span", day(i));
  add("span", "");
  const peak = Math.max(1, ...hours.flat());
  hours.forEach((line, h) => {
    line.forEach((n, i) => {
      const b = add("button", ""),
        title =
          day(i) +
          " · " +
          h * 4 +
          ":00 – " +
          (h + 1) * 4 +
          ":00 · الطلبات " +
          n;
      b.title = title;
      b.setAttribute("aria-label", title);
      b.className = "level" + Math.ceil((n * 4) / peak);
      b.onclick = b.onfocus = b.onmouseenter = () => (cell.textContent = title);
    });
    add("span", String(h * 4).padStart(2, "0") + ":00");
  });
  return selected;
}
