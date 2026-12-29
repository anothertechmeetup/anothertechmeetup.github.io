/*
 * Another Tech Meetup — particle field
 *
 * This is the original 2023 animation from js/scripts.js, ported to TypeScript.
 * The Particle class, every constant, the colours and the physics in
 * handleParticles() are unchanged. Do not swap this for a particle library.
 *
 * What the 2027 relaunch added is marked [2027]:
 *   - the page now has content above the canvas, so pointer events are read
 *     from the window instead of the canvas
 *   - dragging a finger spawns particles the way moving a mouse always has
 *   - a ceiling on the particle count, so a phone never falls behind
 *   - a still frame for people who prefer reduced motion, and a pause control
 *   - particles are pulled back inside the canvas when the window shrinks
 */

class Particle {
  x: number;
  y: number;
  speedLimit: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  kill: boolean;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.speedLimit = 3;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 5 - 1.5;
    this.speedY = Math.random() * 5 - 1.5;
    this.color = 'hsla(0,0%,100%,0.3)';
    this.kill = false;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x > canvas.width || this.x < 0) {
      this.speedX = -this.speedX;
    }
    if (this.y > canvas.height || this.y < 0) {
      this.speedY = -this.speedY;
    }
    if (this.kill) this.size -= 0.1;
    if (this.speedX > this.speedLimit) this.speedX = this.speedLimit;
    if (this.speedX < -this.speedLimit) this.speedX = -this.speedLimit;
    if (this.speedY > this.speedLimit) this.speedY = this.speedLimit;
    if (this.speedY < -this.speedLimit) this.speedY = -this.speedLimit;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const canvas = document.getElementById('bg-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
const particlesArray: Particle[] = [];
const numParticles = 20;

/* [2027] The original had no upper limit. In normal use the random culling
 * below keeps the count near 120, so this ceiling is only reached by frantic
 * input. It is lower on touch devices, where the pairwise loop costs most. */
const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
const maxParticles = coarsePointer ? 140 : 260;

/* [2027] Motion preferences. */
const STORAGE_KEY = 'atm-motion';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let frameId = 0;

/* [2027] The canvas is sized from its CSS box (fixed, full large-viewport
 * height) rather than window.innerHeight, so a phone's address bar sliding
 * away does not resize and wipe it on every scroll. Still CSS pixels, as in
 * the original. */
function sizeCanvas() {
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  if (canvas.width === width && canvas.height === height) return;
  canvas.width = width;
  canvas.height = height;
  for (const particle of particlesArray) {
    particle.x = Math.min(Math.max(particle.x, 0), width);
    particle.y = Math.min(Math.max(particle.y, 0), height);
  }
  if (!isRunning()) drawStill();
}

function spawn(x: number, y: number, count: number) {
  if (!isRunning()) return;
  for (let i = 0; i < count; ++i) {
    if (particlesArray.length >= maxParticles) return;
    particlesArray.push(new Particle(x, y));
  }
}

function handleParticles() {
  for (let i = 0; i < particlesArray.length; ++i) {
    particlesArray[i].update();
    particlesArray[i].draw();
    /*
     *  see if there are particles that are close by
     */
    for (let j = i; j < particlesArray.length; ++j) {
      const dx = particlesArray[i].x - particlesArray[j].x;
      const dy = particlesArray[i].y - particlesArray[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      /*
       *  draw lines between particles that are close to each other
       */
      if (distance < 150) {
        ctx.beginPath();
        ctx.strokeStyle = particlesArray[i].color;
        ctx.lineWidth = Math.random() * 0.5;
        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
        ctx.stroke();
        /*
         *  close particles will affect the path of others
         */
        if (particlesArray[i].size < particlesArray[j].size) {
          particlesArray[i].speedX -= dx * 0.001 * (particlesArray[j].size / particlesArray[i].size);
          particlesArray[i].speedY -= dy * 0.001 * (particlesArray[j].size / particlesArray[i].size);
        } else {
          particlesArray[j].speedX -= dx * 0.001 * (particlesArray[i].size / particlesArray[j].size);
          particlesArray[j].speedY -= dy * 0.001 * (particlesArray[i].size / particlesArray[j].size);
        }
      }
    }
    /*
     *  killed particles start shrinking, when they get too small, remove them from the array
     */
    if (particlesArray[i].size < 0.3) {
      particlesArray.splice(i, 1);
      --i;
    }
    /*
     *  kill random particles when we have a lot of them
     */
    if (particlesArray.length > numParticles && Math.random() > 0.99) {
      try {
        particlesArray[i].kill = true;
      } catch (error) {
        console.log(error);
      }
    }
  }
}

function animate() {
  ctx.fillStyle = 'rgb(255,144,88,0.7)'; // this is the color of the background of the canvas
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  handleParticles();

  frameId = requestAnimationFrame(animate);
}

/* [2027] One frame of the same picture, with nothing moving: the particles
 * and the lines between neighbours, drawn once at a steady line width. */
function drawStill() {
  ctx.fillStyle = 'rgb(255,144,88)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particlesArray.length; ++i) {
    particlesArray[i].draw();
    for (let j = i; j < particlesArray.length; ++j) {
      const dx = particlesArray[i].x - particlesArray[j].x;
      const dy = particlesArray[i].y - particlesArray[j].y;
      if (Math.sqrt(dx * dx + dy * dy) < 150) {
        ctx.beginPath();
        ctx.strokeStyle = particlesArray[i].color;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
        ctx.stroke();
      }
    }
  }
}

function storedChoice(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Motion is on unless the visitor paused it, or prefers reduced motion and has not opted in. */
function wantsMotion() {
  const choice = storedChoice();
  if (choice === 'on') return true;
  if (choice === 'off') return false;
  return !reducedMotionQuery.matches;
}

function isRunning() {
  return frameId !== 0;
}

function start() {
  if (isRunning()) return;
  frameId = requestAnimationFrame(animate);
}

function stop() {
  cancelAnimationFrame(frameId);
  frameId = 0;
  drawStill();
}

function syncControls() {
  const running = isRunning();
  document.documentElement.dataset.motion = running ? 'on' : 'off';
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]')) {
    button.setAttribute('aria-pressed', String(!running));
    button.textContent = running ? 'Pause motion' : 'Play motion';
  }
}

function applyMotionPreference() {
  if (wantsMotion()) start();
  else stop();
  syncControls();
}

/* Setup, in the original order: seed the particles, size the canvas, listen. */
for (let i = 0; i < numParticles; ++i) {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  particlesArray.push(new Particle(x, y));
}
sizeCanvas();

window.addEventListener('resize', sizeCanvas);

/* Originally bound to the canvas. [2027] Bound to the window so the page
 * content sitting above the canvas does not swallow the interaction. */
window.addEventListener('click', function (e) {
  const target = e.target as Element | null;
  if (target?.closest('[data-motion-toggle]')) return;
  spawn(e.clientX, e.clientY, 3);
});

window.addEventListener('mousemove', function (e) {
  spawn(e.clientX, e.clientY, 1);
});

/* [2027] Touch: a dragging finger leaves particles like a moving mouse does. */
window.addEventListener(
  'touchmove',
  function (e) {
    const touch = e.touches[0];
    if (touch) spawn(touch.clientX, touch.clientY, 1);
  },
  { passive: true },
);

document.addEventListener('click', function (e) {
  const target = e.target as Element | null;
  if (!target?.closest('[data-motion-toggle]')) return;
  try {
    localStorage.setItem(STORAGE_KEY, isRunning() ? 'off' : 'on');
  } catch {
    /* Private browsing: the choice lasts for this page only. */
  }
  if (isRunning()) stop();
  else start();
  syncControls();
});

reducedMotionQuery.addEventListener('change', applyMotionPreference);
/* The canvas persists across page navigations, the buttons do not. */
document.addEventListener('astro:page-load', syncControls);

applyMotionPreference();
