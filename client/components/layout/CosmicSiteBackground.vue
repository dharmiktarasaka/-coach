<template>
  <div class="cosmic-site-bg" aria-hidden="true">
    <!-- Ambient Volumetric Glows -->
    <div class="csb-glow csb-glow-blue"></div>
    <div class="csb-glow csb-glow-gold"></div>

    <!-- Perspective Cosmic Grid (Top & Bottom Horizon) -->
    <svg class="csb-grid" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <defs>
        <linearGradient id="csb-grid-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D9AA55" stop-opacity="0.16" />
          <stop offset="45%" stop-color="#8FA8FF" stop-opacity="0.06" />
          <stop offset="100%" stop-color="#D9AA55" stop-opacity="0.18" />
        </linearGradient>
      </defs>
      <!-- Perspective radiating lines -->
      <g stroke="url(#csb-grid-fade)" stroke-width="0.7" fill="none">
        <line x1="720" y1="120" x2="-200" y2="900" />
        <line x1="720" y1="120" x2="100" y2="900" />
        <line x1="720" y1="120" x2="360" y2="900" />
        <line x1="720" y1="120" x2="560" y2="900" />
        <line x1="720" y1="120" x2="720" y2="900" />
        <line x1="720" y1="120" x2="880" y2="900" />
        <line x1="720" y1="120" x2="1080" y2="900" />
        <line x1="720" y1="120" x2="1340" y2="900" />
        <line x1="720" y1="120" x2="1640" y2="900" />
        <!-- Horizontal depth lines -->
        <line x1="0" y1="220" x2="1440" y2="220" />
        <line x1="0" y1="340" x2="1440" y2="340" />
        <line x1="0" y1="490" x2="1440" y2="490" />
        <line x1="0" y1="670" x2="1440" y2="670" />
        <line x1="0" y1="840" x2="1440" y2="840" />
      </g>
    </svg>

    <!-- Large Concentric Orbital Arcs -->
    <svg class="csb-orbits" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="rgba(217,170,85,0.16)" stroke-width="0.9">
        <circle cx="980" cy="440" r="240" stroke-dasharray="4 6" />
        <circle cx="980" cy="440" r="380" />
        <circle cx="980" cy="440" r="540" stroke-dasharray="2 8" />
        <circle cx="220" cy="680" r="300" stroke="rgba(143,168,255,0.14)" />
      </g>
      <circle cx="600" cy="440" r="2.2" fill="#F8D78B" opacity="0.65" />
      <circle cx="980" cy="60" r="2" fill="#F8D78B" opacity="0.55" />
      <circle cx="220" cy="380" r="2" fill="#B5C8FF" opacity="0.5" />
    </svg>

    <!-- Rotating Golden Lotus Mandalas -->
    <div class="csb-lotus csb-lotus-left">
      <svg viewBox="-100 -100 200 200">
        <circle r="96" fill="none" stroke="currentColor" stroke-width="0.5" />
        <circle r="72" fill="none" stroke="currentColor" stroke-width="0.45" />
        <circle r="44" fill="none" stroke="currentColor" stroke-width="0.45" />
        <g v-for="i in 16" :key="'l1-'+i" :transform="`rotate(${(i - 1) * 22.5})`">
          <ellipse cx="0" cy="-68" rx="6.5" ry="21" fill="none" stroke="currentColor" stroke-width="0.45" />
        </g>
        <g v-for="i in 8" :key="'l2-'+i" :transform="`rotate(${(i - 1) * 45 + 22.5})`">
          <ellipse cx="0" cy="-42" rx="5" ry="15" fill="none" stroke="currentColor" stroke-width="0.45" />
        </g>
      </svg>
    </div>

    <div class="csb-lotus csb-lotus-right">
      <svg viewBox="-100 -100 200 200">
        <circle r="96" fill="none" stroke="currentColor" stroke-width="0.5" />
        <circle r="72" fill="none" stroke="currentColor" stroke-width="0.45" />
        <circle r="44" fill="none" stroke="currentColor" stroke-width="0.45" />
        <g v-for="i in 16" :key="'r1-'+i" :transform="`rotate(${(i - 1) * 22.5})`">
          <ellipse cx="0" cy="-68" rx="6.5" ry="21" fill="none" stroke="currentColor" stroke-width="0.45" />
        </g>
        <g v-for="i in 8" :key="'r2-'+i" :transform="`rotate(${(i - 1) * 45 + 22.5})`">
          <ellipse cx="0" cy="-42" rx="5" ry="15" fill="none" stroke="currentColor" stroke-width="0.45" />
        </g>
      </svg>
    </div>

    <!-- Floating 3D Spheres (Gold & Cosmic Blue) -->
    <span class="csb-sphere csb-s-blue" style="top: 12%; right: 4%;"></span>
    <span class="csb-sphere csb-s-gold" style="top: 38%; right: 3%;"></span>
    <span class="csb-sphere csb-s-gold-sm" style="top: 62%; left: 2.5%;"></span>
    <span class="csb-sphere csb-s-blue-sm" style="bottom: 18%; right: 5%;"></span>

    <!-- Twinkling Starfield Canvas -->
    <canvas ref="starCanvas" class="csb-stars"></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const starCanvas = ref<HTMLCanvasElement | null>(null)
let rafId = 0

onMounted(() => {
  const cv = starCanvas.value
  if (!cv) return
  const ctx = cv.getContext('2d')
  if (!ctx) return

  let w = (cv.width = window.innerWidth)
  let h = (cv.height = window.innerHeight)

  const stars = Array.from({ length: 55 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.5 + 0.4,
    vx: (Math.random() - 0.5) * 0.14,
    vy: -Math.random() * 0.18 - 0.04,
    a: Math.random() * 0.55 + 0.2,
    gold: Math.random() > 0.35
  }))

  const onResize = () => {
    if (!cv) return
    w = cv.width = window.innerWidth
    h = cv.height = window.innerHeight
  }
  window.addEventListener('resize', onResize, { passive: true })

  const loop = () => {
    ctx.clearRect(0, 0, w, h)
    for (const s of stars) {
      s.x += s.vx
      s.y += s.vy
      if (s.y < -4) s.y = h + 4
      if (s.x < -4) s.x = w + 4
      if (s.x > w + 4) s.x = -4
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fillStyle = s.gold
        ? `rgba(248, 215, 139, ${s.a})`
        : `rgba(180, 200, 255, ${s.a})`
      ctx.fill()
    }
    rafId = requestAnimationFrame(loop)
  }
  loop()

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    window.removeEventListener('resize', onResize)
  })
})
</script>

<style scoped>
.cosmic-site-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  overflow: hidden;
  mix-blend-mode: screen;
  opacity: 0.78;
}

:global(:root[data-theme="light"]) .cosmic-site-bg {
  mix-blend-mode: multiply;
  opacity: 0.16;
}

.csb-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  animation: csbDrift 22s ease-in-out infinite alternate;
}

.csb-glow-blue {
  width: 46vw;
  height: 46vw;
  max-width: 680px;
  max-height: 680px;
  right: -8%;
  top: 10%;
  background: radial-gradient(circle, rgba(90, 120, 255, 0.22), transparent 70%);
}

.csb-glow-gold {
  width: 40vw;
  height: 40vw;
  max-width: 580px;
  max-height: 580px;
  left: -10%;
  bottom: 5%;
  background: radial-gradient(circle, rgba(217, 170, 85, 0.16), transparent 70%);
  animation-delay: -9s;
}

.csb-grid,
.csb-orbits,
.csb-stars {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.csb-orbits {
  animation: csbSlowSpin 140s linear infinite;
  transform-origin: 70% 50%;
}

.csb-lotus {
  position: absolute;
  width: min(340px, 38vw);
  aspect-ratio: 1;
  color: #D9AA55;
  opacity: 0.24;
}

.csb-lotus-left {
  left: -110px;
  top: 24%;
}

.csb-lotus-right {
  right: -110px;
  bottom: 14%;
}

.csb-lotus svg {
  width: 100%;
  height: 100%;
  animation: csbSlowSpin 160s linear infinite;
}

.csb-sphere {
  position: absolute;
  border-radius: 50%;
  animation: csbFloat 8s ease-in-out infinite;
}

.csb-s-blue {
  width: 42px;
  height: 42px;
  background: radial-gradient(circle at 32% 30%, #dce6ff, #6b7fd7 55%, #1c245a 100%);
  box-shadow: 0 0 24px rgba(120, 145, 255, 0.35);
}

.csb-s-gold {
  width: 28px;
  height: 28px;
  background: radial-gradient(circle at 32% 30%, #fff6d6, #d9aa55 58%, #5e4212 100%);
  box-shadow: 0 0 20px rgba(217, 170, 85, 0.4);
  animation-delay: -2.5s;
}

.csb-s-gold-sm {
  width: 22px;
  height: 22px;
  background: radial-gradient(circle at 32% 30%, #fff6d6, #d9aa55 58%, #5e4212 100%);
  box-shadow: 0 0 16px rgba(217, 170, 85, 0.35);
  animation-delay: -4.5s;
}

.csb-s-blue-sm {
  width: 26px;
  height: 26px;
  background: radial-gradient(circle at 32% 30%, #dce6ff, #6b7fd7 55%, #1c245a 100%);
  box-shadow: 0 0 18px rgba(120, 145, 255, 0.3);
  animation-delay: -6s;
}

@keyframes csbDrift {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(4vw, 3vh) scale(1.1); }
}

@keyframes csbSlowSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes csbFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
}

@media (max-width: 768px) {
  .csb-sphere { opacity: 0.55; transform: scale(0.75); }
  .csb-lotus { opacity: 0.16; }
}

@media (prefers-reduced-motion: reduce) {
  .csb-glow,
  .csb-orbits,
  .csb-lotus svg,
  .csb-sphere {
    animation: none !important;
  }
}
</style>
