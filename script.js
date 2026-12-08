function editLinks(twitter = "https://x.com/LargeLunchModel", pumpFun = "https://pump.fun/coin/EwRU4qYLy5caVDTJ8uzaBn9WgkGhUAew4fSji1tFpump") {
  document.querySelectorAll('[data-link="twitter"]').forEach(link => { link.href = twitter; });
  document.querySelectorAll('[data-link="pump"]').forEach(link => { link.href = pumpFun; });
}
editLinks();

const field = document.getElementById("flying-food");
const toggle = document.getElementById("motion-toggle");
const notice = document.getElementById("notice");
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
const sprites = [];
let paused = preference.matches;
let previousTime = 0;
let noticeTimer;
const reactions = [
  "he saw you touch his food.",
  "that was supposed to last until thursday.",
  "he has asked for another table. to eat.",
  "the napkin is part of the meal now.",
  "please do not stand between him and the dataset.",
  "there used to be a research team here."
];

function addFood(source, extra = false) {
  const image = document.createElement("img");
  image.src = source;
  image.alt = "";
  image.className = "drifter";
  const size = Math.min(innerWidth < 600 ? 72 : 115, innerWidth * .2);
  image.style.width = size + "px";
  image.style.height = size + "px";
  field.appendChild(image);
  const angle = Math.random() * Math.PI * 2;
  const speed = extra ? 240 : 55 + Math.random() * 55;
  const sprite = {
    image, size,
    x: Math.random() * Math.max(0, innerWidth - size),
    y: Math.random() * Math.max(0, innerHeight - size),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    angle: Math.random() * 360,
    spin: (Math.random() - .5) * 35
  };
  sprites.push(sprite);
  image.style.transform = `translate(${sprite.x}px, ${sprite.y}px) rotate(${sprite.angle}deg)`;
  if (extra) setTimeout(() => {
    const index = sprites.indexOf(sprite);
    if (index !== -1) sprites.splice(index, 1);
    image.remove();
  }, 14000);
}

function animate(time) {
  const delta = Math.min((time - previousTime) / 1000 || 0, .04);
  previousTime = time;
  if (!paused && !document.hidden) {
    for (const sprite of sprites) {
      const right = Math.max(0, innerWidth - sprite.size);
      const bottom = Math.max(0, innerHeight - sprite.size);
      sprite.x += sprite.vx * delta;
      sprite.y += sprite.vy * delta;
      if (sprite.x <= 0 || sprite.x >= right) {
        sprite.vx = sprite.x <= 0 ? Math.abs(sprite.vx) : -Math.abs(sprite.vx);
        sprite.x = Math.max(0, Math.min(right, sprite.x));
        sprite.spin *= -1;
      }
      if (sprite.y <= 0 || sprite.y >= bottom) {
        sprite.vy = sprite.y <= 0 ? Math.abs(sprite.vy) : -Math.abs(sprite.vy);
        sprite.y = Math.max(0, Math.min(bottom, sprite.y));
        sprite.spin *= -1;
      }
      sprite.angle += sprite.spin * delta;
      sprite.image.style.transform = `translate(${sprite.x}px, ${sprite.y}px) rotate(${sprite.angle}deg)`;
    }
  }
  requestAnimationFrame(animate);
}

function updateMotion() {
  toggle.textContent = paused ? "release the food" : "stop the food";
  toggle.setAttribute("aria-pressed", String(paused));
  field.hidden = paused;
  document.body.classList.toggle("motion-paused", paused);
}

for (let index = 1; index <= 7; index++) addFood(`assets/${index}.png`);
requestAnimationFrame(animate);
toggle.addEventListener("click", () => { paused = !paused; updateMotion(); });
preference.addEventListener("change", event => { paused = event.matches; updateMotion(); });
document.querySelectorAll(".food-item").forEach(item => {
  item.addEventListener("click", () => {
    if (!paused && sprites.length < 20) addFood(item.querySelector("img").getAttribute("src"), true);
    notice.textContent = reactions[Math.floor(Math.random() * reactions.length)];
    notice.classList.add("visible");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove("visible"), 3000);
  });
});
updateMotion();
