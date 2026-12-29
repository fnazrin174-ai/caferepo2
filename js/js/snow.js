const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let width, height, flakes;

function initSnow() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  flakes = Array.from({ length: 90 }, () => ({
    x: Math.random() * width, y: Math.random() * height, r: Math.random() * 2.8 + 1.1,
    speedY: Math.random() * 0.9 + 0.35, speedX: Math.random() * 0.5 - 0.25, alpha: Math.random() * 0.55 + 0.3
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  flakes.forEach(f => {
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`; ctx.fill();
    f.y += f.speedY; f.x += f.speedX;
    if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
  });
  requestAnimationFrame(drawSnow);
}

window.addEventListener('resize', initSnow);
window.addEventListener('DOMContentLoaded', () => { initSnow(); drawSnow(); });