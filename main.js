// A small, made-up version of a "change prices by typing" tool.
const start = { rose: 499, plum: 649, kajal: 249, serum: 799 };
const price = { ...start };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const you = document.querySelector(".you");
const bot = document.querySelector(".bot");
const chips = [...document.querySelectorAll(".chips button")];
const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));

const requests = [
  () => ({ rose: Math.round(start.rose * 0.9), plum: Math.round(start.plum * 0.9) }),
  () => ({ kajal: 199 }),
  () => ({ ...start }),
];

function show(id, next) {
  const row = document.querySelector(`[data-id="${id}"]`);
  const changed = next !== start[id];
  price[id] = next;
  row.classList.toggle("changed", changed);
  row.querySelector(".old").textContent = changed ? `₹${start[id]}` : "";
  row.querySelector(".pr").textContent = `₹${next}`;
}

async function ask(i, byHand = true) {
  chips.forEach((c) => (c.disabled = true));
  bot.hidden = true;
  you.hidden = false;
  const text = chips[i].dataset.say;
  if (calm) you.textContent = text;
  else for (let n = 1; n <= text.length; n++) {
    you.textContent = text.slice(0, n);
    await wait(22);
  }
  await wait(350);
  const edits = Object.entries(requests[i]()).filter(([id, p]) => price[id] !== p);
  for (const [id, p] of edits) {
    show(id, p);
    await wait(140);
  }
  const n = edits.length;
  bot.textContent = n ? `Done. ${n} ${n === 1 ? "price" : "prices"} changed.` : "Already done. Nothing to change.";
  bot.hidden = false;
  chips.forEach((c) => (c.disabled = false));
  if (byHand) chips[i].focus({ preventScroll: true });
}

chips.forEach((chip, i) => chip.addEventListener("click", () => ask(i)));

// Play the first request once, unless the visitor prefers less motion or got there first.
if (!calm) setTimeout(() => { if (you.hidden) ask(0, false); }, 1400);
