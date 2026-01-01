const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
//const baseSound = document.getElementById("fireworkSound");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Resize canvas
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Unlock audio once (browser policy)
window.addEventListener(
  "click",
  () => {
    baseSound.play().then(() => {
      baseSound.pause();
      baseSound.currentTime = 0;
    }).catch(() => {});
  },
  { once: true }
);

// Firework class
class Firework {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.particles = [];
    this.colors = ["#ffcc00", "#ff6600", "#ff3366", "#33ccff", "#ffffff"];

    for (let i = 0; i < 60; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 5 + 2,
        radius: 2,
        alpha: 1,
        color: this.colors[Math.floor(Math.random() * this.colors.length)]
      });
    }
  }

  update() {
    this.particles.forEach(p => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.alpha -= 0.02;
    });

    this.particles = this.particles.filter(p => p.alpha > 0);
  }

  draw() {
    this.particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
}

// Fireworks array
let fireworks = [];

// ✅ Play FULL sound (no cutting)
function playSound() {
  const sound = baseSound.cloneNode();
  sound.volume = 0.4;
  sound.play().catch(() => {});
}

// Animation loop
function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach(f => {
    f.update();
    f.draw();
  });

  fireworks = fireworks.filter(f => f.particles.length > 0);
  requestAnimationFrame(animate);
}

// Auto fireworks
setInterval(() => {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.6;
  fireworks.push(new Firework(x, y));
  playSound();
}, 800);

// Click fireworks
canvas.addEventListener("click", e => {
  fireworks.push(new Firework(e.clientX, e.clientY));
  playSound();
});

// Start animation
animate();
