const el = document.getElementById("homeGreeting");
const lines = [
  "No one is coming...",
  "You will be forgotten...",
  "The algorithm knows you...",
  "You are not special...",
  "Silence is the only truth...",
];
let lineIdx = 0,
  charIdx = 0,
  deleting = false;

function tick() {
  const current = lines[lineIdx];

  if (!deleting) {
    el.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tick, 2200);
      return;
    }
    setTimeout(tick, 80);
  } else {
    el.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      lineIdx = (lineIdx + 1) % lines.length;
      setTimeout(tick, 600);
      return;
    }
    setTimeout(tick, 40);
  }
}

tick();
