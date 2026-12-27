<template>
  <div class="cosmic-site-bg" aria-hidden="true">
    <!-- Lightweight Radial Glows (no GPU blur filter) -->
    <div class="csb-glow csb-glow-blue"></div>
    <div class="csb-glow csb-glow-gold"></div>

    <!-- Crisp Perspective Cosmic Grid -->
    <svg class="csb-grid" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <g stroke="rgba(217,170,85,0.09)" stroke-width="0.7" fill="none">
        <line x1="720" y1="120" x2="-200" y2="900" />
        <line x1="720" y1="120" x2="100" y2="900" />
        <line x1="720" y1="120" x2="360" y2="900" />
        <line x1="720" y1="120" x2="560" y2="900" />
        <line x1="720" y1="120" x2="720" y2="900" />
        <line x1="720" y1="120" x2="880" y2="900" />
        <line x1="720" y1="120" x2="1080" y2="900" />
        <line x1="720" y1="120" x2="1340" y2="900" />
        <line x1="720" y1="120" x2="1640" y2="900" />
        <line x1="0" y1="220" x2="1440" y2="220" />
        <line x1="0" y1="340" x2="1440" y2="340" />
        <line x1="0" y1="490" x2="1440" y2="490" />
        <line x1="0" y1="670" x2="1440" y2="670" />
        <line x1="0" y1="840" x2="1440" y2="840" />
      </g>
    </svg>

    <!-- Concentric Orbital Arcs -->
    <svg class="csb-orbits" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="rgba(217,170,85,0.12)" stroke-width="0.9">
        <circle cx="980" cy="440" r="240" stroke-dasharray="4 6" />
        <circle cx="980" cy="440" r="380" />
        <circle cx="980" cy="440" r="540" stroke-dasharray="2 8" />
        <circle cx="220" cy="680" r="300" stroke="rgba(143,168,255,0.1)" />
      </g>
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
      </svg>
    </div>

    <!-- Floating 3D Spheres -->
    <span class="csb-sphere csb-s-blue" style="top: 12%; right: 4%;"></span>
    <span class="csb-sphere csb-s-gold" style="top: 38%; right: 3%;"></span>
    <span class="csb-sphere csb-s-gold-sm" style="top: 62%; left: 2.5%;"></span>
    <span class="csb-sphere csb-s-blue-sm" style="bottom: 18%; right: 5%;"></span>

    <!-- Lightweight Starfield Canvas -->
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
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = cv.getContext('2d')
  if (!ctx) return

  let w = (cv.width = window.innerWidth)
  let h = (cv.height = window.innerHeight)

  const count = window.innerWidth < 768 ? 18 : 32
  const stars = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.4 + 0.5,
    vx: (Math.random() - 0.5) * 0.12,
    vy: -Math.random() * 0.15 - 0.04,
    a: Math.random() * 0.45 + 0.2,
    gold: Math.random() > 0.35
  }))

  const onResize = () => {
    if (!cv) return
    w = cv.width = window.innerWidth
    h = cv.height = window.innerHeight
  }
  window.addEventListener('resize', onResize, { passive: true })

  let last = 0
  const loop = (ts: number) => {
    rafId = requestAnimationFrame(loop)
    if (document.hidden || ts - last < 33) return
    last = ts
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
  }
  rafId = requestAnimationFrame(loop)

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
  z-index: 1;
  overflow: hidden;
  opacity: 0.72;
}

:global(:root[data-theme="light"]) .cosmic-site-bg {
  opacity: 0.12;
}

.csb-glow {
  position: absolute;
  border-radius: 50%;
}

.csb-glow-blue {
  width: 50vw;
  height: 50vw;
  max-width: 700px;
  max-height: 700px;
  right: -10%;
  top: 5%;
  background: radial-gradient(circle, rgba(90, 120, 255, 0.14) 0%, transparent 70%);
}

.csb-glow-gold {
  width: 44vw;
  height: 44vw;
  max-width: 600px;
  max-height: 600px;
  left: -12%;
  bottom: 0;
  background: radial-gradient(circle, rgba(217, 170, 85, 0.1) 0%, transparent 70%);
}

.csb-grid,
.csb-orbits,
.csb-stars {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.csb-lotus {
  position: absolute;
  width: min(300px, 34vw);
  aspect-ratio: 1;
  color: #D9AA55;
  opacity: 0.18;
}

.csb-lotus-left {
  left: -100px;
  top: 24%;
}

.csb-lotus-right {
  right: -100px;
  bottom: 14%;
}

.csb-lotus svg {
  width: 100%;
  height: 100%;
  animation: csbSlowSpin 180s linear infinite;
}

.csb-sphere {
  position: absolute;
  border-radius: 50%;
  animation: csbFloat 8s ease-in-out infinite;
}

.csb-s-blue {
  width: 38px;
  height: 38px;
  background: radial-gradient(circle at 32% 30%, #dce6ff, #6b7fd7 55%, #1c245a 100%);
}

.csb-s-gold {
  width: 26px;
  height: 26px;
  background: radial-gradient(circle at 32% 30%, #fff6d6, #d9aa55 58%, #5e4212 100%);
  animation-delay: -2.5s;
}

.csb-s-gold-sm {
  width: 20px;
  height: 20px;
  background: radial-gradient(circle at 32% 30%, #fff6d6, #d9aa55 58%, #5e4212 100%);
  animation-delay: -4.5s;
}

.csb-s-blue-sm {
  width: 24px;
  height: 24px;
  background: radial-gradient(circle at 32% 30%, #dce6ff, #6b7fd7 55%, #1c245a 100%);
  animation-delay: -6s;
}

@keyframes csbSlowSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes csbFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

@media (max-width: 768px) {
  .csb-sphere { opacity: 0.45; transform: scale(0.7); }
  .csb-lotus { opacity: 0.12; }
}
</style>
