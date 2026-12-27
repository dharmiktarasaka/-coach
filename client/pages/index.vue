<template>
  <div class="website-exact-root">
<div id="prog" aria-hidden="true"></div>
<div id="glow" aria-hidden="true"></div>
<a class="sr" href="#main">Skip to content</a>
<header class="nav" id="nav">
  <div class="wrap nav-in">
    <a class="brand" href="/"><img src="/assets/logo.webp" alt="The Narayan Presence lotus logo" width="46" height="46"><span>The Narayan Presence</span></a>
    <nav class="links" aria-label="Main"><a href="/">Home</a><a href="/about">About</a><div class="dd"><button aria-haspopup="true" aria-expanded="false">Services</button><div class="menu"><a href="/life-coaching">Life Coaching<small>One-to-one, for a stuck decision</small></a><a href="/personal-transformation">Personal Transformation<small>Programmes that shift a pattern</small></a><a href="/reiki-healing">Healing &amp; Reiki<small>Explained honestly</small></a><a href="/meditation-mindfulness">Meditation &amp; Mindfulness<small>Five minutes at a time</small></a></div></div><div class="dd"><button aria-haspopup="true" aria-expanded="false">Programmes</button><div class="menu wide"><div><span class="mh">Life transformation</span><a href="/programmes/clear-mind-life-clarity">Clear Mind &amp; Life Clarity</a><a href="/programmes/emotional-awareness">Emotional Awareness &amp; Self-Mastery</a><a href="/programmes/conscious-relationships">Conscious Relationships</a><a href="/programmes/conscious-parenting">Conscious Parenting</a><a href="/programmes/21-day-conscious-living">21-Day Conscious Living</a><a href="/programmes/narayan-daily-practice">N-A-R-A-Y-A-N Daily Practice</a><a href="/programmes/108-day-narayan-journey">108-Day Narayan Journey</a></div><div><span class="mh">Coaching business</span><a href="/programmes/start-your-coaching-business">Start Your Coaching Business</a><a href="/programmes/coaching-offer-creation">Coaching Offer Creation</a><a href="/programmes/create-your-online-course">Create Your Online Course</a><a href="/programmes/build-coaching-website">Build Your Coaching Website</a><a href="/programmes/build-coaching-funnel">Build Your Coaching Funnel</a><a href="/programmes/automate-coaching-business">Automate Your Coaching Business</a><a href="/programmes/ai-for-coaches">AI for Coaches</a><a href="/programmes/build-coaching-membership">Build a Coaching Membership</a></div><a href="/programmes" style="grid-column:1/-1;border-top:1px solid rgba(217,170,85,.3);margin-top:6px;color:var(--gold)">See all programmes →</a></div></div><div class="dd"><button aria-haspopup="true" aria-expanded="false">Locations</button><div class="menu"><a href="/life-coach-ahmedabad">Life coach in Ahmedabad<small>In-person and online, from our home city</small></a><a href="/life-coach-for-nri">Life coach for NRIs &amp; global<small>Online across time zones</small></a></div></div><a href="/blog">Blog</a><a href="/shop">Shop</a><a href="#enquire">Contact</a></nav>
    <div class="nav-r">
      <a class="store-btn" href="/shop" aria-label="Open Store" ><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span>Store</span></a>
      <button class="icon-btn" id="themeBtn" aria-label="Switch between light and dark appearance" title="Switch appearance"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
      <a class="btn btn-gold mag" href="#enquire" data-track="header_cta">Book a conversation</a>
      <button class="icon-btn" id="menuBtn" aria-label="Open menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div>
</header>
<div id="drawer" role="dialog" aria-label="Menu">
  <button class="icon-btn" id="closeBtn" aria-label="Close menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <a href="/">Home</a><a href="/about">About</a><span class="dh">Services</span><a class="sub" href="/life-coaching">Life Coaching</a><a class="sub" href="/personal-transformation">Personal Transformation</a><a class="sub" href="/reiki-healing">Healing &amp; Reiki</a><a class="sub" href="/meditation-mindfulness">Meditation &amp; Mindfulness</a><span class="dh">Programmes</span><a class="sub" href="/programmes">All programmes</a><a class="sub" href="/programmes/clear-mind-life-clarity">Clear Mind &amp; Life Clarity</a><a class="sub" href="/programmes/emotional-awareness">Emotional Awareness &amp; Self-Mastery</a><a class="sub" href="/programmes/conscious-relationships">Conscious Relationships</a><a class="sub" href="/programmes/conscious-parenting">Conscious Parenting</a><a class="sub" href="/programmes/21-day-conscious-living">21-Day Conscious Living</a><a class="sub" href="/programmes/narayan-daily-practice">N-A-R-A-Y-A-N Daily Practice</a><a class="sub" href="/programmes/108-day-narayan-journey">108-Day Narayan Journey</a><a class="sub" href="/programmes/start-your-coaching-business">Start Your Coaching Business</a><a class="sub" href="/programmes/coaching-offer-creation">Coaching Offer Creation</a><a class="sub" href="/programmes/create-your-online-course">Create Your Online Course</a><a class="sub" href="/programmes/build-coaching-website">Build Your Coaching Website</a><a class="sub" href="/programmes/build-coaching-funnel">Build Your Coaching Funnel</a><a class="sub" href="/programmes/automate-coaching-business">Automate Your Coaching Business</a><a class="sub" href="/programmes/ai-for-coaches">AI for Coaches</a><a class="sub" href="/programmes/build-coaching-membership">Build a Coaching Membership</a><span class="dh">Locations</span><a class="sub" href="/life-coach-ahmedabad">Life coach in Ahmedabad</a><a class="sub" href="/life-coach-for-nri">Life coach for NRIs &amp; global</a><a href="/blog">Blog</a><a href="#enquire">Contact</a>
</div>
<main id="main">
<!-- SECTION 01 · HERO · KEPT from live, copy lightly extended for SEO; 3D stage is NEW -->
<section class="hero grain dark"><i class="aurora" aria-hidden="true"><b></b><b></b><b></b></i><canvas class="motes" aria-hidden="true"></canvas><div class="wrap"><div><p class="eyebrow hero-in">Presence Academy · Presence Business</p><h1 data-words>Live with more clarity. Build a coaching business with more <em>structure.</em></h1><p class="lead hero-in" style="animation-delay:.5s">The Narayan Presence runs practical programmes in two areas: personal awareness for individuals, and business education for coaches and experts.</p><div class="btns hero-in" style="animation-delay:.7s"><a class="btn btn-gold" href="#pathways">I want clarity in my life <span>→</span></a><a class="btn btn-line" style="color:#F8F5EF" href="/programmes">I want to build a coaching business</a></div><div class="live hero-in" style="animation-delay:.9s"><span class="pip"></span><span><b>Open now:</b> the 1 AM Reset Blueprint, a 3-day live practical intensive.</span><a class="link" style="color:#F8F5EF" href="#reset">See details</a></div><p class="note hero-in" style="animation-delay:1s">Coaching and education, not therapy or medical care.</p></div><div class="orb hero-in" style="animation-delay:.4s" aria-label="Conscious Mastery Cosmic System">
<svg class="cosmic-mandala" viewBox="-310 -310 620 620" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Gold Badge Gradient -->
    <linearGradient id="gold-pill-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE8B5" />
      <stop offset="50%" stop-color="#E5B869" />
      <stop offset="100%" stop-color="#D9AA55" />
    </linearGradient>

    <!-- Center Aura Radial Glow -->
    <radialGradient id="center-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(248, 215, 139, 0.55)" />
      <stop offset="55%" stop-color="rgba(217, 170, 85, 0.28)" />
      <stop offset="85%" stop-color="rgba(217, 170, 85, 0.08)" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>

    <!-- Deep Space Radial Backing -->
    <radialGradient id="space-backing" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(27, 33, 90, 0.6)" />
      <stop offset="70%" stop-color="rgba(15, 18, 51, 0.4)" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>

    <!-- Circular Clip for Meditating Woman -->
    <clipPath id="meditation-circle-clip">
      <circle cx="0" cy="0" r="85" />
    </clipPath>

    <!-- Gold Border Ring Gradient -->
    <linearGradient id="gold-ring-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF2A8" />
      <stop offset="35%" stop-color="#E5B869" />
      <stop offset="70%" stop-color="#FAD982" />
      <stop offset="100%" stop-color="#C5963E" />
    </linearGradient>

    <!-- Electron Glow Filters -->
    <filter id="electron-glow-gold" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3.5" result="blur1" />
      <feGaussianBlur stdDeviation="7" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="electron-glow-bright" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="4" result="blur1" />
      <feGaussianBlur stdDeviation="9" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="pill-shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.65" />
    </filter>
  </defs>
  <!-- Cosmic Ambient Backing -->
  <circle cx="0" cy="0" r="290" fill="url(#space-backing)" />
  <circle cx="0" cy="0" r="120" fill="url(#center-aura)" />
  <!-- Radiant Celestial Rays -->
  <g class="celestial-rays" opacity="0.65">
    <line x1="87.0" y1="0.0" x2="282.0" y2="0.0" stroke="#D9AA55" stroke-width="1.1" opacity="0.45" />
    <line x1="84.04" y1="22.52" x2="272.39" y2="72.99" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="75.34" y1="43.5" x2="244.22" y2="141.0" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="61.52" y1="61.52" x2="199.4" y2="199.4" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="43.5" y1="75.34" x2="141.0" y2="244.22" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="22.52" y1="84.04" x2="72.99" y2="272.39" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="0.0" y1="87.0" x2="0.0" y2="282.0" stroke="#D9AA55" stroke-width="1.1" opacity="0.45" />
    <line x1="-22.52" y1="84.04" x2="-72.99" y2="272.39" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="-43.5" y1="75.34" x2="-141.0" y2="244.22" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="-61.52" y1="61.52" x2="-199.4" y2="199.4" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="-75.34" y1="43.5" x2="-244.22" y2="141.0" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="-84.04" y1="22.52" x2="-272.39" y2="72.99" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="-87.0" y1="0.0" x2="-282.0" y2="0.0" stroke="#D9AA55" stroke-width="1.1" opacity="0.45" />
    <line x1="-84.04" y1="-22.52" x2="-272.39" y2="-72.99" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="-75.34" y1="-43.5" x2="-244.22" y2="-141.0" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="-61.52" y1="-61.52" x2="-199.4" y2="-199.4" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="-43.5" y1="-75.34" x2="-141.0" y2="-244.22" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="-22.52" y1="-84.04" x2="-72.99" y2="-272.39" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="-0.0" y1="-87.0" x2="-0.0" y2="-282.0" stroke="#D9AA55" stroke-width="1.1" opacity="0.45" />
    <line x1="22.52" y1="-84.04" x2="72.99" y2="-272.39" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="43.5" y1="-75.34" x2="141.0" y2="-244.22" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="61.52" y1="-61.52" x2="199.4" y2="-199.4" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
    <line x1="75.34" y1="-43.5" x2="244.22" y2="-141.0" stroke="#D9AA55" stroke-width="0.8" opacity="0.28" />
    <line x1="84.04" y1="-22.52" x2="272.39" y2="-72.99" stroke="#D9AA55" stroke-width="0.5" opacity="0.16" />
  </g>
  <!-- Concentric Orbital Rings -->
  <g class="orbit-rings">
    <circle cx="0" cy="0" r="105" fill="none" stroke="#D9AA55" stroke-width="0.7" opacity="0.25" />
    <circle cx="0" cy="0" r="125" fill="none" stroke="#D9AA55" stroke-width="0.8" opacity="0.32" />
    <circle cx="0" cy="0" r="155" fill="none" stroke="#D9AA55" stroke-width="1.0" opacity="0.45" />
    <circle cx="0" cy="0" r="188" fill="none" stroke="#D9AA55" stroke-width="1.0" opacity="0.45" />
    <circle cx="0" cy="0" r="218" fill="none" stroke="#D9AA55" stroke-width="1.1" opacity="0.48" />
    <circle cx="0" cy="0" r="248" fill="none" stroke="#D9AA55" stroke-width="1.2" opacity="0.55" />
    <circle cx="0" cy="0" r="278" fill="none" stroke="#D9AA55" stroke-width="1.2" stroke-dasharray="3.5 4.5" opacity="0.6" />
  </g>
  <!-- Rotating Electron Orbits -->
  <g class="electron-orbit orbit-spin-1">
    <circle cx="155" cy="0" r="4.8" fill="#FFF2A8" filter="url(#electron-glow-gold)" />
    <circle cx="155" cy="0" r="2.2" fill="#FFFFFF" />
  </g>
  <g class="electron-orbit orbit-spin-2">
    <circle cx="-188" cy="0" r="4.5" fill="#FFD56B" filter="url(#electron-glow-gold)" />
    <circle cx="-188" cy="0" r="2.0" fill="#FFFFFF" />
  </g>
  <g class="electron-orbit orbit-spin-3">
    <circle cx="0" cy="218" r="4.2" fill="#FFEAA7" filter="url(#electron-glow-gold)" />
    <circle cx="0" cy="218" r="2.0" fill="#FFFFFF" />
  </g>
  <g class="electron-orbit orbit-spin-4">
    <circle cx="175" cy="-175" r="5.6" fill="#FFFFFF" filter="url(#electron-glow-bright)" />
    <circle cx="175" cy="-175" r="2.8" fill="#FFFDF0" />
  </g>
  <g class="electron-orbit orbit-spin-5">
    <circle cx="-196" cy="196" r="3.8" fill="#FFC94D" filter="url(#electron-glow-gold)" />
    <circle cx="-196" cy="196" r="1.8" fill="#FFFFFF" />
  </g>
  <!-- Ambient Stardust Particles -->
  <g class="stardust-cluster" opacity="0.8">
    <circle cx="-230" cy="-90" r="1.8" fill="#FFE58F" class="twinkle-1" />
    <circle cx="-210" cy="160" r="1.5" fill="#FFF2A8" class="twinkle-2" />
    <circle cx="265" cy="85" r="1.7" fill="#FFEAA7" class="twinkle-3" />
    <circle cx="-80" cy="-240" r="1.4" fill="#FFFFFF" class="twinkle-1" />
    <circle cx="110" cy="250" r="1.5" fill="#FFE58F" class="twinkle-2" />
  </g>
  <!-- Center Medallion (Self) -->
  <g class="center-medallion">
    <circle cx="0" cy="0" r="88" fill="#0f1233" stroke="url(#gold-ring-stroke)" stroke-width="3" filter="url(#pill-shadow)" />
    <image href="/meditation-self.webp" x="-85" y="-85" width="170" height="170" clip-path="url(#meditation-circle-clip)" preserveAspectRatio="xMidYMid slice" />
    <!-- Subtle inner specular ring -->
    <circle cx="0" cy="0" r="85" fill="none" stroke="rgba(255, 242, 168, 0.65)" stroke-width="1.2" />
  </g>
  <!-- Progression Badges -->
  <g class="progression-badges">
    <!-- SELF -->
    <g class="badge-item badge-self" filter="url(#pill-shadow)">
      <rect x="-38" y="72" width="76" height="26" rx="13" fill="url(#gold-pill-grad)" stroke="#FFFFFF" stroke-width="0.75" />
      <text x="0" y="89" text-anchor="middle" font-family="'DM Sans', -apple-system, sans-serif" font-size="11.5" font-weight="800" fill="#171848" letter-spacing="2.2">SELF</text>
    </g>
    <!-- FAMILY -->
    <g class="badge-item badge-family" filter="url(#pill-shadow)">
      <rect x="118" y="31" width="68" height="24" rx="12" fill="#12163d" stroke="#D9AA55" stroke-width="1.3" />
      <text x="152" y="47" text-anchor="middle" font-family="'DM Sans', -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="#F8D78B" letter-spacing="1.5">FAMILY</text>
    </g>
    <!-- COMMUNITY -->
    <g class="badge-item badge-community" filter="url(#pill-shadow)">
      <rect x="144" y="-23" width="94" height="24" rx="12" fill="#12163d" stroke="#D9AA55" stroke-width="1.3" />
      <text x="191" y="-7" text-anchor="middle" font-family="'DM Sans', -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="#F8D78B" letter-spacing="1.5">COMMUNITY</text>
    </g>
    <!-- CITY -->
    <g class="badge-item badge-city" filter="url(#pill-shadow)">
      <rect x="175" y="-103" width="56" height="24" rx="12" fill="#12163d" stroke="#D9AA55" stroke-width="1.3" />
      <text x="203" y="-87" text-anchor="middle" font-family="'DM Sans', -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="#F8D78B" letter-spacing="1.5">CITY</text>
    </g>
    <!-- NATION -->
    <g class="badge-item badge-nation" filter="url(#pill-shadow)">
      <rect x="135" y="-195" width="70" height="24" rx="12" fill="#12163d" stroke="#D9AA55" stroke-width="1.3" />
      <text x="170" y="-179" text-anchor="middle" font-family="'DM Sans', -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="#F8D78B" letter-spacing="1.5">NATION</text>
    </g>
    <!-- WORLD -->
    <g class="badge-item badge-world" filter="url(#pill-shadow)">
      <rect x="25" y="-285" width="72" height="26" rx="13" fill="url(#gold-pill-grad)" stroke="#FFFFFF" stroke-width="0.75" />
      <text x="61" y="-268" text-anchor="middle" font-family="'DM Sans', -apple-system, sans-serif" font-size="11.5" font-weight="800" fill="#171848" letter-spacing="2.2">WORLD</text>
    </g>
  </g>
</svg>
</div></div><div class="scroll" aria-hidden="true"><span></span></div></section>
<div class="bands" aria-label="Things people bring to us"><div class="band n"><div class="tt"><span>Which one is for me?<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I replay the day at night<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I will decide after Diwali<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I react and regret<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Coaching without a niche<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Far from home<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Which one is for me?<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I replay the day at night<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I will decide after Diwali<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I react and regret<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Coaching without a niche<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Far from home<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Which one is for me?<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I replay the day at night<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I will decide after Diwali<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>I react and regret<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Coaching without a niche<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Far from home<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span></div></div><div class="band g" aria-hidden="true"><div class="tt"><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span></div></div></div>
<!-- SECTION 03 · INTRO · KEPT -->
<section id="about" class="sec"><div class="wrap two"><div class="rv"><span class="eyebrow">Welcome</span><h2 class="h2">Most people do not need more advice. They need <em>a quiet minute, and a method.</em></h2></div>
<div class="rv" style="--d:.12s"><p class="lead" style="margin-top:0">The Narayan Presence supports people who want clarity in their own lives, and coaches who want to build a business that runs with less effort. Choose the path that fits where you are today.</p><p class="lead">Every programme is built around practice you can repeat, so what you learn leaves the session with you. We say plainly what a programme covers and what it asks of you, and we avoid promises we cannot keep.</p></div></div></section>
<section class="sec alt" id="pathways"><div class="wrap"><span class="eyebrow rv">Your pathway</span><h2 class="h2 rv" style="--d:.05s">Two doors. <em>Choose yours.</em></h2><div class="door-grid"><a class="door a rv" href="#begin"><span class="num" aria-hidden="true">01</span><h3>Presence Academy</h3><p>Self-awareness, emotions, relationships, parenting and daily practice, for individuals and professionals.</p><span class="more">See the Academy →</span></a><a class="door b rv" href="#begin-biz"><span class="num" aria-hidden="true">02</span><h3>Presence Business</h3><p>Offer, course, website, funnel, automation and AI, for coaches, consultants and trainers who want to build properly.</p><span class="more">See Presence Business →</span></a></div></div></section>
<section class="sec " id="services"><div class="wrap"><span class="eyebrow rv">Services</span><h2 class="h2 rv" style="--d:.05s">Start with <em>what you need.</em></h2><p class="lead rv" style="--d:.1s">Coaching, Reiki and meditation, each explained plainly, with no promises of cures or guaranteed results.</p><div class="grid"><a class="pcard static rv" style="display:block;--d:0.00s" href="/life-coaching"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">1:1</span><h3>Life Coaching</h3><p>One-to-one coaching for the decision you keep postponing.</p><span class="link-u" style="margin-top:12px;display:inline-block">Explore →</span></a><a class="pcard static rv" style="display:block;--d:0.05s" href="/personal-transformation"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Programmes</span><h3>Personal Transformation</h3><p>Change the pattern, not just the plan.</p><span class="link-u" style="margin-top:12px;display:inline-block">Explore →</span></a><a class="pcard static rv" style="display:block;--d:0.10s" href="/reiki-healing"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Relaxation</span><h3>Healing & Reiki</h3><p>Reiki explained honestly, with no cure claims.</p><span class="link-u" style="margin-top:12px;display:inline-block">Explore →</span></a><a class="pcard static rv" style="display:block;--d:0.15s" href="/meditation-mindfulness"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Practice</span><h3>Meditation & Mindfulness</h3><p>Learn to be here, five minutes at a time.</p><span class="link-u" style="margin-top:12px;display:inline-block">Explore →</span></a></div></div></section>
<section class="sec " id="begin"><div class="wrap"><span class="eyebrow rv">Presence Academy</span><h2 class="h2 rv" style="--d:.05s">Fifteen ways to <em>begin.</em> Seven are for your life.</h2><p class="lead rv" style="--d:.1s">Pick the one that matches what you want to change.</p><div class="grid"><div class="pcard static rv" style="--d:0.00s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>Clear Mind & Life Clarity</h3><p>A structured programme for people whose mind will not switch off at night and whose decisions stay pending for months.</p><p class="small" style="margin-top:10px;color:var(--muted)">About six weeks (to be confirmed)</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/clear-mind-life-clarity" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Clear Mind &amp; Life Clarity" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.05s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>Emotional Awareness & Self-Mastery</h3><p>For people who snap, freeze or over-explain and regret it later.</p><p class="small" style="margin-top:10px;color:var(--muted)">About four weeks (to be confirmed)</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/emotional-awareness" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Emotional Awareness &amp; Self-Mastery" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.10s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>Conscious Relationships</h3><p>For people who want to communicate more clearly, set boundaries kindly and repair after a fight.</p><p class="small" style="margin-top:10px;color:var(--muted)">About six weeks (to be confirmed)</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/conscious-relationships" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Conscious Relationships" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.15s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>Conscious Parenting</h3><p>For parents who shout and then feel guilty.</p><p class="small" style="margin-top:10px;color:var(--muted)">About six weeks (to be confirmed)</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/conscious-parenting" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Conscious Parenting" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.20s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>21-Day Conscious Living</h3><p>A short daily-practice reset for people who have started big plans and dropped them.</p><p class="small" style="margin-top:10px;color:var(--muted)">21 days</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/21-day-conscious-living" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="21-Day Conscious Living" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.25s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>N-A-R-A-Y-A-N Daily Practice</h3><p>A daily practice built from the letters of N-A-R-A-Y-A-N: naam, aabhar, reading, anulom-vilom, yoga, affirmation and nek kaam.</p><p class="small" style="margin-top:10px;color:var(--muted)">7-day introduction, then a 30-day routine</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/narayan-daily-practice" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="N-A-R-A-Y-A-N Daily Practice" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.30s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Life</span><h3>108-Day Narayan Journey</h3><p>The deepest path we offer.</p><p class="small" style="margin-top:10px;color:var(--muted)">108 days</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/108-day-narayan-journey" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="108-Day Narayan Journey" data-track="programme_enquire">Enquire</a></div></div></div></section><section class="sec alt" id="begin-biz"><div class="wrap"><span class="eyebrow rv">Presence Business</span><h2 class="h2 rv" style="--d:.05s">Eight for <em>coaches who build.</em></h2><p class="lead rv" style="--d:.1s">Descriptions of the business programmes are being confirmed.</p><div class="grid"><div class="pcard static rv" style="--d:0.00s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Start Your Coaching Business</h3><p>For people who want to turn knowledge or lived experience into a coaching practice but are stuck at who, what and how.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/start-your-coaching-business" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Start Your Coaching Business" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.05s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Coaching Offer Creation</h3><p>For coaches whose offer is vague, too long or hard to explain.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/coaching-offer-creation" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Coaching Offer Creation" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.10s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Create Your Online Course</h3><p>For experts and coaches with knowledge in their heads and nothing yet on a screen.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/create-your-online-course" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Create Your Online Course" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.15s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Build Your Coaching Website</h3><p>For coaches with a weak, outdated or missing website.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/build-coaching-website" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Build Your Coaching Website" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.20s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Build Your Coaching Funnel</h3><p>For coaches who post and hope.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/build-coaching-funnel" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Build Your Coaching Funnel" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.25s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Automate Your Coaching Business</h3><p>For coaches who spend evenings on scheduling, follow-ups and invoices.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/automate-coaching-business" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Automate Your Coaching Business" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.30s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>AI for Coaches</h3><p>For coaches curious about AI but wary of sounding generic or breaching client trust.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/ai-for-coaches" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="AI for Coaches" data-track="programme_enquire">Enquire</a></div><div class="pcard static rv" style="--d:0.35s"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Business</span><h3>Build a Coaching Membership</h3><p>For coaches who want an ongoing relationship with their audience, not one-off sales.</p><p class="small" style="margin-top:10px;color:var(--muted)">Format to be confirmed · to be confirmed</p><a class="link-u" style="margin-top:14px;display:inline-block" href="/programmes/build-coaching-membership" data-track="programme_details">Read full details →</a> <a class="link-u" style="margin:14px 0 0 16px;display:inline-block;opacity:.8" href="#enquire" data-prog="Build a Coaching Membership" data-track="programme_enquire">Enquire</a></div></div></div></section>
<div class="bands" aria-label="Things people bring to us"><div class="band n"><div class="tt"><span>Seven for your life<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Eight for your business<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Online, worldwide<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Fees in writing first<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>No pressure to decide<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Seven for your life<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Eight for your business<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Online, worldwide<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Fees in writing first<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>No pressure to decide<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Seven for your life<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Eight for your business<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Online, worldwide<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Fees in writing first<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span><span>No pressure to decide<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c1.6 2.4 2.4 4.6 2.4 6.6C16.6 8 19 7.4 21 7.4c0 4.8-3.6 8.6-9 9.6C6.6 16 3 12.2 3 7.4c2 0 4.4.6 6.6 2.2C9.6 7.6 10.4 5.4 12 3z"/></svg></span></div></div><div class="band g" aria-hidden="true"><div class="tt"><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Clarity<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Presence<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Method<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Calm<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Courage<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Daily practice<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span><span>Coaching, not therapy<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg></span></div></div></div>
<section class="sec "><div class="wrap"><span class="eyebrow rv">Find your place</span><h2 class="h2 rv" style="--d:.05s">Which of these <em>sounds like you?</em></h2><p class="lead rv" style="--d:.1s">Choose the sentence that fits, and see where to begin.</p><div class="pick"><a class="rv" href="/programmes/clear-mind-life-clarity"><b>I replay conversations and cannot switch off.</b><span>Start with Clear Mind & Life Clarity →</span></a><a class="rv" href="/programmes/emotional-awareness"><b>I react quickly and regret it later.</b><span>Start with Emotional Awareness & Self-Mastery →</span></a><a class="rv" href="/programmes/conscious-parenting"><b>I am in conflict with my children and feel guilty.</b><span>Start with Conscious Parenting →</span></a><a class="rv" href="/programmes/start-your-coaching-business"><b>I coach, but I have no clear niche or offer.</b><span>Start with Start Your Coaching Business →</span></a></div></div></section>
<section class="sec dk"><span class="gyro" style="left:3%;top:14%;--s:90px" aria-hidden="true"><b></b><b></b><b></b><b></b></span><span class="gyro" style="right:4%;bottom:12%;--s:70px" aria-hidden="true"><b></b><b></b><b></b><b></b></span><div class="wrap"><span class="eyebrow rv">What people carry</span><h2 class="h2 rv" style="--d:.05s">The thoughts <em>that bring people here.</em></h2><p class="lead rv" style="--d:.1s">If one of these is yours, you are in the right place.</p><div class="cyl-wrap"><div class="cyl" style="--n:7"><div class="c" style="--i:0"><small>Stuck</small><q>I know what to do. I just cannot start.</q></div><div class="c" style="--i:1"><small>Decisions</small><q>What if I choose wrong?</q></div><div class="c" style="--i:2"><small>Carrying</small><q>I am always the strong one.</q></div><div class="c" style="--i:3"><small>Relationships</small><q>We keep having the same fight.</q></div><div class="c" style="--i:4"><small>Parenting</small><q>I shouted at my child again.</q></div><div class="c" style="--i:5"><small>Belonging</small><q>I am far from home and still unsettled.</q></div><div class="c" style="--i:6"><small>Coaches</small><q>I want to coach but where do I begin?</q></div></div></div><p class="cyl-note">Illustrative thoughts people bring to coaching, not client testimonials. Hover to pause.</p></div></section>
<!-- SECTION · 1 AM RESET BLUEPRINT · KEPT from live (fee, format). Developer: link CTA to the existing live checkout/page. -->
<section class="sec dark" id="reset"><span class="mandala" data-mandala="small" aria-hidden="true">
<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
<circle r="98" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0s" />
<circle r="80" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.3s" />
<circle r="56" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.6s" />
<circle r="36" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.9s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(0)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.5s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(22.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.57s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(45)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.64s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(67.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.71s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(90)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.78s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(112.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.85s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(135)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.92s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(157.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.99s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(180)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.06s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(202.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.13s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(225)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.2s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(247.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.27s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(270)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.34s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(292.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.41s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(315)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.48s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(337.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.55s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(22.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.2s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(67.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.29s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(112.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.38s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(157.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.47s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(202.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.56s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(247.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.65s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(292.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.74s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(337.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.83s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(0)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.9s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(45)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.98s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(90)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.06s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(135)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.14s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(180)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.22s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(225)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.3s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(270)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.38s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(315)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.46s" />
</svg>

</span><span class="gyro" style="right:6%;top:10%;--s:100px" aria-hidden="true"><b></b><b></b><b></b><b></b></span><div class="wrap reset"><div><span class="eyebrow rv">Open now</span><h2 class="h2 rv">The 1 AM <em>Reset Blueprint</em></h2><p class="lead rv">A 3-day live intensive for overworked professionals who replay their day at night. You leave with a practical reset you can use the same week.</p>
<p class="rv" style="margin-top:14px">Live sessions only, no recordings, and one free make-up session if you miss one.</p><div class="cta-row rv" style="margin-top:26px"><a class="btn btn-gold mag" href="#enquire" data-prog="1 AM Reset Blueprint">Enquire about the 1 AM Reset <span class="arrow">→</span></a></div></div>
<div class="rbox rv"><dl><div><dt>Format</dt><dd>3-day live intensive</dd></div><div><dt>Recordings</dt><dd>None (live only)</dd></div><div><dt>Make-up</dt><dd>One free session</dd></div><div><dt>Fee</dt><dd>₹2,999</dd></div></dl></div></div></section>
<section class="sec dark grain" id="method"><div class="wrap"><p class="eyebrow">Our method</p><h2 class="h2">The P.A.U.S.E. <em>approach</em></h2><div class="pz" data-tabgroup data-hover><div class="pl" role="tablist"><button role="tab" aria-selected="true"><i>P</i><b>Pause</b></button><button role="tab" aria-selected="false"><i>A</i><b>Acknowledge</b></button><button role="tab" aria-selected="false"><i>U</i><b>Understand</b></button><button role="tab" aria-selected="false"><i>S</i><b>Shift</b></button><button role="tab" aria-selected="false"><i>E</i><b>Establish</b></button></div><div class="pcard"><svg class="ring5" viewBox="0 0 160 160" aria-hidden="true"><circle class="base" cx="80" cy="80" r="64"/><circle class="prog" cx="80" cy="80" r="64" transform="rotate(-90 80 80)"/><g class="nd"><circle cx="80.0" cy="16.0" r="7"/><text x="80.0" y="16.0">P</text></g><g class="nd"><circle cx="140.9" cy="60.2" r="7"/><text x="140.9" y="60.2">A</text></g><g class="nd"><circle cx="117.6" cy="131.8" r="7"/><text x="117.6" y="131.8">U</text></g><g class="nd"><circle cx="42.4" cy="131.8" r="7"/><text x="42.4" y="131.8">S</text></g><g class="nd"><circle cx="19.1" cy="60.2" r="7"/><text x="19.1" y="60.2">E</text></g></svg><div role="tabpanel"><span class="big">P</span><h3>Pause</h3><p>Notice the loop while it is running.</p><p class="q">What am I thinking right now, and for how long?</p></div><div role="tabpanel" hidden><span class="big">A</span><h3>Acknowledge</h3><p>Name what you feel without arguing with it.</p><p class="q">What am I feeling, and where do I feel it?</p></div><div role="tabpanel" hidden><span class="big">U</span><h3>Understand</h3><p>Separate what happened from the story you added.</p><p class="q">What happened, and what did I add?</p></div><div role="tabpanel" hidden><span class="big">S</span><h3>Shift</h3><p>Try a second reading and a different response.</p><p class="q">What else could this mean?</p></div><div role="tabpanel" hidden><span class="big">E</span><h3>Establish</h3><p>Turn it into a habit and one clear decision.</p><p class="q">What will I do this week, and when?</p></div></div></div><p style="margin-top:34px"><a class="link" style="color:#F8F5EF" href="/personal-transformation">Read the full method</a></p></div></section>
<section class="sec alt"><div class="wrap"><div class="stats rv"><div><b>15</b><span>Programmes</span></div><div><b>2</b><span>Pathways</span></div><div><b>5</b><span>P.A.U.S.E. steps</span></div><div><b>7</b><span>Daily practices</span></div></div><!-- DEV: live site shows "11 programmes". This version lists 15 (7 + 8). Confirm the final count with the owner. --></div></section>
<section class="sec " id="how"><div class="wrap"><span class="eyebrow rv">How it works</span><h2 class="h2 rv" style="--d:.05s">From first step to <em>steady practice.</em></h2><div class="steps" id="steps"><div class="step rv" style="--d:0.00s"><span class="no">01</span><h3>Choose a pathway</h3><p>Presence Academy or Presence Business.</p></div><div class="step rv" style="--d:0.08s"><span class="no">02</span><h3>Join a programme</h3><p>Live sessions, worksheets and guided practice.</p></div><div class="step rv" style="--d:0.16s"><span class="no">03</span><h3>Practise daily</h3><p>Short daily steps in your member area.</p></div><div class="step rv" style="--d:0.24s"><span class="no">04</span><h3>Stay with it</h3><p>Keep going with others, with membership support.</p></div></div></div></section>
<section class="sec " id="daily"><div class="wrap"><span class="eyebrow rv">The daily practice</span><h2 class="h2 rv" style="--d:.05s">N-A-R-A-Y-A-N: <em>seven small acts</em>, one a day.</h2><p class="lead rv" style="--d:.1s">Naam, gratitude, reading, gentle breathing, mindful movement, affirmation and one act of kindness. It starts with a 7-day introduction and moves into a 30-day routine, so the first week asks for very little.</p><div class="n7"><div class="rv" style="--d:0.00s"><b>N</b><small>Naam</small><span>A name or phrase you repeat</span></div><div class="rv" style="--d:0.05s"><b>A</b><small>Aabhar</small><span>Gratitude, in specifics</span></div><div class="rv" style="--d:0.10s"><b>R</b><small>Reading</small><span>A short passage of wisdom</span></div><div class="rv" style="--d:0.15s"><b>A</b><small>Anulom-Vilom</small><span>Gentle breathing</span></div><div class="rv" style="--d:0.20s"><b>Y</b><small>Yoga</small><span>Mindful movement</span></div><div class="rv" style="--d:0.25s"><b>A</b><small>Affirmation</small><span>One sentence you choose</span></div><div class="rv" style="--d:0.30s"><b>N</b><small>Nek Kaam</small><span>One kind act</span></div></div></div></section>
<section class="sec "><div class="wrap"><span class="eyebrow rv">What we will and will not do</span><h2 class="h2 rv" style="--d:.05s">Plain promises. <em>Plain limits.</em></h2><div class="fit"><div class="tcard rv"><h3>What we will do</h3><ul class="ticks"><li>Say plainly what each programme covers and what it asks of you</li><li>Put fees, schedule and terms in writing before you join</li><li>Share only real, attributable reviews</li></ul></div><div class="tcard rv" style="--d:.1s"><h3>What we will not do</h3><ul class="ticks no"><li>Promise a cure, diagnosis or treatment</li><li>Promise guaranteed income or results</li><li>Publish fake or invented testimonials</li></ul></div></div></div></section>
<section class="sec alt" id="locations"><div class="wrap"><span class="eyebrow rv">Where we work</span><h2 class="h2 rv" style="--d:.05s">From Ahmedabad, <em>to wherever you are.</em></h2><p class="lead rv" style="--d:.1s">Sessions are online. Choose the page that fits you.</p><div class="loc2"><a class="pcard static rv" style="display:block" href="/life-coach-ahmedabad"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Location</span><h3>Life coach in Ahmedabad</h3><p>In-person and online, from our home city</p><span class="link-u" style="margin-top:12px;display:inline-block">Read more →</span></a><a class="pcard static rv" style="display:block" href="/life-coach-for-nri"><span class="i3" aria-hidden="true"><i>✦</i><i>◎</i><i>❋</i><i>✧</i><i>◈</i><i>❂</i></span><span class="tag">Location</span><h3>Life coach for NRIs & global</h3><p>Online across time zones</p><span class="link-u" style="margin-top:12px;display:inline-block">Read more →</span></a></div><p class="tz-mini rv">India is UTC+5:30. We confirm session times against your local clock.</p></div></section>
<!-- SECTION · FOUNDER · KEPT; name shown as Ranu P. -->
<section class="sec dark" id="founder"><span class="mandala mandala-left" data-mandala="small" aria-hidden="true">
<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
<circle r="98" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0s" />
<circle r="80" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.3s" />
<circle r="56" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.6s" />
<circle r="36" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.9s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(0)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.5s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(22.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.57s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(45)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.64s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(67.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.71s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(90)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.78s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(112.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.85s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(135)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.92s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(157.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.99s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(180)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.06s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(202.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.13s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(225)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.2s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(247.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.27s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(270)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.34s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(292.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.41s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(315)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.48s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(337.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.55s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(22.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.2s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(67.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.29s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(112.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.38s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(157.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.47s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(202.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.56s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(247.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.65s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(292.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.74s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(337.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.83s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(0)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.9s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(45)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.98s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(90)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.06s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(135)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.14s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(180)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.22s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(225)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.3s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(270)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.38s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(315)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.46s" />
</svg>

</span><div class="wrap prac"><div class="arch rv"><img src="/assets/ranu-patel.webp" alt="Ranu P., Life Transformation Coach and Healer, co-founder of The Narayan Presence" width="640" height="690" loading="lazy"></div><div><span class="eyebrow rv">Meet the founder</span><h2 class="h2 rv">Ranu P.</h2><p class="lead rv">Life Transformation Coach &amp; Healer and co-founder of The Narayan Presence, based in Ahmedabad and working with people online worldwide.</p><p class="rv" style="margin-top:16px;max-width:640px">After 16+ years in IT, digital growth, SEO and business systems, Ranu brings structured thinking together with mindfulness, self-reflection, NLP and Narayan Reiki. Her work is coaching, not therapy: it never promises a cure or a result.</p><div class="cta-row" style="margin-top:28px"><a class="btn btn-gold mag" href="#enquire">Book a conversation <span class="arrow">→</span></a></div></div></div></section>
<!-- SECTION · GOOGLE REVIEWS · KEPT from live. DEVELOPER: replace this slot with the existing live reviews component unchanged (six reviewers). Only real, attributable reviews. -->
<section class="sec" id="stories"><div class="wrap"><div style="text-align:center"><span class="eyebrow rv">Reviews from our readers and participants</span><h2 class="h2 rv">What those who walked this path <em>with Ranu say.</em></h2></div>
<div class="stor rv"><q>The session was peaceful, insightful, and easy to follow.</q><small>Robert Walker · Google review</small></div><p class="small rv" style="text-align:center;margin-top:22px;color:var(--muted)">Experience differs from person to person, and no result is guaranteed. Reviews are shown as published on Google.</p></div></section>
<section class="sec alt" id="resources"><div class="wrap"><span class="eyebrow rv">Journal</span><h2 class="h2 rv" style="--d:.05s">Notes from <em>the practice.</em></h2><p class="lead rv" style="--d:.1s">Practical reads, plus new ones for 2027.</p><div class="postgrid"><a class="post rv" href="/blog/best-new-year-2027-goals-coach"><small>New Year 2027 · 6 min read</small><h3>Best New Year 2027 Goals Coach: How to Choose One</h3><p>How to choose a goals or life coach for 2027: questions to ask, red flags, what coaching can and cannot do, and what a good first session looks like.</p><span class="link-u">Read →</span></a><a class="post rv" href="/blog/new-year-2027-resolutions-30-day-alternative"><small>New Year 2027 · 6 min read</small><h3>New Year 2027: Why Resolutions Fade, and a 30-Day Alternative</h3><p>Why New Year resolutions fade by February and a gentler 30-day alternative for 2027: one small daily act, a weekly review and a plan for bad days.</p><span class="link-u">Read →</span></a><a class="post rv" href="/blog/5-minute-meditation-to-start-2027"><small>New Year 2027 · 5 min read</small><h3>A 5-Minute Meditation to Start 2027</h3><p>A simple five-minute breath meditation to begin the new year: how to sit, what to do when your mind wanders, and how to make it a daily habit.</p><span class="link-u">Read →</span></a><div class="post rv"><small>Journal</small><h3>Why Do I Overthink So Much? How to Take Back Control</h3><!-- DEV: link to the existing live post --></div><div class="post rv"><small>Journal</small><h3>How to Build Self-Confidence When You Feel Stuck</h3><!-- DEV: link to the existing live post --></div><div class="post rv"><small>Journal</small><h3>Why Traditional Goal Setting Doesn't Work</h3><!-- DEV: link to the existing live post --></div></div><p class="small rv" style="margin-top:22px"><a class="link-u" href="/blog">All articles →</a></p></div></section>
<section class="sec " id="faq"><div class="wrap"><div style="text-align:center;max-width:900px;margin:0 auto"><span class="eyebrow rv">Honest answers</span><h2 class="h2 rv" style="--d:.05s">The questions people ask before they write to us.</h2></div><div class="faq" id="faqList"><div class="q open"><button aria-expanded="true" aria-controls="a0" id="b0">Is this therapy?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a0" role="region" aria-labelledby="b0"><div><p>No. This is coaching and education. If anxiety, trauma or low mood is affecting your daily life, please speak to a qualified mental-health professional. We can work alongside that, but we never replace it.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a1" id="b1">Which programme should I start with?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a1" role="region" aria-labelledby="b1"><div><p>It depends on the pattern you want to change. For a small first step, start with the 21-Day Conscious Living programme. If you want to coach others, start with Start Your Coaching Business. Not sure? Tell us in one line and we will suggest where to begin.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a2" id="b2">What happens after I join?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a2" role="region" aria-labelledby="b2"><div><p>You get access to a member area with lessons, worksheets and live-session details, and we agree the schedule in writing first.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a3" id="b3">Do I need to attend live?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a3" role="region" aria-labelledby="b3"><div><p>It depends on the programme. The 1 AM Reset Blueprint is a live three-day intensive with one free make-up session and no recordings. Other formats are confirmed when you enquire.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a4" id="b4">Do you coach people outside India?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a4" role="region" aria-labelledby="b4"><div><p>Yes. Sessions are online, and we can work with your time zone. See the page for NRIs and global Indians.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a5" id="b5">Is there a life coach in Ahmedabad?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a5" role="region" aria-labelledby="b5"><div><p>Yes. The Narayan Presence is based in Ahmedabad and offers online sessions, with in-person options to ask about.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a6" id="b6">What does it cost?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a6" role="region" aria-labelledby="b6"><div><p>Fees depend on the programme and are shared in writing before you decide. The 1 AM Reset Blueprint is listed at ₹2,999.</p></div></div></div></div></div></section>
<section class="sec dark"><span class="mandala" data-mandala="small" aria-hidden="true">
<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
<circle r="98" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0s" />
<circle r="80" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.3s" />
<circle r="56" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.6s" />
<circle r="36" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.9s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(0)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.5s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(22.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.57s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(45)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.64s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(67.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.71s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(90)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.78s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(112.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.85s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(135)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.92s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(157.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 0.99s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(180)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.06s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(202.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.13s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(225)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.2s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(247.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.27s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(270)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.34s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(292.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.41s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(315)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.48s" />
<ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(337.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.55s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(22.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.2s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(67.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.29s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(112.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.38s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(157.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.47s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(202.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.56s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(247.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.65s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(292.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.74s" />
<ellipse cx="0" cy="-44" rx="5" ry="15" transform="rotate(337.5)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.83s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(0)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.9s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(45)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 1.98s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(90)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.06s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(135)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.14s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(180)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.22s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(225)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.3s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(270)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.38s" />
<path d="M0 -34 Q 5 -20 0 -4 Q -5 -20 0 -34" transform="rotate(315)" pathLength="1" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" style="animation-delay: 2.46s" />
</svg>

</span><div class="wrap"><div style="text-align:center;max-width:820px;margin:0 auto"><h2 class="h2 rv">Begin with one situation <em>that needs clarity.</em></h2><p class="lead rv">Pick the pathway that matches where you are today.</p><div class="cta-row rv" style="justify-content:center;margin-top:26px"><a class="btn btn-gold mag" href="#begin">Explore the Academy <span class="arrow">→</span></a><a class="btn btn-line mag" href="#begin-biz">Explore Presence Business</a></div></div></div></section>
<section class="sec contact" id="enquire"><div class="wrap cgrid">
<div><span class="eyebrow rv" style="color:var(--gold)">Begin</span><h2 class="h2 rv" style="--d:.05s">Begin with <em>one situation that needs clarity.</em></h2>
<p class="lead rv" style="--d:.1s">A few lines is enough. Nobody will pressure you.</p>
<div class="next rv" style="--d:.15s"><div><b>1</b><span>Tell us briefly where you are and which pathway interests you.</span></div><div><b>2</b><span>We reply in writing, and say honestly if something else fits better.</span></div><div><b>3</b><span>If you choose to join, the schedule, fees and terms are agreed in writing first.</span></div></div>
<p class="disc rv">Please do not share medical diagnoses or detailed health history in this form. Fees, session length and cancellation terms are given to you in writing before you agree to anything.</p></div>
<form class="form rv" id="enq" style="--d:.1s;max-width:none;margin-top:0" data-mail="thenarayanpresence@gmail.com" novalidate>
<div class="field"><label for="fn">Your name</label><input id="fn" name="fn" autocomplete="name" required placeholder="First and last name"></div>
<div class="field"><label for="fe">Email</label><input id="fe" name="fe" type="email" autocomplete="email" required placeholder="you@example.com"></div>
<div class="field"><label for="fp">WhatsApp or phone <span style="font-weight:400;opacity:.7">(optional)</span></label><input id="fp" name="fp" type="tel" autocomplete="tel" placeholder="Include country code"></div>
<div class="field"><label for="ft">What would you like to talk about?</label><select id="ft" name="ft"><optgroup label="Services"><option>Life Coaching</option><option>Personal Transformation</option><option>Healing &amp; Reiki</option><option>Meditation &amp; Mindfulness</option><option>1 AM Reset Blueprint</option></optgroup><optgroup label="Life transformation programmes"><option>Clear Mind &amp; Life Clarity</option><option>Emotional Awareness &amp; Self-Mastery</option><option>Conscious Relationships</option><option>Conscious Parenting</option><option>21-Day Conscious Living</option><option>N-A-R-A-Y-A-N Daily Practice</option><option>108-Day Narayan Journey</option></optgroup><optgroup label="Coaching business programmes"><option>Start Your Coaching Business</option><option>Coaching Offer Creation</option><option>Create Your Online Course</option><option>Build Your Coaching Website</option><option>Build Your Coaching Funnel</option><option>Automate Your Coaching Business</option><option>AI for Coaches</option><option>Build a Coaching Membership</option></optgroup><option selected>Not sure yet, help me choose</option></select></div>
<div class="field"><label for="fm">A few words about what is going on</label><textarea id="fm" name="fm" rows="4" placeholder="Share only what you are comfortable with."></textarea></div>
<label class="chk"><input type="checkbox" id="fc" name="fc"><span>I agree that The Narayan Presence may use these details to reply to me. I understand this is coaching and education, not medical or therapeutic care.</span></label>
<button class="btn btn-gold mag" type="submit" data-track="form_submit">Request my conversation <span class="arrow">→</span></button>
<div class="status" id="enqStatus" role="status" aria-live="polite"></div>
</form></div></section>
</main>
<footer>
  <div class="wrap">
    <div class="cols">
      <div style="max-width:340px"><div class="fb">The Narayan Presence</div><p style="margin-top:12px">Transform Lives. Build Your Potential. Live Consciously.</p></div>
      <nav aria-label="Services"><b style="color:var(--gold);font-size:12px;letter-spacing:.14em;text-transform:uppercase">Services</b><a href="/life-coaching">Life Coaching</a><a href="/personal-transformation">Personal Transformation</a><a href="/reiki-healing">Healing &amp; Reiki</a><a href="/meditation-mindfulness">Meditation &amp; Mindfulness</a><a href="/programmes">Programmes &amp; Courses</a></nav>
      <nav aria-label="Programmes"><b style="color:var(--gold);font-size:12px;letter-spacing:.14em;text-transform:uppercase">Popular programmes</b><a href="/programmes/clear-mind-life-clarity">Clear Mind &amp; Life Clarity</a><a href="/programmes/emotional-awareness">Emotional Awareness &amp; Self-Mastery</a><a href="/programmes/conscious-relationships">Conscious Relationships</a><a href="/programmes/conscious-parenting">Conscious Parenting</a></nav>
      <nav aria-label="Locations and more"><b style="color:var(--gold);font-size:12px;letter-spacing:.14em;text-transform:uppercase">Locations</b><a href="/life-coach-ahmedabad">Life coach in Ahmedabad</a><a href="/life-coach-for-nri">Life coach for NRIs &amp; global</a><a href="/blog">Blog</a><a href="mailto:thenarayanpresence@gmail.com">thenarayanpresence@gmail.com</a></nav>
    </div>
    <small>© The Narayan Presence. Coaching and education, not medical, psychological or therapeutic care. Nothing on this page diagnoses, treats or cures any condition, and no result is guaranteed. If you are in distress, contact a qualified professional or your local emergency number. In India you can call Tele-MANAS on 14416.</small>
  </div>
</footer>
<div class="sticky" id="sticky"><a class="btn btn-gold" href="#enquire" data-track="sticky_cta">Book a conversation <span class="arrow">→</span></a></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

definePageMeta({
  layout: 'website'
})

useHead({
  title: "Life Coaching & Programmes in India | The Narayan Presence",
  titleTemplate: '%s',
  meta: [
    {
        "name": "description",
        "content": "Online life coaching, transformation programmes, Reiki and meditation with Ranu P. in Ahmedabad, plus courses for coaches. Open worldwide."
    },
    {
        "name": "robots",
        "content": "index,follow,max-image-preview:large"
    },
    {
        "name": "theme-color",
        "content": "#171B48"
    },
    {
        "property": "og:type",
        "content": "website"
    },
    {
        "property": "og:site_name",
        "content": "The Narayan Presence"
    },
    {
        "property": "og:title",
        "content": "Life Coaching & Programmes in India | The Narayan Presence"
    },
    {
        "property": "og:description",
        "content": "Online life coaching, transformation programmes, Reiki and meditation with Ranu P. in Ahmedabad, plus courses for coaches. Open worldwide."
    }
],
  link: [
    {
        "rel": "icon",
        "href": "/assets/logo.webp"
    },
    {
        "rel": "preconnect",
        "href": "https://fonts.googleapis.com"
    },
    {
        "rel": "preconnect",
        "href": "https://fonts.gstatic.com",
        "crossorigin": ""
    },
    {
        "rel": "stylesheet",
        "href": "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=DM+Sans:wght@400;500;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap"
    },
    {
        "rel": "canonical",
        "href": "https://digitalcoach.narayanpresence.com/"
    }
],
  script: [
    {
        "type": "application/ld+json",
        "innerHTML": "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/#org\",\n   \"name\": \"The Narayan Presence\",\n   \"url\": \"https://digitalcoach.narayanpresence.com/\",\n   \"logo\": \"https://digitalcoach.narayanpresence.com/logo.webp\",\n   \"email\": \"thenarayanpresence@gmail.com\"\n  },\n  {\n   \"@type\": \"Person\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/#ranu\",\n   \"name\": \"Ranu P.\",\n   \"jobTitle\": \"Life Transformation Coach & Healer\",\n   \"worksFor\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/#org\"\n   },\n   \"image\": \"https://digitalcoach.narayanpresence.com/ranu-patel.webp\",\n   \"address\": {\n    \"@type\": \"PostalAddress\",\n    \"addressLocality\": \"Ahmedabad\",\n    \"addressCountry\": \"IN\"\n   },\n   \"knowsAbout\": [\n    \"Mindfulness\",\n    \"Self-reflection\",\n    \"NLP\",\n    \"Narayan Reiki\",\n    \"Life coaching\"\n   ]\n  },\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/#org-home\",\n   \"name\": \"The Narayan Presence\",\n   \"url\": \"https://digitalcoach.narayanpresence.com/\",\n   \"slogan\": \"Transform Lives. Build Your Potential. Live Consciously.\",\n   \"founder\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/#ranu\"\n   },\n   \"email\": \"thenarayanpresence@gmail.com\"\n  },\n  {\n   \"@type\": \"WebSite\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/#site\",\n   \"url\": \"https://digitalcoach.narayanpresence.com/\",\n   \"name\": \"The Narayan Presence\",\n   \"inLanguage\": \"en-IN\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/\",\n   \"url\": \"https://digitalcoach.narayanpresence.com/\",\n   \"name\": \"Life Coaching & Programmes in India | The Narayan Presence\",\n   \"description\": \"Online life coaching, transformation programmes, Reiki and meditation with Ranu P. in Ahmedabad, plus courses for coaches. Open worldwide.\",\n   \"isPartOf\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/#site\"\n   }\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is this therapy?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. This is coaching and education. If anxiety, trauma or low mood is affecting your daily life, please speak to a qualified mental-health professional. We can work alongside that, but we never replace it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which programme should I start with?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the pattern you want to change. For a small first step, start with the 21-Day Conscious Living programme. If you want to coach others, start with Start Your Coaching Business. Not sure? Tell us in one line and we will suggest where to begin.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens after I join?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You get access to a member area with lessons, worksheets and live-session details, and we agree the schedule in writing first.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do I need to attend live?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the programme. The 1 AM Reset Blueprint is a live three-day intensive with one free make-up session and no recordings. Other formats are confirmed when you enquire.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do you coach people outside India?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Sessions are online, and we can work with your time zone. See the page for NRIs and global Indians.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is there a life coach in Ahmedabad?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. The Narayan Presence is based in Ahmedabad and offers online sessions, with in-person options to ask about.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What does it cost?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Fees depend on the programme and are shared in writing before you decide. The 1 AM Reset Blueprint is listed at ₹2,999.\"\n     }\n    }\n   ]\n  }\n ]\n}"
    }
]
})

onMounted(() => {
  try {
    
    // P.A.U.S.E. tabgroup + ring5 animation
    const pzEl = document.querySelector('.website-exact-root .pz') as HTMLElement | null
    if (pzEl) {
      const pTabs = Array.from(pzEl.querySelectorAll('[role="tab"]'))
      const pPanels = Array.from(pzEl.querySelectorAll('[role="tabpanel"]')) as HTMLElement[]
      const prog = pzEl.querySelector('.ring5 .prog') as SVGGeometryElement | null
      const nds = Array.from(pzEl.querySelectorAll('.ring5 .nd'))
      const pickPause = (i: number) => {
        pTabs.forEach((t, k) => t.setAttribute('aria-selected', String(k === i)))
        pPanels.forEach((p, k) => { p.hidden = k !== i })
        if (prog) prog.style.strokeDashoffset = String(402.1 * (1 - (i + 1) / 5))
        nds.forEach((n, k) => n.classList.toggle('on', k === i))
      }
      pTabs.forEach((t, i) => {
        t.addEventListener('click', () => pickPause(i))
        t.addEventListener('mouseenter', () => pickPause(i))
      })
      pickPause(0)
    }

    const heroEl = document.querySelector('.website-exact-root .hero') as HTMLElement | null
    const orbEl = document.querySelector('.website-exact-root .hero .orb') as HTMLElement | null
    if (heroEl && orbEl) {
      heroEl.addEventListener('mousemove', (e: MouseEvent) => {
        const r = heroEl.getBoundingClientRect()
        const px = ((e.clientX - r.left) / r.width - 0.5) * 2
        const py = ((e.clientY - r.top) / r.height - 0.5) * 2
        orbEl.style.transform = `translate(${(px * 20).toFixed(1)}px, ${(py * 20).toFixed(1)}px)`
      }, { passive: true })
      heroEl.addEventListener('mouseleave', () => {
        orbEl.style.transform = 'translate(0px, 0px)'
      })
    }
    const cv = document.querySelector('.website-exact-root canvas.motes') as HTMLCanvasElement | null
    if (cv && heroEl) {
      const ctx = cv.getContext('2d')
      if (ctx) {
        let W = (cv.width = heroEl.clientWidth)
        let H = (cv.height = heroEl.clientHeight)
        const pts = Array.from({ length: Math.min(70, Math.round((W * H) / 14000)) }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.8 + 0.4,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -Math.random() * 0.28 - 0.05,
          a: Math.random() * 0.6 + 0.25
        }))
        const tick = () => {
          ctx.clearRect(0, 0, W, H)
          for (const p of pts) {
            p.x += p.vx; p.y += p.vy
            if (p.y < 0) p.y = H
            if (p.x < 0) p.x = W
            if (p.x > W) p.x = 0
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(248, 215, 139, ${p.a})`
            ctx.fill()
          }
          requestAnimationFrame(tick)
        }
        tick()
      }
    }

;(function(){
  var root=document.documentElement; root.classList.add('js');
  var reduce=false; /* motion is a deliberate part of this design */
  var nav=document.getElementById('nav'),prog=document.getElementById('prog');
  function onScroll(){
    var y=window.scrollY||0,h=document.documentElement.scrollHeight-window.innerHeight;
    nav.classList.toggle('stuck',y>30);
    prog.style.width=(h>0?y/h*100:0)+'%';
    var st=document.getElementById('steps');
    if(st){var b=st.getBoundingClientRect();var p=Math.min(1,Math.max(0,(window.innerHeight*.8-b.top)/(b.height+120)));st.style.setProperty('--p',(p*100)+'%');}
    var sk=document.getElementById('sticky'),en=document.getElementById('enquire');
    if(sk&&en){var r=en.getBoundingClientRect();var hide=r.top<window.innerHeight*.85&&r.bottom>0;sk.classList.toggle('show',y>500&&!hide);}
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var dr=document.getElementById('drawer');
  document.getElementById('menuBtn').addEventListener('click',function(){dr.classList.add('open');});
  document.getElementById('closeBtn').addEventListener('click',function(){dr.classList.remove('open');});
  dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){dr.classList.remove('open');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dr.classList.remove('open');});

  ;(function initThemeBtn(){
    var tb = document.getElementById('themeBtn');
    if (!tb) return;
    var sunSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    var moonSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    function applyTheme(t) {
      root.setAttribute('data-theme', t);
      root.classList.toggle('dark', t === 'dark');
      root.classList.toggle('light', t === 'light');
      tb.innerHTML = t === 'dark' ? sunSvg : moonSvg;
      try { localStorage.setItem('theme', t); localStorage.setItem('narayan-theme', t); } catch (_) {}
    }
    var saved = null;
    try { saved = localStorage.getItem('narayan-theme') || localStorage.getItem('theme'); } catch (_) {}
    var initial = saved || root.getAttribute('data-theme') || 'dark';
    applyTheme(initial);
    tb.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  })();

  var rv=[].slice.call(document.querySelectorAll('.rv'));
  function showAll(){rv.forEach(function(e){e.classList.add('in');});}
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(e){io.observe(e);});
    setTimeout(showAll,4000);
  }else{showAll();}

  var glow=document.getElementById('glow');
  if(window.matchMedia('(hover:hover)').matches&&!reduce){
    window.addEventListener('pointermove',function(e){glow.style.opacity=1;glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';},{passive:true});
    document.querySelectorAll('.mag').forEach(function(b){
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();var x=(e.clientX-r.left-r.width/2)*.18,y=(e.clientY-r.top-r.height/2)*.28;b.style.transform='translate('+x+'px,'+y+'px)';});
      b.addEventListener('pointerleave',function(){b.style.transform='';});
    });
    document.querySelectorAll('.pcard').forEach(function(c){
      c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();var px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',(px*100)+'%');c.style.setProperty('--my',(py*100)+'%');c.style.transform='perspective(900px) rotateX('+((.5-py)*6)+'deg) rotateY('+((px-.5)*8)+'deg) translateY(-4px)';});
      c.addEventListener('pointerleave',function(){c.style.transform='';});
    });
  }

  /* FAQ accordion (answers are in the HTML, so crawlers read them) */
  document.querySelectorAll('.faq .q button').forEach(function(b){
    b.addEventListener('click',function(){
      var q=b.parentNode,o=q.classList.contains('open');
      q.classList.toggle('open',!o);b.setAttribute('aria-expanded',!o);
    });
  });

  /* P.A.U.S.E. tabs */
  var lw=document.getElementById('letters');
  if(lw){
    var ls=[].slice.call(lw.querySelectorAll('.letter')),ps=[].slice.call(document.querySelectorAll('.pp'));
    var bl=document.querySelector('.big-l');function pick(i){ls.forEach(function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');});ps.forEach(function(p,j){p.classList.toggle('on',j===i);});if(bl)bl.textContent=ls[i].querySelector('b').textContent;}
    ls.forEach(function(b,i){b.addEventListener('click',function(){pick(i);});b.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches)pick(i);});});
    pick(0);
  }

  /* breathing practice: 4s in, 6s out, 6 rounds = 60 seconds */
  var bb=document.getElementById('bb');
  if(bb){
    var bc=document.getElementById('bc'),bt=document.getElementById('bt'),running=false,timers=[];
    function clear(){timers.forEach(clearTimeout);timers=[];}
    function stop(msg){running=false;clear();bc.style.transition='transform 1s ease-out';bc.style.transform='scale(.62)';bt.textContent=msg||'Ready';bb.textContent='Start 60 seconds';}
    function round(n){
      if(!running)return;
      if(n>=6){stop('Well done. Notice how you feel.');return;}
      bt.textContent='Breathe in';bc.style.transition=reduce?'none':'transform 4s ease-in-out';bc.style.transform='scale(1)';
      timers.push(setTimeout(function(){if(!running)return;bt.textContent='Breathe out slowly';bc.style.transition=reduce?'none':'transform 6s ease-in-out';bc.style.transform='scale(.62)';},4000));
      timers.push(setTimeout(function(){round(n+1);},10000));
    }
    bb.addEventListener('click',function(){
      if(running){stop('Stopped. Return to normal breathing.');return;}
      running=true;bb.textContent='Stop';round(0);
    });
  }

  /* blog links: the developer fills window.NP_BLOG_URLS = {slug:'/blog/slug'}; until then cards stay plain text */
  document.querySelectorAll('.relc[data-slug]').forEach(function(c){
    var m=window.NP_BLOG_URLS||{},u=m[c.getAttribute('data-slug')];
    if(u){var a=document.createElement('a');a.className=c.className;a.href=u;a.innerHTML=c.innerHTML;c.parentNode.replaceChild(a,c);}
  });

  /* enquiry form: posts to window.NP_FORM_ENDPOINT when set, otherwise opens the visitor's email app addressed to the studio */
  var f=document.getElementById('enq');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var st=document.getElementById('enqStatus');st.classList.add('show');
      var d={name:f.fn.value.trim(),email:f.fe.value.trim(),phone:f.fp.value.trim(),topic:f.ft.value,message:f.fm.value.trim(),consent:f.fc.checked,source:location.pathname};
      if(!d.name||!/^\S+@\S+\.\S+$/.test(d.email)||!d.consent){st.textContent='Please add your name, a valid email address and tick the consent box.';return;}
      if(window.dataLayer)window.dataLayer.push({event:'enquiry_submit',page:d.source,topic:d.topic});
      if(window.NP_FORM_ENDPOINT){
        fetch(window.NP_FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
          .then(function(r){if(!r.ok)throw 0;st.textContent='Thank you, '+d.name.split(' ')[0]+'. Your message has reached us. We will reply by email with a suggested next step.';f.reset();})
          .catch(function(){st.textContent='That did not go through. Please email '+f.getAttribute('data-mail')+' and we will reply.';});
      }else{
        var body='Name: '+d.name+'\nEmail: '+d.email+'\nPhone/WhatsApp: '+d.phone+'\nTopic: '+d.topic+'\n\n'+d.message;
        location.href='mailto:'+f.getAttribute('data-mail')+'?subject='+encodeURIComponent('Enquiry: '+d.topic)+'&body='+encodeURIComponent(body);
        st.textContent='Your email app should open with your message ready to send. If it does not, write to '+f.getAttribute('data-mail')+'.';
      }
    });
  }
  document.addEventListener('click',function(e){var t=e.target.closest('[data-track]');if(t&&window.dataLayer)window.dataLayer.push({event:'cta_click',cta:t.getAttribute('data-track'),page:location.pathname});});

  /* hero particles */
  var cv=document.getElementById('fx');
  if(cv&&!reduce){
    var ctx=cv.getContext('2d'),W,H,P=[],N=40;
    function size(){var r=cv.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height;}
    size();window.addEventListener('resize',size);
    for(var i=0;i<N;i++){P.push({x:Math.random(),y:Math.random(),r:Math.random()*2+.6,s:Math.random()*.00006+.00002,a:Math.random()*.5+.15,p:Math.random()*6});}
    (function loop(t){
      ctx.clearRect(0,0,W,H);
      P.forEach(function(q){q.y-=q.s*16;if(q.y<-.02){q.y=1.02;q.x=Math.random();}
        var x=q.x*W+Math.sin(t*.0005+q.p)*18,y=q.y*H;ctx.beginPath();ctx.arc(x,y,q.r,0,6.283);ctx.fillStyle='rgba(217,170,85,'+q.a+')';ctx.fill();});
      requestAnimationFrame(loop);
    })(0);
  }

  /* programme pre-select: ?programme=Name or any link with data-prog */
  (function(){var sel=document.getElementById('ft');if(!sel)return;
    function set(v){if(!v)return;for(var i=0;i<sel.options.length;i++){if(sel.options[i].text.toLowerCase()===v.toLowerCase()){sel.selectedIndex=i;return;}}}
    try{var q=new URLSearchParams(location.search).get('programme');if(q)set(q);}catch(e){}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-prog]');if(a){set(a.getAttribute('data-prog'));}});
  })();

  /* 3D pointer tilt, parallax, flip cards, dropdown nav */
  (function(){
    var reduce=false; /* motion is a deliberate part of this design */
    var s=document.querySelector('.s3d'),hero=document.getElementById('top');
    if(s&&hero&&!reduce){hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;s.style.setProperty('--ry',(x*16)+'deg');s.style.setProperty('--rx',(-y*12)+'deg');});hero.addEventListener('pointerleave',function(){s.style.setProperty('--ry','0deg');s.style.setProperty('--rx','0deg');});}
    var px=[].slice.call(document.querySelectorAll('[data-speed]'));
    if(px.length&&!reduce){var tick=false;function upd(){tick=false;var h=window.innerHeight;px.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-100||r.top>h+100)return;var c=(r.top+r.height/2-h/2);el.style.transform='translate3d(0,'+(c*parseFloat(el.getAttribute('data-speed')))+'px,0)';});}
      window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});upd();}
    [].forEach.call(document.querySelectorAll('.flip'),function(f){f.addEventListener('click',function(){f.classList.toggle('on');});});
    [].forEach.call(document.querySelectorAll('.ill'),function(el){if('IntersectionObserver' in window){new IntersectionObserver(function(en,o){en.forEach(function(x){if(x.isIntersecting){el.classList.add('in');o.unobserve(el);}});},{threshold:.3}).observe(el);}else{el.classList.add('in');}});
    [].forEach.call(document.querySelectorAll('.dd>button'),function(b){b.addEventListener('click',function(){var d=b.parentNode,o=d.classList.contains('open');[].forEach.call(document.querySelectorAll('.dd.open'),function(x){x.classList.remove('open');b.setAttribute('aria-expanded','false');});if(!o){d.classList.add('open');b.setAttribute('aria-expanded','true');}});});
    document.addEventListener('click',function(e){if(!e.target.closest('.dd')){[].forEach.call(document.querySelectorAll('.dd.open'),function(x){x.classList.remove('open');});}});
  })();

})();
  } catch (e) {
    console.warn('Website page init:', e)
  }
})
</script>

<style>


/* Layout idea: editorial scroll in alternating dark and light chapters; big serif type, gold as the single accent. */
:root{
  --bg:#F8F5EF; --bg2:#EDE4D3; --fg:#171B48; --body:#3a3753; --muted:#55526e;
  --accent:#7A5718; --gold:#D9AA55; --navy:#171B48; --ink:#0f1233;
  --card:#ffffff; --line:rgba(23,27,72,.16);
  --serif:'Fraunces',Georgia,'Times New Roman',serif; --sans:'DM Sans',system-ui,-apple-system,'Segoe UI',sans-serif;
  color-scheme:light;
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    --bg:#0f1233; --bg2:#141845; --fg:#F8F5EF; --body:#d6d6ea; --muted:#b4b4d4; --accent:#D9AA55;
    --card:#1b1f55; --line:rgba(248,245,239,.18); color-scheme:dark;
  }
}
:root[data-theme="dark"]{
  --bg:#0f1233; --bg2:#141845; --fg:#F8F5EF; --body:#d6d6ea; --muted:#b4b4d4; --accent:#D9AA55;
  --card:#1b1f55; --line:rgba(248,245,239,.18); color-scheme:dark;
}
.dark{
  --bg:#171B48; --bg2:#0f1233; --fg:#F8F5EF; --body:#d6d6ea; --muted:#b4b4d4; --accent:#D9AA55;
  --card:rgba(255,255,255,.07); --line:rgba(248,245,239,.2); color-scheme:dark;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--body);font-family:var(--sans);font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3{font-family:var(--serif);color:var(--fg);font-weight:400;margin:0;text-wrap:balance}
p{margin:0}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
button{font-family:inherit;cursor:pointer;color:inherit}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px;border-radius:6px}
.wrap{max-width:1280px;margin:0 auto;padding:0 clamp(18px,4vw,48px)}
section{position:relative}
.sec{background:var(--bg);color:var(--body);padding:clamp(80px,11vw,150px) 0}
.sec.alt{background:var(--bg2)}
.eyebrow{display:inline-flex;align-items:center;gap:12px;font-size:13px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:var(--accent)}
.eyebrow::before{content:"";width:34px;height:1.5px;background:currentColor}
.h2{font-size:clamp(36px,5.2vw,68px);line-height:1.08;letter-spacing:-.02em;margin-top:18px}
.lead{font-size:clamp(17px,1.5vw,20px);max-width:620px;color:var(--body);margin-top:22px}
em{font-style:italic;font-weight:300}
.gold-text{background:linear-gradient(100deg,#D9AA55 0%,#f4dca4 40%,#D9AA55 60%,#b9862f 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
@keyframes shine{to{background-position:-220% 0}}
.btn{display:inline-flex;align-items:center;gap:10px;padding:17px 30px;border-radius:999px;font-weight:700;font-size:16px;border:1.5px solid transparent;transition:transform .25s,box-shadow .25s,background .25s;position:relative}
.btn-gold{background:var(--gold);color:var(--ink)}
.btn-gold:hover{box-shadow:0 18px 40px -16px rgba(217,170,85,.9);transform:translateY(-2px)}
.btn-line{border-color:currentColor;color:var(--fg)}
.btn-line:hover{background:var(--fg);color:var(--bg)}
.dark .btn-line:hover{background:var(--fg);color:var(--ink)}
.arrow{transition:transform .25s}
.btn:hover .arrow,.link:hover .arrow{transform:translateX(5px)}

/* progress + glow */
#prog{position:fixed;left:0;top:0;height:3px;width:0;background:linear-gradient(90deg,#D9AA55,#f4dca4);z-index:100}
#glow{position:fixed;left:0;top:0;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;pointer-events:none;z-index:1;background:radial-gradient(circle,rgba(217,170,85,.16),transparent 65%);opacity:0;transition:opacity .4s;mix-blend-mode:screen}
@media (hover:none){#glow{display:none}}

/* nav */
header.nav{position:fixed;inset:0 0 auto 0;z-index:90;transition:background .3s,backdrop-filter .3s,padding .3s,border-color .3s;padding:20px 0;border-bottom:1px solid transparent;color:#F8F5EF}
header.nav.stuck{background:rgba(15,18,51,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:10px 0;border-color:rgba(248,245,239,.14)}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:20px}
.brand{display:flex;align-items:center;gap:12px;font-family:var(--serif);font-size:21px;color:#F8F5EF;white-space:nowrap}
.brand img{width:46px;height:46px;border-radius:50%;background:#fff;padding:2px}
.links{display:flex;gap:26px;font-size:15px;font-weight:500}
.links a{position:relative;padding:6px 0;color:#F8F5EF}
.links a::after{content:"";position:absolute;left:0;bottom:0;height:1.5px;width:0;background:var(--gold);transition:width .3s}
.links a:hover::after{width:100%}
.nav-r{display:flex;align-items:center;gap:14px}
.icon-btn{background:transparent;border:1.5px solid rgba(248,245,239,.4);width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#F8F5EF}
.icon-btn:hover{border-color:var(--gold);color:var(--gold)}
.nav .btn{padding:12px 22px;font-size:15px}
.login{font-weight:500;font-size:15px;color:#F8F5EF}
#menuBtn{display:none}
@media (max-width:1080px){
  .links{display:none}
  #menuBtn{display:grid}
  .login{display:none}
}
#drawer{position:fixed;inset:0;background:#0f1233;z-index:95;display:none;flex-direction:column;justify-content:center;gap:6px;padding:40px clamp(24px,8vw,80px);color:#F8F5EF}
#drawer.open{display:flex}
#drawer a{font-family:var(--serif);font-size:clamp(30px,8vw,48px);padding:6px 0;color:#F8F5EF;border-bottom:1px solid rgba(248,245,239,.14)}
#drawer a:hover{color:var(--gold)}
#closeBtn{position:absolute;right:20px;top:20px}

/* hero */
#top{background:radial-gradient(1000px 640px at 78% 18%,rgba(217,170,85,.22),transparent 62%),linear-gradient(165deg,#171B48 0%,#0f1233 70%);color:#F8F5EF;padding:clamp(130px,16vw,190px) 0 clamp(70px,9vw,110px);overflow:hidden}
#top h1,#top .lead{color:#F8F5EF}
#fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.hero-grid{position:relative;display:grid;grid-template-columns:1.25fr .75fr;gap:clamp(30px,5vw,80px);align-items:center}
@media (max-width:960px){.hero-grid{grid-template-columns:1fr}}
.kick{display:inline-flex;gap:12px;align-items:center;font-size:13px;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--gold);margin-bottom:26px}
.kick::before{content:"";width:34px;height:1.5px;background:var(--gold)}
h1.big{font-size:clamp(46px,8.4vw,118px);line-height:.98;letter-spacing:-.035em;color:#F8F5EF}
h1.big .w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.08em}
h1.big .w>span{display:inline-block;transform:translateY(105%);animation:rise 1s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*.09s + .1s)}
@keyframes rise{to{transform:none}}
.hero-sub{font-size:clamp(18px,1.7vw,22px);max-width:560px;margin:32px 0 42px;color:#d9d9ee}
.cta-row{display:flex;flex-wrap:wrap;gap:16px}
#top .btn-line{color:#F8F5EF}
.emblem{position:relative;width:min(440px,78vw);aspect-ratio:1;margin:0 auto;display:grid;place-items:center}
.emblem .ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(217,170,85,.55);animation:spin 40s linear infinite}
.emblem .ring.r2{inset:9%;border-style:dashed;border-color:rgba(217,170,85,.35);animation-duration:60s;animation-direction:reverse}
.emblem .ring::after{content:"";position:absolute;top:-6px;left:50%;width:12px;height:12px;border-radius:50%;background:var(--gold);box-shadow:0 0 22px 4px rgba(217,170,85,.7)}
.emblem .disc{width:62%;aspect-ratio:1;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 40px 90px -30px rgba(0,0,0,.7);animation:float 7s ease-in-out infinite}
.emblem .disc img{width:88%;border-radius:50%}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{50%{transform:translateY(-14px)}}

/* marquee */
.marq{background:var(--gold);color:var(--ink);overflow:hidden;white-space:nowrap;border-block:1px solid rgba(15,18,51,.25)}
.marq-track{display:inline-flex;gap:46px;padding:16px 0;animation:marq 38s linear infinite;font-family:var(--serif);font-size:24px}
.marq-track span::after{content:"✦";margin-left:46px;font-size:16px;vertical-align:middle}
@keyframes marq{to{transform:translateX(-50%)}}
.marq:hover .marq-track{animation-play-state:paused}

/* pathways split */
.split{display:flex;gap:18px;margin-top:56px;min-height:520px}
.pane{flex:1 1 0;border-radius:28px;padding:clamp(28px,3vw,48px);position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;gap:16px;transition:flex .6s cubic-bezier(.2,.8,.2,1);text-align:left;border:0;min-height:420px}
.pane.life{background:linear-gradient(160deg,#171B48,#2a2f78);color:#F8F5EF}
.pane.biz{background:linear-gradient(160deg,#EDE4D3,#D9AA55);color:#0f1233}
.pane .num{position:absolute;top:22px;right:30px;font-family:var(--serif);font-size:120px;line-height:1;opacity:.18}
.pane h3{font-size:clamp(30px,3.4vw,48px);line-height:1.1;color:inherit}
.pane p{max-width:420px;color:inherit;opacity:.92}
.pane .more{font-weight:700;display:inline-flex;gap:10px;align-items:center}
.split:hover .pane,.split:focus-within .pane{flex:.8 1 0}
.split .pane:hover,.split .pane:focus-visible{flex:1.5 1 0}
@media (max-width:860px){.split{flex-direction:column;min-height:0}.split:hover .pane,.split .pane:hover{flex:1 1 auto}}

/* programmes */
.tabs{display:flex;flex-wrap:wrap;gap:12px;margin-top:40px}
.tab{border:1.5px solid var(--fg);background:transparent;color:var(--fg);padding:13px 26px;border-radius:999px;font-weight:700;font-size:15px;transition:all .25s}
.tab[aria-selected="true"]{background:var(--fg);color:var(--bg)}
.dark .tab[aria-selected="true"]{color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:22px;margin-top:40px}
.pcard{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:32px;display:flex;flex-direction:column;gap:14px;min-height:260px;position:relative;overflow:hidden;transition:transform .2s ease-out,box-shadow .3s;transform-style:preserve-3d}
.pcard::before{content:"";position:absolute;inset:0;background:radial-gradient(260px circle at var(--mx,50%) var(--my,0%),rgba(217,170,85,.22),transparent 70%);opacity:0;transition:opacity .3s}
.pcard:hover::before{opacity:1}
.pcard:hover{box-shadow:0 30px 60px -34px rgba(15,18,51,.55)}
.pcard .tag{font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--accent)}
.pcard h3{font-size:26px;line-height:1.2;position:relative}
.pcard p{color:var(--muted);font-size:15px;position:relative}
.link{margin-top:auto;font-weight:700;color:var(--fg);display:inline-flex;gap:8px;position:relative}
.fade-swap{animation:swap .5s ease}
@keyframes swap{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

/* PAUSE */
.pause{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(30px,5vw,80px);margin-top:56px;align-items:stretch}
@media (max-width:900px){.pause{grid-template-columns:1fr}}
.letters{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.letter{display:flex;align-items:center;gap:22px;padding:18px 6px;border:0;border-bottom:1px solid var(--line);background:transparent;text-align:left;color:var(--body);transition:padding .3s,color .3s}
.letter b{font-family:var(--serif);font-weight:400;font-size:48px;line-height:1;width:56px;color:var(--muted);transition:color .3s}
.letter span{font-size:20px;font-weight:700}
.letter[aria-selected="true"]{padding-left:22px;color:var(--fg)}
.letter[aria-selected="true"] b{color:var(--accent)}
.stage{border-radius:28px;padding:clamp(30px,4vw,56px);background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;gap:18px;min-height:340px;position:relative;overflow:hidden}
.stage .big-l{position:absolute;right:20px;bottom:-60px;font-family:var(--serif);font-size:340px;line-height:1;color:var(--accent);opacity:.14}
.stage h3{font-size:clamp(32px,4vw,54px)}
.stage p{max-width:460px;font-size:19px;position:relative}

/* daily practice */
.n7{display:grid;grid-template-columns:repeat(7,1fr);gap:14px;margin-top:48px}
@media (max-width:900px){.n7{grid-template-columns:repeat(auto-fill,minmax(110px,1fr))}}
.n7 div{border:1px solid var(--line);background:var(--card);border-radius:20px;padding:26px 10px 20px;text-align:center;transition:transform .3s,border-color .3s}
.n7 div:hover{transform:translateY(-8px);border-color:var(--gold)}
.n7 b{display:block;font-family:var(--serif);font-weight:400;font-size:52px;line-height:1;color:var(--fg)}
.n7 small{display:block;margin-top:10px;font-size:12px;color:var(--muted)}

/* steps */
.steps{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:60px}
@media (max-width:900px){.steps{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.steps{grid-template-columns:1fr}}
.steps::before{content:"";position:absolute;left:0;top:34px;height:1.5px;background:var(--gold);width:var(--p,0%);transition:width .4s}
.step{padding-top:70px;position:relative}
.step::before{content:"";position:absolute;top:26px;left:0;width:16px;height:16px;border-radius:50%;background:var(--bg2);border:2px solid var(--gold)}
.step .no{font-family:var(--serif);font-size:20px;color:var(--accent);position:absolute;top:0;left:30px;line-height:2.4}
.step h3{font-size:25px;margin-bottom:10px}
.step p{font-size:15px;color:var(--muted)}

/* founder, stories */
.two{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(30px,6vw,90px);align-items:center}
@media (max-width:900px){.two{grid-template-columns:1fr}}
.photo{aspect-ratio:4/5;border-radius:28px;border:1.5px dashed var(--accent);display:grid;place-items:center;text-align:center;padding:30px;color:var(--muted);background:var(--card)}
.stories{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px;margin-top:40px}
.story{border:1px solid var(--line);border-radius:22px;padding:30px;background:var(--card);color:var(--body)}
.story q{display:block;font-family:var(--serif);font-size:22px;line-height:1.4;color:var(--fg);quotes:none;margin-bottom:18px}
.empty-note{border:1.5px dashed var(--line);border-radius:22px;padding:34px;color:var(--muted);margin-top:40px;max-width:640px}

/* cards trio */
.trio{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:22px;margin-top:50px}
.tcard{border-radius:28px;padding:38px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:16px}
.tcard h3{font-size:30px}
.chat{background:var(--bg2);border-radius:16px;padding:16px;font-size:15px;color:var(--body);border:1px solid var(--line)}
.chat .you{margin-top:10px;background:var(--gold);color:var(--ink);padding:10px 14px;border-radius:14px;margin-left:auto;width:fit-content;max-width:90%;font-weight:500}

/* faq */
.faq{max-width:900px;margin:50px auto 0}
.q{border-bottom:1px solid var(--line)}
.q button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:18px;background:none;border:0;padding:26px 0;text-align:left;font-family:var(--serif);font-size:clamp(21px,2.4vw,28px);color:var(--fg)}
.q .pm{font-family:var(--sans);font-size:30px;color:var(--accent);transition:transform .3s;line-height:1}
.q.open .pm{transform:rotate(45deg)}
.q .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s}
.q.open .a{grid-template-rows:1fr}
.q .a>div{overflow:hidden}
.q .a p{padding-bottom:26px;max-width:720px}

/* contact */
.contact{background:radial-gradient(900px 500px at 15% 0%,rgba(217,170,85,.2),transparent 60%),linear-gradient(160deg,#171B48,#0f1233);color:#F8F5EF}
.form{display:grid;gap:16px;margin-top:34px;max-width:560px}
.field label{display:block;font-size:14px;font-weight:700;margin-bottom:8px;color:var(--fg)}
.field input,.field select,.field textarea{width:100%;padding:15px 18px;border-radius:14px;border:1.5px solid var(--line);background:rgba(255,255,255,.08);color:var(--fg);font:inherit}
.field select option{color:#171B48}
.field input::placeholder,.field textarea::placeholder{color:var(--muted)}
.status{padding:14px 18px;border-radius:14px;background:rgba(217,170,85,.16);border:1px solid var(--gold);color:var(--fg);display:none;font-size:15px}
.status.show{display:block}
.mail{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.mail input{flex:1 1 220px;padding:15px 18px;border-radius:999px;border:1.5px solid var(--line);background:rgba(255,255,255,.08);color:var(--fg);font:inherit}
.mail input::placeholder{color:var(--muted)}

footer{background:#0f1233;color:#c4c4e0;padding:70px 0 40px}
footer .cols{display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between}
footer .fb{font-family:var(--serif);font-size:30px;color:#F8F5EF}
footer nav{display:flex;flex-wrap:wrap;gap:12px 32px;font-size:15px}
footer nav a:hover{color:var(--gold)}
footer small{display:block;margin-top:44px;color:#a3a3c8;font-size:13px}

/* reveal */
.js .rv{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:var(--d,0s)}
.js .rv.in{opacity:1;transform:none}


/* ====== service-page additions (same tokens as the home page) ====== */
html{scroll-padding-top:90px}
.crumb{font-size:14px;color:#c4c4e2;margin-bottom:22px;position:relative}
.crumb a{color:#c4c4e2}.crumb a:hover{color:var(--gold)}
.trustrow{display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:38px;font-size:14px;color:#cfcfe8;position:relative}
.trustrow span{display:inline-flex;gap:10px;align-items:center}
.trustrow span::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 12px 2px rgba(217,170,85,.6)}
.art{width:min(460px,84vw);aspect-ratio:1;margin:0 auto;position:relative}
.art svg{width:100%;height:100%;overflow:visible;display:block}
.art .spin{transform-origin:200px 200px;animation:spin 70s linear infinite}
.art .spin2{transform-origin:200px 200px;animation:spin 110s linear infinite reverse}
.art .draw{stroke-dasharray:760;stroke-dashoffset:760;animation:draw 5s ease-out .4s forwards}
.art .pulse{animation:pulse 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.art .bloom{transform-origin:200px 215px;animation:bloom 9s ease-in-out infinite}
.art .halo{transform-origin:200px 200px;animation:halo 7s ease-out infinite;opacity:0}
.art .breathe{transform-origin:200px 200px;animation:breathe 10s ease-in-out infinite}
.art .wave{animation:drift 14s ease-in-out infinite alternate}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes pulse{50%{opacity:.35;transform:scale(1.5)}}
@keyframes bloom{0%,100%{transform:scale(.82);opacity:.8}45%{transform:scale(1);opacity:1}}
@keyframes halo{0%{transform:scale(.45);opacity:.7}100%{transform:scale(1.35);opacity:0}}
@keyframes breathe{0%,100%{transform:scale(.72)}40%{transform:scale(1)}}
@keyframes drift{from{transform:translateX(-16px)}to{transform:translateX(16px)}}

/* quick answer + Hindi */
.quick{display:grid;grid-template-columns:1.3fr .7fr;gap:clamp(18px,3vw,40px);align-items:stretch}
@media(max-width:900px){.quick{grid-template-columns:1fr}}
.qa{border:1px solid var(--line);background:var(--card);border-radius:28px;padding:clamp(26px,3.4vw,46px)}
.qa .k,.hi .k{font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:var(--accent)}
.qa h2{font-size:clamp(26px,3vw,38px);margin:12px 0 14px;line-height:1.15}
.qa p{font-size:18px;line-height:1.7}
.hi{border-radius:28px;padding:clamp(24px,3vw,38px);background:linear-gradient(160deg,#171B48,#0f1233);color:#dcdcf0;font-family:'Noto Sans Devanagari',var(--sans);display:flex;flex-direction:column;gap:10px}
.hi .k{color:var(--gold);font-family:var(--sans)}
.hi h3{font-family:'Noto Sans Devanagari',var(--serif);color:#F8F5EF;font-size:22px;font-weight:600;line-height:1.35}
.hi p{font-size:16.5px;line-height:1.85}

/* mirror list */
.mirror{margin-top:46px;border-top:1.5px solid var(--fg);max-width:980px}
.mirror li{display:grid;grid-template-columns:72px 1fr;gap:18px;padding:24px 4px;border-bottom:1px solid var(--line);align-items:baseline;transition:padding .3s}
.mirror li:hover{padding-left:16px}
.mirror b{font-family:var(--serif);font-weight:400;color:var(--accent);font-size:26px}
.mirror span{font-size:clamp(17px,1.7vw,21px);color:var(--fg)}
.turn{margin-top:40px;font-family:var(--serif);font-size:clamp(24px,3vw,38px);line-height:1.25;color:var(--fg);max-width:860px;font-weight:300}
.turn em{color:var(--accent)}

/* comparison table */
.tw{overflow-x:auto;margin-top:44px;border-radius:26px;border:1px solid var(--line);background:var(--card)}
.cmp{width:100%;min-width:640px;border-collapse:collapse;font-size:16px}
.cmp th,.cmp td{text-align:left;padding:20px 24px;border-bottom:1px solid var(--line);vertical-align:top}
.cmp tr:last-child td{border-bottom:0}
.cmp th{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700}
.cmp td:first-child{font-weight:700;color:var(--fg);width:22%}
.cmp th.hl,.cmp td.hl{background:rgba(217,170,85,.12)}

/* generic grids reuse .grid/.pcard from home; add static (non-link) variant */
.pcard.static{cursor:default}
.pcard .tag.k2{color:var(--muted)}
.pcard .num{font-family:var(--serif);font-size:44px;line-height:1;color:var(--accent);opacity:.9}

/* P.A.U.S.E. static panels */
.pp{display:none;flex-direction:column;gap:14px;position:relative}
.pp.on{display:flex;animation:swap .5s ease}
.pp .ex{margin-top:6px;padding:16px 18px;border-radius:16px;background:var(--bg2);border:1px solid var(--line);font-size:15px;color:var(--body);position:relative}
.pp .ex b{color:var(--fg)}

/* practitioner */
.prac{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(28px,6vw,90px);align-items:center}
@media(max-width:860px){.prac{grid-template-columns:1fr}}
.arch{position:relative;max-width:420px;width:calc(100% - 40px);margin:0 auto}
.arch img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:center top;border-radius:220px 220px 28px 28px;border:1px solid var(--line);box-shadow:0 40px 80px -40px rgba(15,18,51,.6)}
.arch::before{content:"";position:absolute;inset:-14px;border-radius:234px 234px 40px 40px;border:1.5px solid rgba(217,170,85,.55);transform:rotate(-2.2deg);pointer-events:none}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.chips span{padding:8px 16px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:700;color:var(--fg);background:var(--card)}
.byline{margin-top:20px;font-size:14px;color:var(--muted)}

/* fit boxes */
.fit{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:22px;margin-top:48px}
.fit .tcard h3{font-size:28px}
.ticks{display:grid;gap:13px;margin-top:6px}
.ticks li{position:relative;padding-left:30px}
.ticks li::before{content:"";position:absolute;left:2px;top:.6em;width:14px;height:8px;border-left:2px solid var(--accent);border-bottom:2px solid var(--accent);transform:rotate(-45deg) translateY(-50%)}
.ticks.no li::before{border:0;width:14px;height:2px;background:var(--muted);transform:none;top:.85em}
.note{margin-top:30px;padding:18px 22px;border-radius:18px;border:1px solid var(--line);background:var(--card);font-size:15px;max-width:860px}
.note b{color:var(--fg)}

/* related reading */
.rel{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px;margin-top:40px}
.relc{display:flex;flex-direction:column;gap:10px;padding:26px;border-radius:22px;border:1px solid var(--line);background:var(--card);transition:transform .3s,border-color .3s,box-shadow .3s;min-height:150px}
a.relc:hover{transform:translateY(-6px);border-color:var(--gold);box-shadow:0 26px 50px -34px rgba(15,18,51,.55)}
.relc .t{font-family:var(--serif);font-size:21px;line-height:1.25;color:var(--fg)}
.relc .m{margin-top:auto;font-size:13px;font-weight:700;letter-spacing:.06em;color:var(--accent)}


@media(max-width:620px){.nav-r .btn{display:none}.nav-r{gap:8px}.brand span{font-size:15px}}
/* loop diagram (transformation) */
.loopbox{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(24px,5vw,80px);align-items:center;margin-top:50px}
@media(max-width:900px){.loopbox{grid-template-columns:1fr}}
.loopsvg{width:min(430px,88vw);margin:0 auto}
.loopsvg svg{width:100%;height:auto;overflow:visible}
.loopsvg .orb{transform-origin:200px 200px;animation:spin 14s linear infinite}
.loopsvg text{font-family:var(--sans);font-size:15px;font-weight:700;fill:var(--fg)}
.loopsvg .ring{fill:none;stroke:var(--gold);stroke-width:1.5;stroke-dasharray:3 7;opacity:.8}
.loopsvg .node{fill:var(--card);stroke:var(--gold);stroke-width:1.5}
.loopsvg .gap{fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round}


.evid{max-width:820px;border:1px solid var(--line);border-left:4px solid var(--gold);background:var(--card);border-radius:22px;padding:clamp(26px,4vw,48px)}
.evid .lead{margin-top:12px}
/* breath widget */
.breath{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:center;margin-top:50px}
@media(max-width:860px){.breath{grid-template-columns:1fr}}
.bwrap{position:relative;width:min(380px,82vw);aspect-ratio:1;margin:0 auto;display:grid;place-items:center}
.bwrap::before{content:"";position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(217,170,85,.5);animation:spin 80s linear infinite}
.bwrap::after{content:"";position:absolute;inset:12%;border-radius:50%;border:1px solid rgba(217,170,85,.35)}
.bcirc{width:58%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f9e6b4,#D9AA55 60%,#b9862f);box-shadow:0 0 90px 12px rgba(217,170,85,.38);transform:scale(.62);transition:transform 4s ease-in-out}
.btxt{position:absolute;font-family:var(--serif);font-size:clamp(20px,2.4vw,28px);color:var(--ink);text-align:center;line-height:1.2;pointer-events:none;font-weight:500}
.bmeta{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:28px}
.bsafe{margin-top:18px;font-size:14px;color:var(--muted);max-width:480px}

/* enquiry */
.chk{display:flex;gap:12px;align-items:flex-start;font-size:14px;color:var(--body)}
.chk input{width:20px;height:20px;margin-top:3px;accent-color:#D9AA55;flex:none}
.contact .lead{color:#dcdcf0}.contact .h2{color:#F8F5EF}
.contact .field label{color:#F8F5EF}.contact .field input,.contact .field select,.contact .field textarea{color:#F8F5EF;border-color:rgba(248,245,239,.28)}
.contact .field input::placeholder,.contact .field textarea::placeholder{color:#b4b4d4}
.contact .status{color:#F8F5EF}
.contact .chk{color:#d6d6ea}
.cgrid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(28px,6vw,90px);align-items:start}
@media(max-width:900px){.cgrid{grid-template-columns:1fr}}
.next{margin-top:34px;display:grid;gap:16px}
.next div{display:grid;grid-template-columns:44px 1fr;gap:14px;align-items:baseline}
.next b{font-family:var(--serif);font-weight:400;font-size:24px;color:var(--gold)}
.disc{font-size:13px;color:#a3a3c8;margin-top:6px}

/* sticky mobile CTA */
.sticky{position:fixed;left:0;right:0;bottom:0;z-index:80;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:rgba(15,18,51,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(248,245,239,.14);display:none;transform:translateY(110%);transition:transform .35s}
.sticky.show{transform:none}
.sticky .btn{width:100%;justify-content:center;padding:15px 20px}
@media(max-width:760px){.sticky{display:block}footer{padding-bottom:110px}}
@media(max-width:1280px){.links{display:none}#menuBtn{display:grid}.login{display:none}}
.links{gap:20px}.links a,.nav .btn{white-space:nowrap}
.sr{position:absolute;left:-9999px}.sr:focus{left:12px;top:12px;z-index:999;background:#D9AA55;color:#0f1233;padding:10px 16px;border-radius:8px}
a.link-u{border-bottom:1.5px solid var(--gold);padding-bottom:2px;font-weight:700;color:var(--fg)}
a.link-u:hover{color:var(--accent)}
.dark a.link-u{color:#F8F5EF}
.sec.dk{background:linear-gradient(165deg,#171B48 0%,#0f1233 80%);color:#d6d6ea}
.sec.dk .h2,.sec.dk h3{color:#F8F5EF}.sec.dk .eyebrow{color:var(--gold)}.sec.dk .lead{color:#dcdcf0}
.sec.dk .pcard,.sec.dk .tcard{background:rgba(255,255,255,.06);border-color:rgba(248,245,239,.2)}
.sec.dk .pcard h3,.sec.dk .tcard h3{color:#F8F5EF}.sec.dk .pcard p{color:#c4c4e2}.sec.dk .pcard .tag{color:var(--gold)}
.sec.dk .step h3{color:#F8F5EF}.sec.dk .step p{color:#c4c4e2}.sec.dk .step::before{background:#0f1233}.sec.dk .step .no{color:var(--gold)}
.sec.dk .steps::before{background:var(--gold)}
.sec.dk .note{background:rgba(255,255,255,.06);border-color:rgba(248,245,239,.2);color:#d6d6ea}.sec.dk .note b{color:#F8F5EF}
.sec.dk .ticks li::before{border-color:var(--gold)}
.sec.dk .small,.sec.dk .byline{color:#b4b4d4}
.sec.dk .bsafe{color:#b4b4d4}

.g3 .grid{grid-template-columns:repeat(3,1fr)!important}@media(max-width:860px){.g3 .grid{grid-template-columns:1fr!important}}
/* ====== 3D / motion layer ====== */
.aurora{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.aurora i{position:absolute;border-radius:50%;opacity:.42;will-change:transform;animation:aur 24s ease-in-out infinite alternate}
.aurora i:nth-child(1){width:46vmax;height:46vmax;left:-12vmax;top:-18vmax;background:radial-gradient(circle,#3b3f9e,transparent 65%)}
.aurora i:nth-child(2){width:38vmax;height:38vmax;right:-10vmax;top:6vmax;background:radial-gradient(circle,rgba(217,170,85,.55),transparent 65%);animation-duration:23s}
.aurora i:nth-child(3){width:30vmax;height:30vmax;left:30vmax;bottom:-16vmax;background:radial-gradient(circle,#5c2f7a,transparent 65%);animation-duration:27s}
@keyframes aur{to{transform:translate3d(6vmax,4vmax,0) scale(1.15)}}
#top.dark .wrap{position:relative;z-index:1}
/* hero 3D stage */
.art{perspective:1000px}
.s3d{width:100%;height:100%;position:relative;transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .18s ease-out}
.s3d>svg{position:absolute;inset:0;transform:translateZ(0)}
.fchip{position:absolute;z-index:3;padding:9px 16px;border-radius:999px;background:rgba(248,245,239,.1);border:1px solid rgba(217,170,85,.55);backdrop-filter:blur(8px);color:#F8F5EF;font-size:13px;font-weight:700;letter-spacing:.04em;white-space:nowrap;box-shadow:0 14px 30px -12px rgba(0,0,0,.6);transform:translateZ(var(--z,70px));animation:bob 6s ease-in-out infinite}
.fchip::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--gold);margin-right:8px;box-shadow:0 0 10px 2px rgba(217,170,85,.7)}
.fchip:nth-of-type(2){animation-delay:-2s;--z:110px}.fchip:nth-of-type(3){animation-delay:-4s;--z:40px}
@keyframes bob{0%,100%{margin-top:0}50%{margin-top:-14px}}
@media(max-width:640px){.fchip{font-size:11.5px;padding:7px 12px}}
.orb3{position:absolute;border-radius:50%;background:radial-gradient(circle at 30% 28%,#fff6dc,#D9AA55 55%,#8a6420);box-shadow:0 0 34px 6px rgba(217,170,85,.45);transform:translateZ(var(--z,90px));animation:bob 7s ease-in-out infinite}
/* ticker */
#top{overflow:hidden}.aurora{overflow:hidden}.ticker{overflow:hidden;border-block:1px solid var(--line);background:var(--bg2);padding:14px 0;white-space:nowrap}
.ticker .tt{display:inline-flex;gap:46px;padding-left:46px;animation:tick 42s linear infinite;font-family:var(--serif);font-style:italic;font-size:clamp(18px,2.2vw,26px);color:var(--fg)}
.ticker .tt span::after{content:"✦";margin-left:46px;color:var(--gold);font-style:normal;font-size:.7em}
.ticker:hover .tt{animation-play-state:paused}
@keyframes tick{to{transform:translateX(-50%)}}

/* ---- v3: bold marquee bands + 3D moving icons */
.band{overflow:hidden;white-space:nowrap;position:relative;z-index:2}
.band.n{background:linear-gradient(90deg,#0f1233,#1c2060,#0f1233);color:#F8F5EF;padding:20px 0;border-block:1px solid rgba(217,170,85,.5)}
.band.g{background:linear-gradient(90deg,#c99a45,#e8c27a,#c99a45);color:#0f1233;padding:12px 0}
.band .tt{display:inline-flex;align-items:center;animation:tick 38s linear infinite;will-change:transform}
.band.g .tt{animation:tickr 30s linear infinite}
.band .tt span{display:inline-flex;align-items:center;gap:28px;padding-right:28px}
.band.n .tt span{font-family:var(--serif);font-style:italic;font-size:clamp(22px,3vw,38px)}
.band.g .tt span{font:800 clamp(13px,1.5vw,17px) var(--sans,'DM Sans',sans-serif);letter-spacing:.28em;text-transform:uppercase}
.band .tt svg{width:26px;height:26px;flex:none;animation:spinz 7s linear infinite}
.band.n .tt svg{color:#D9AA55}.band.g .tt svg{color:#0f1233;width:18px;height:18px}
.band:hover .tt{animation-play-state:paused}
@keyframes tickr{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@keyframes spinz{to{transform:rotateY(360deg)}}
.bands{position:relative}
/* 3D cube icon */
.i3{position:absolute;top:18px;right:18px;width:34px;height:34px;transform-style:preserve-3d;animation:cube 10s linear infinite;pointer-events:none}
.i3 i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:16px;color:#0f1233;background:linear-gradient(135deg,#f3d58f,#D9AA55);border:1px solid rgba(15,18,51,.25);backface-visibility:visible}
.i3 i:nth-child(1){transform:translateZ(17px)}.i3 i:nth-child(2){transform:rotateY(90deg) translateZ(17px)}.i3 i:nth-child(3){transform:rotateY(180deg) translateZ(17px)}
.i3 i:nth-child(4){transform:rotateY(-90deg) translateZ(17px)}.i3 i:nth-child(5){transform:rotateX(90deg) translateZ(17px)}.i3 i:nth-child(6){transform:rotateX(-90deg) translateZ(17px)}
@keyframes cube{from{transform:perspective(420px) rotateX(-24deg) rotateY(0)}to{transform:perspective(420px) rotateX(-24deg) rotateY(360deg)}}
.pcard,.relc,.door{position:relative}
.pcard:hover .i3{animation-duration:3s}
/* gyroscope icon */
.gyro{position:absolute;width:var(--s,110px);height:var(--s,110px);transform-style:preserve-3d;animation:gy 14s linear infinite;pointer-events:none;opacity:.9}
.gyro b{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(217,170,85,.85);box-shadow:0 0 18px rgba(217,170,85,.4),inset 0 0 14px rgba(217,170,85,.25)}
.gyro b:nth-child(2){transform:rotateY(60deg)}.gyro b:nth-child(3){transform:rotateY(120deg)}.gyro b:nth-child(4){inset:30%;background:radial-gradient(circle at 30% 30%,#fff6dc,#D9AA55 60%,#8a6420);border:0}
@keyframes gy{from{transform:perspective(600px) rotateX(60deg) rotateZ(0)}to{transform:perspective(600px) rotateX(60deg) rotateZ(360deg)}}
.gyro.r{animation-direction:reverse}
.sec{position:relative}.sec .gyro{z-index:0}
@media(max-width:760px){.gyro{--s:70px;opacity:.55}.i3{width:28px;height:28px;top:14px;right:14px}.i3 i{transform-origin:center}}
/* illustrated split */
.split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:clamp(28px,6vw,90px);align-items:center}
.split.rev{grid-template-columns:minmax(0,.9fr) minmax(0,1fr)}.split.rev .ill{order:-1}
@media(max-width:900px){.split,.split.rev{grid-template-columns:1fr}.split.rev .ill{order:0}}
.ill{position:relative;width:min(440px,88vw);aspect-ratio:1;margin:0 auto;will-change:transform}
.ill svg{width:100%;height:100%;overflow:visible}
.ill .fl{animation:bob 8s ease-in-out infinite}.ill .sp{transform-origin:200px 200px;animation:spin 60s linear infinite}
.ill .sp2{transform-origin:200px 200px;animation:spin 90s linear infinite reverse}
.ill .dr{stroke-dasharray:900;stroke-dashoffset:900;transition:stroke-dashoffset 2.6s ease-out}
.in .ill .dr,.ill.in .dr{stroke-dashoffset:0}
.ill .pl{animation:pulse 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
/* 3D cylinder carousel */
.cyl-wrap{perspective:1200px;height:clamp(300px,34vw,380px);margin-top:36px;display:grid;place-items:center;overflow:hidden}
.cyl{position:relative;width:clamp(210px,24vw,270px);height:clamp(190px,20vw,230px);transform-style:preserve-3d;animation:cyl 48s linear infinite}
.cyl-wrap:hover .cyl{animation-play-state:paused}
.cyl .c{position:absolute;inset:0;border-radius:22px;padding:22px 20px;background:linear-gradient(160deg,#1c2060,#0f1233);border:1px solid rgba(217,170,85,.5);color:#F8F5EF;display:flex;flex-direction:column;justify-content:space-between;backface-visibility:hidden;transform:rotateY(calc(var(--i)*(360deg/var(--n)))) translateZ(clamp(190px,21vw,270px));box-shadow:0 24px 50px -24px rgba(0,0,0,.7)}
.cyl .c q{font-family:var(--serif);font-style:italic;font-size:clamp(17px,1.7vw,21px);line-height:1.3;quotes:none}
.cyl .c small{font-size:12px;color:var(--gold);letter-spacing:.14em;text-transform:uppercase;font-weight:700}
@keyframes cyl{to{transform:rotateY(-360deg)}}
.cyl-note{text-align:center;font-size:13px;color:var(--muted);margin-top:8px}
@media(max-width:760px){.cyl-wrap{perspective:none;height:auto;display:block;overflow:hidden;max-width:100%}.cyl{display:flex;max-width:100%;min-width:0;box-sizing:border-box;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;animation:none;width:auto;height:auto;transform:none;padding:6px 2px 14px}.cyl .c{position:relative;flex:0 0 78%;min-height:190px;transform:none;scroll-snap-align:start}}
/* flip cards */
.flips{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:20px;margin-top:44px;perspective:1200px}
.flip{position:relative;height:290px;border:0;background:none;padding:0;text-align:left;cursor:pointer;font:inherit;color:inherit}
.flip .in3{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.flip:hover .in3,.flip:focus-visible .in3,.flip.on .in3{transform:rotateY(180deg)}
.flip .f,.flip .b{position:absolute;inset:0;border-radius:24px;padding:26px 24px;backface-visibility:hidden;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.flip .f{background:var(--card);border:1px solid var(--line)}
.flip .f q{font-family:var(--serif);font-style:italic;font-size:22px;line-height:1.28;quotes:none;color:var(--fg)}
.flip .b{background:linear-gradient(160deg,#171B48,#0f1233);color:#e3e3f4;transform:rotateY(180deg);border:1px solid rgba(217,170,85,.5)}
.flip .b p{font-size:16px;line-height:1.55}.flip .b b{color:var(--gold);font-size:12px;letter-spacing:.16em;text-transform:uppercase}
.flip .hint{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--accent)}
.flip .tag2{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--accent)}
@media(hover:none){.flip:hover .in3{transform:none}.flip.on .in3{transform:rotateY(180deg)}}
.fnote{font-size:13px;color:var(--muted);margin-top:18px}
/* programme detail */
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:34px}
.facts div{border:1px solid var(--line);background:var(--card);border-radius:18px;padding:16px 18px}
.facts b{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.facts span{display:block;margin-top:6px;font-family:var(--serif);font-size:19px}
.tz{width:100%;border-collapse:collapse;font-size:16px;min-width:560px}.tz th,.tz td{padding:14px 16px;border-bottom:1px solid var(--line);text-align:left}
.tz th{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
/* article */
.article{max-width:760px;margin:0 auto}.article h2{font-size:clamp(26px,3vw,36px);margin:46px 0 14px}.article p{font-size:19px;line-height:1.75;margin:0 0 18px}
.article ul{padding-left:22px;font-size:19px;line-height:1.7}.article li{margin-bottom:8px}
.byline2{display:flex;gap:14px;align-items:center;margin:26px 0 0;font-size:14px;color:#cfcfe8;flex-wrap:wrap}
.callout{border-left:4px solid var(--gold);background:var(--bg2);padding:20px 24px;border-radius:0 18px 18px 0;margin:30px 0;font-size:18px}
.postgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px;margin-top:40px}
.post{border:1px solid var(--line);background:var(--card);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:10px;transition:transform .35s,border-color .35s}
.post:hover{transform:translateY(-8px) rotateX(2deg);border-color:var(--gold)}
.post .st{font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--accent)}
.post h3{font-size:22px;line-height:1.2}.post p{font-size:15px;color:var(--muted)}
.post.soon{opacity:.72}
/* dropdown navigation */
.links{align-items:center}
.dd{position:relative}
.dd>button{background:none;border:0;color:#F8F5EF;font:500 15px var(--sans);padding:6px 0;cursor:pointer;display:flex;align-items:center;gap:6px}
.dd>button::after{content:"";width:6px;height:6px;border-right:1.6px solid var(--gold);border-bottom:1.6px solid var(--gold);transform:rotate(45deg) translateY(-2px);transition:transform .25s}
.dd:hover>button::after,.dd.open>button::after{transform:rotate(225deg)}
.menu{position:absolute;left:50%;top:100%;transform:translate(-50%,10px);min-width:260px;background:#0f1233;border:1px solid rgba(217,170,85,.4);border-radius:18px;padding:12px;opacity:0;visibility:hidden;transition:.25s;box-shadow:0 30px 60px -20px rgba(0,0,0,.7);z-index:120}
.dd:hover .menu,.dd.open .menu,.dd:focus-within .menu{opacity:1;visibility:visible;transform:translate(-50%,2px)}
.menu a{display:block;padding:10px 14px;border-radius:12px;font-size:14.5px;color:#F8F5EF}
.menu a::after{display:none}.menu a:hover{background:rgba(217,170,85,.14);color:var(--gold)}
.menu small{display:block;color:#a9a9cb;font-size:12px;margin-top:2px;font-weight:400}
.menu.wide{display:grid;grid-template-columns:1fr 1fr;min-width:600px;gap:2px 14px}
.menu .mh{grid-column:1/-1;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);padding:8px 14px 2px;font-weight:700}
#drawer{overflow:auto;justify-content:flex-start;padding-top:80px}
#drawer .dh{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-top:18px;font-weight:700}
#drawer a.sub{font-size:clamp(19px,5vw,24px);padding-left:14px;font-family:var(--sans)}

.door-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:34px}
.door{position:relative;display:block;border-radius:28px;padding:clamp(28px,4vw,48px);min-height:300px;overflow:hidden;color:#F8F5EF;transition:transform .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s;transform-style:preserve-3d}
.door.a{background:linear-gradient(150deg,#1c2060,#0f1233)}.door.b{background:linear-gradient(150deg,#e8c27a,#b88a35);color:#0f1233}
.door:hover{transform:translateY(-6px) rotateX(2deg);box-shadow:0 30px 60px -24px rgba(15,18,51,.5)}
.door .num{position:absolute;right:22px;top:6px;font-family:var(--serif);font-size:clamp(90px,12vw,150px);opacity:.14;line-height:1}
.door h3{font-family:var(--serif);font-size:clamp(26px,3vw,38px);margin:0 0 12px;position:relative}.door p{max-width:36ch;position:relative;opacity:.92}
.door .more{position:absolute;left:clamp(28px,4vw,48px);bottom:28px;font-weight:700}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center}
.stats b{display:block;font-family:var(--serif);font-size:clamp(48px,7vw,88px);line-height:1;color:var(--gold)}.stats span{font-size:14px;letter-spacing:.12em;text-transform:uppercase;opacity:.85}
.notice{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:26px;padding:12px 18px;border:1px solid rgba(217,170,85,.55);border-radius:999px;background:rgba(255,255,255,.06);font-size:14px;max-width:max-content}
.notice b{color:var(--gold)}.notice a{color:var(--gold);text-decoration:underline;text-underline-offset:3px}
.pick{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:30px}
.pick a{display:block;padding:20px 22px;border:1px solid var(--line);border-radius:18px;background:var(--card);transition:transform .35s,border-color .35s}
.pick a:hover{transform:translateY(-4px);border-color:var(--gold)}.pick a b{display:block;font-family:var(--serif);font-size:20px;margin-bottom:6px}.pick a span{font-size:14px;color:var(--muted)}
.reset{display:grid;grid-template-columns:1.2fr .8fr;gap:clamp(24px,5vw,70px);align-items:center}
.rbox{border:1px solid rgba(217,170,85,.5);border-radius:24px;padding:28px;background:rgba(255,255,255,.05)}
.rbox dl{margin:0;display:grid;gap:12px}.rbox dt{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}.rbox dd{margin:0}
.emb{position:absolute;inset:0;display:grid;place-items:center}.emb .disc{width:46%;aspect-ratio:1;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 80px rgba(217,170,85,.45)}.emb .disc img{width:70%}
.loc2{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:30px}
.tz-mini{margin-top:18px;font-size:14px;color:var(--muted)}
.stor{max-width:760px;margin:30px auto 0;text-align:center}.stor q{font-family:var(--serif);font-style:italic;font-size:clamp(22px,3vw,32px);display:block;quotes:none;line-height:1.3}.stor small{display:block;margin-top:14px;color:var(--muted)}

/* ---- orbit hero (3D) */
.art.orbit{width:min(620px,94vw);perspective:1500px;align-self:center}
.orbit .s3d{transform:rotateX(calc(14deg + var(--rx,0deg))) rotateY(var(--ry,0deg))}
.orbit .plane{position:absolute;left:-18%;right:-18%;bottom:-8%;height:62%;transform:rotateX(74deg) translateZ(-120px);transform-origin:50% 100%;background:
 repeating-linear-gradient(90deg,rgba(217,170,85,.28) 0 1px,transparent 1px 46px),repeating-linear-gradient(0deg,rgba(217,170,85,.28) 0 1px,transparent 1px 46px);
 -webkit-mask-image:radial-gradient(ellipse at 50% 100%,#000 10%,transparent 70%);mask-image:radial-gradient(ellipse at 50% 100%,#000 10%,transparent 70%);animation:planeMove 12s linear infinite}
@keyframes planeMove{to{background-position:0 46px,46px 0}}
.orbit .dots{position:absolute;inset:-8%;background-image:radial-gradient(circle,rgba(248,245,239,.55) 1px,transparent 1.6px);background-size:44px 44px;transform:translateZ(-160px);opacity:.35;-webkit-mask-image:radial-gradient(circle,#000 30%,transparent 72%);mask-image:radial-gradient(circle,#000 30%,transparent 72%)}
.orbit .rays{position:absolute;left:50%;top:50%;width:44%;aspect-ratio:1;margin:-22% 0 0 -22%;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,226,150,.0),rgba(255,226,150,.55),rgba(255,226,150,0) 12%,rgba(255,226,150,.0) 25%,rgba(255,226,150,.45),rgba(255,226,150,0) 37%,rgba(255,226,150,0) 50%,rgba(255,226,150,.55),rgba(255,226,150,0) 62%,rgba(255,226,150,0) 75%,rgba(255,226,150,.45),rgba(255,226,150,0) 87%);filter:blur(7px);animation:spinZ 22s linear infinite;transform:translateZ(40px)}
.orbit .glow{position:absolute;left:50%;top:50%;width:62%;aspect-ratio:1;margin:-31% 0 0 -31%;border-radius:50%;background:radial-gradient(circle,rgba(255,214,120,.5),rgba(217,170,85,.15) 45%,transparent 68%);animation:pulseG 5s ease-in-out infinite;transform:translateZ(20px)}
@keyframes pulseG{50%{transform:translateZ(20px) scale(1.12);opacity:.8}}
@keyframes spinZ{to{transform:translateZ(40px) rotate(360deg)}}
.orbit .ring{position:absolute;left:50%;top:50%;border-radius:50%;border:1px solid rgba(217,170,85,.55);transform:translate(-50%,-50%) translateZ(var(--z,0px));transform-style:preserve-3d;animation:ringSpin var(--t,90s) linear infinite var(--dir,normal)}
.orbit .ring::after{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(217,170,85,.0) 0 5deg,rgba(217,170,85,.35) 5deg 5.4deg);-webkit-mask-image:radial-gradient(circle,transparent calc(100% - 7px),#000 calc(100% - 6px));mask-image:radial-gradient(circle,transparent calc(100% - 7px),#000 calc(100% - 6px))}
.orbit .ring.d{border-style:dashed;border-color:rgba(217,170,85,.4)}
@keyframes ringSpin{to{transform:translate(-50%,-50%) translateZ(var(--z,0px)) rotate(360deg)}}
.orbit .node{position:absolute;left:50%;top:0;width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd98a 45%,#D9AA55);box-shadow:0 0 14px 4px rgba(255,214,120,.75)}
.orbit .arm{position:absolute;inset:0;transform-style:preserve-3d}
.orbit .pill{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);animation:counter var(--t,90s) linear infinite var(--rdir,reverse)}
.orbit .pill span{display:block;white-space:nowrap;padding:9px 18px;border-radius:999px;font:800 12.5px/1 'DM Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#1a1530;background:linear-gradient(180deg,#f7dc9b,#D9AA55);border:1px solid #fff3cc;box-shadow:0 10px 26px -6px rgba(0,0,0,.55),0 0 0 4px rgba(217,170,85,.18),inset 0 1px 0 #fff8e1;transform:translateZ(70px)}

.orbit .pill.lbl span{font-size:10.5px;padding:7px 14px;letter-spacing:.2em;color:#F8F5EF;background:linear-gradient(180deg,rgba(35,40,100,.92),rgba(15,18,51,.95));border:1px solid rgba(217,170,85,.85);box-shadow:0 8px 22px -6px rgba(0,0,0,.6),0 0 16px rgba(217,170,85,.35),inset 0 1px 0 rgba(255,255,255,.15);transform:translateZ(55px)}

.orbit .lring{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) translateZ(60px);transform-style:preserve-3d;animation:lrSpin 160s linear infinite}
@keyframes lrSpin{to{transform:translate(-50%,-50%) translateZ(60px) rotate(360deg)}}
.orbit .pill{--t:160s;--rdir:normal}
.orbit .pill.g span,.orbit .pill.t span{font-size:14px;padding:10px 22px}
.orbit .pill.n span{font-size:12.5px;padding:9px 18px;letter-spacing:.16em;color:#F8F5EF;background:linear-gradient(180deg,rgba(38,44,110,.96),rgba(15,18,51,.97));border:1.5px solid #D9AA55;box-shadow:0 8px 22px -6px rgba(0,0,0,.6),0 0 18px rgba(217,170,85,.4),inset 0 1px 0 rgba(255,255,255,.15)}
.orbit .pill.t span{text-transform:none;letter-spacing:.04em;font-size:14px}
@media(max-width:640px){.orbit .pill.g span,.orbit .pill.n span,.orbit .pill.t span{font-size:9px;padding:6px 10px}}
@keyframes counter{from{transform:translate(-50%,-50%) rotate(calc(var(--ph,0deg) * -1))}to{transform:translate(-50%,-50%) rotate(calc(var(--ph,0deg) * -1 - 360deg))}}
.orbit .core{position:absolute;left:50%;top:50%;width:33%;aspect-ratio:1;margin:-16.5% 0 0 -16.5%;border-radius:50%;padding:5px;background:conic-gradient(from 0deg,#fff1c4,#D9AA55,#7a5718,#D9AA55,#fff1c4);transform:translateZ(110px);box-shadow:0 0 0 7px rgba(15,18,51,.8),0 0 0 8px rgba(217,170,85,.7),0 0 70px 18px rgba(255,214,120,.45);animation:coreFloat 7s ease-in-out infinite}
.orbit .core img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 20%;display:block;border:3px solid #0f1233}
@keyframes coreFloat{50%{transform:translateZ(130px) translateY(-6px)}}
.orbit .spark{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff3cc;box-shadow:0 0 10px 2px rgba(255,226,150,.9);animation:tw 3.6s ease-in-out infinite;transform:translateZ(var(--z,60px))}
@keyframes tw{50%{opacity:.15;transform:translateZ(var(--z,60px)) scale(.4)}}
@media(max-width:640px){.orbit .pill.lbl span{font-size:8px;padding:5px 9px}.orbit .pill span{font-size:10px;padding:7px 12px}.orbit .plane{display:none}}
@media(max-width:600px){.art.orbit{width:70vw;margin:10px auto 24px}.orbit .pill{font-size:9px;padding:6px 10px;letter-spacing:.08em}}
@media(max-width:860px){.door-grid,.reset,.loc2,.pick{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}}


.door-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:34px}
.door{position:relative;display:block;border-radius:28px;padding:clamp(28px,4vw,48px);min-height:300px;overflow:hidden;color:#F8F5EF;transition:transform .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s;transform-style:preserve-3d}
.door.a{background:linear-gradient(150deg,#1c2060,#0f1233)}.door.b{background:linear-gradient(150deg,#e8c27a,#b88a35);color:#0f1233}
.door:hover{transform:translateY(-6px) rotateX(2deg);box-shadow:0 30px 60px -24px rgba(15,18,51,.5)}
.door .num{position:absolute;right:22px;top:6px;font-family:var(--serif);font-size:clamp(90px,12vw,150px);opacity:.14;line-height:1}
.door h3{font-family:var(--serif);font-size:clamp(26px,3vw,38px);margin:0 0 12px;position:relative}.door p{max-width:36ch;position:relative;opacity:.92}
.door .more{position:absolute;left:clamp(28px,4vw,48px);bottom:28px;font-weight:700}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center}
.stats b{display:block;font-family:var(--serif);font-size:clamp(48px,7vw,88px);line-height:1;color:var(--gold)}.stats span{font-size:14px;letter-spacing:.12em;text-transform:uppercase;opacity:.85}
.notice{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:26px;padding:12px 18px;border:1px solid rgba(217,170,85,.55);border-radius:999px;background:rgba(255,255,255,.06);font-size:14px;max-width:max-content}
.notice b{color:var(--gold)}.notice a{color:var(--gold);text-decoration:underline;text-underline-offset:3px}
.pick{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:30px}
.pick a{display:block;padding:20px 22px;border:1px solid var(--line);border-radius:18px;background:var(--card);transition:transform .35s,border-color .35s}
.pick a:hover{transform:translateY(-4px);border-color:var(--gold)}.pick a b{display:block;font-family:var(--serif);font-size:20px;margin-bottom:6px}.pick a span{font-size:14px;color:var(--muted)}
.reset{display:grid;grid-template-columns:1.2fr .8fr;gap:clamp(24px,5vw,70px);align-items:center}
.rbox{border:1px solid rgba(217,170,85,.5);border-radius:24px;padding:28px;background:rgba(255,255,255,.05)}
.rbox dl{margin:0;display:grid;gap:12px}.rbox dt{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}.rbox dd{margin:0}
.emb{position:absolute;inset:0;display:grid;place-items:center}.emb .disc{width:46%;aspect-ratio:1;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 80px rgba(217,170,85,.45)}.emb .disc img{width:70%}
.loc2{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:30px}
.tz-mini{margin-top:18px;font-size:14px;color:var(--muted)}
.stor{max-width:760px;margin:30px auto 0;text-align:center}.stor q{font-family:var(--serif);font-style:italic;font-size:clamp(22px,3vw,32px);display:block;quotes:none;line-height:1.3}.stor small{display:block;margin-top:14px;color:var(--muted)}

/* ---- orbit hero (3D) */
.art.orbit{width:min(620px,94vw);perspective:1500px;align-self:center}
.orbit .s3d{transform:rotateX(calc(14deg + var(--rx,0deg))) rotateY(var(--ry,0deg))}
.orbit .plane{position:absolute;left:-18%;right:-18%;bottom:-8%;height:62%;transform:rotateX(74deg) translateZ(-120px);transform-origin:50% 100%;background:
 repeating-linear-gradient(90deg,rgba(217,170,85,.28) 0 1px,transparent 1px 46px),repeating-linear-gradient(0deg,rgba(217,170,85,.28) 0 1px,transparent 1px 46px);
 -webkit-mask-image:radial-gradient(ellipse at 50% 100%,#000 10%,transparent 70%);mask-image:radial-gradient(ellipse at 50% 100%,#000 10%,transparent 70%);animation:planeMove 12s linear infinite}
@keyframes planeMove{to{background-position:0 46px,46px 0}}
.orbit .dots{position:absolute;inset:-8%;background-image:radial-gradient(circle,rgba(248,245,239,.55) 1px,transparent 1.6px);background-size:44px 44px;transform:translateZ(-160px);opacity:.35;-webkit-mask-image:radial-gradient(circle,#000 30%,transparent 72%);mask-image:radial-gradient(circle,#000 30%,transparent 72%)}
.orbit .rays{position:absolute;left:50%;top:50%;width:44%;aspect-ratio:1;margin:-22% 0 0 -22%;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,226,150,.0),rgba(255,226,150,.55),rgba(255,226,150,0) 12%,rgba(255,226,150,.0) 25%,rgba(255,226,150,.45),rgba(255,226,150,0) 37%,rgba(255,226,150,0) 50%,rgba(255,226,150,.55),rgba(255,226,150,0) 62%,rgba(255,226,150,0) 75%,rgba(255,226,150,.45),rgba(255,226,150,0) 87%);filter:blur(7px);animation:spinZ 22s linear infinite;transform:translateZ(40px)}
.orbit .glow{position:absolute;left:50%;top:50%;width:62%;aspect-ratio:1;margin:-31% 0 0 -31%;border-radius:50%;background:radial-gradient(circle,rgba(255,214,120,.5),rgba(217,170,85,.15) 45%,transparent 68%);animation:pulseG 5s ease-in-out infinite;transform:translateZ(20px)}
@keyframes pulseG{50%{transform:translateZ(20px) scale(1.12);opacity:.8}}
@keyframes spinZ{to{transform:translateZ(40px) rotate(360deg)}}
.orbit .ring{position:absolute;left:50%;top:50%;border-radius:50%;border:1px solid rgba(217,170,85,.55);transform:translate(-50%,-50%) translateZ(var(--z,0px));transform-style:preserve-3d;animation:ringSpin var(--t,90s) linear infinite var(--dir,normal)}
.orbit .ring::after{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(217,170,85,.0) 0 5deg,rgba(217,170,85,.35) 5deg 5.4deg);-webkit-mask-image:radial-gradient(circle,transparent calc(100% - 7px),#000 calc(100% - 6px));mask-image:radial-gradient(circle,transparent calc(100% - 7px),#000 calc(100% - 6px))}
.orbit .ring.d{border-style:dashed;border-color:rgba(217,170,85,.4)}
@keyframes ringSpin{to{transform:translate(-50%,-50%) translateZ(var(--z,0px)) rotate(360deg)}}
.orbit .node{position:absolute;left:50%;top:0;width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd98a 45%,#D9AA55);box-shadow:0 0 14px 4px rgba(255,214,120,.75)}
.orbit .arm{position:absolute;inset:0;transform-style:preserve-3d}
.orbit .pill{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);animation:counter var(--t,90s) linear infinite var(--rdir,reverse)}
.orbit .pill span{display:block;white-space:nowrap;padding:9px 18px;border-radius:999px;font:800 12.5px/1 'DM Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#1a1530;background:linear-gradient(180deg,#f7dc9b,#D9AA55);border:1px solid #fff3cc;box-shadow:0 10px 26px -6px rgba(0,0,0,.55),0 0 0 4px rgba(217,170,85,.18),inset 0 1px 0 #fff8e1;transform:translateZ(70px)}

.orbit .pill.lbl span{font-size:10.5px;padding:7px 14px;letter-spacing:.2em;color:#F8F5EF;background:linear-gradient(180deg,rgba(35,40,100,.92),rgba(15,18,51,.95));border:1px solid rgba(217,170,85,.85);box-shadow:0 8px 22px -6px rgba(0,0,0,.6),0 0 16px rgba(217,170,85,.35),inset 0 1px 0 rgba(255,255,255,.15);transform:translateZ(55px)}

.orbit .lring{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) translateZ(60px);transform-style:preserve-3d;animation:lrSpin 160s linear infinite}
@keyframes lrSpin{to{transform:translate(-50%,-50%) translateZ(60px) rotate(360deg)}}
.orbit .pill{--t:160s;--rdir:normal}
.orbit .pill.g span,.orbit .pill.t span{font-size:14px;padding:10px 22px}
.orbit .pill.n span{font-size:12.5px;padding:9px 18px;letter-spacing:.16em;color:#F8F5EF;background:linear-gradient(180deg,rgba(38,44,110,.96),rgba(15,18,51,.97));border:1.5px solid #D9AA55;box-shadow:0 8px 22px -6px rgba(0,0,0,.6),0 0 18px rgba(217,170,85,.4),inset 0 1px 0 rgba(255,255,255,.15)}
.orbit .pill.t span{text-transform:none;letter-spacing:.04em;font-size:14px}
@media(max-width:640px){.orbit .pill.g span,.orbit .pill.n span,.orbit .pill.t span{font-size:9px;padding:6px 10px}}
@keyframes counter{from{transform:translate(-50%,-50%) rotate(calc(var(--ph,0deg) * -1))}to{transform:translate(-50%,-50%) rotate(calc(var(--ph,0deg) * -1 - 360deg))}}
.orbit .core{position:absolute;left:50%;top:50%;width:33%;aspect-ratio:1;margin:-16.5% 0 0 -16.5%;border-radius:50%;padding:5px;background:conic-gradient(from 0deg,#fff1c4,#D9AA55,#7a5718,#D9AA55,#fff1c4);transform:translateZ(110px);box-shadow:0 0 0 7px rgba(15,18,51,.8),0 0 0 8px rgba(217,170,85,.7),0 0 70px 18px rgba(255,214,120,.45);animation:coreFloat 7s ease-in-out infinite}
.orbit .core img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 20%;display:block;border:3px solid #0f1233}
@keyframes coreFloat{50%{transform:translateZ(130px) translateY(-6px)}}
.orbit .spark{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff3cc;box-shadow:0 0 10px 2px rgba(255,226,150,.9);animation:tw 3.6s ease-in-out infinite;transform:translateZ(var(--z,60px))}
@keyframes tw{50%{opacity:.15;transform:translateZ(var(--z,60px)) scale(.4)}}
@media(max-width:640px){.orbit .pill.lbl span{font-size:8px;padding:5px 9px}.orbit .pill span{font-size:10px;padding:7px 12px}.orbit .plane{display:none}}
@media(max-width:600px){.art.orbit{width:70vw;margin:10px auto 24px}.orbit .pill{font-size:9px;padding:6px 10px;letter-spacing:.08em}}
@media(max-width:860px){.door-grid,.reset,.loc2,.pick{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}}


/* Restored Original Hero Base Styles */
.website-exact-root .hero.grain.dark {
  background: radial-gradient(ellipse 80% 60% at 75% 40%, rgba(217,170,85,.13), transparent 70%),
              radial-gradient(ellipse 60% 50% at 15% 80%, rgba(45,52,130,.45), transparent 70%),
              #0f1233 !important;
  color: #F8F5EF;
}
.website-exact-root .hero.grain.dark .eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #D9AA55;
}
.website-exact-root .hero.grain.dark h1 {
  font-family: 'Fraunces', Georgia, serif;
  color: #F8F5EF;
}
.website-exact-root .hero.grain.dark h1 em {
  color: #F8D78B;
  font-style: italic;
}
.website-exact-root .hero.grain.dark .btns {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}
.website-exact-root .hero.grain.dark .live {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(217, 170, 85, 0.3);
  color: #dcdcf0;
}
.website-exact-root .hero.grain.dark .live b {
  color: #F8F5EF;
}
.website-exact-root .hero.grain.dark .live .pip {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #7fe0a5;
  box-shadow: 0 0 0 5px rgba(127, 224, 165, 0.18);
}
.website-exact-root .hero.grain.dark .live .link {
  color: #F8D78B !important;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.website-exact-root .hero.grain.dark .note {
  color: #c4c4e2;
}
.website-exact-root .hero.grain.dark .scroll {
  position: absolute;
  left: 50%;
  bottom: 20px;
  z-index: 2;
  width: 1px;
  height: 44px;
  background: rgba(248, 245, 239, 0.22);
}
.website-exact-root .hero.grain.dark .scroll span {
  display: block;
  width: 1px;
  height: 18px;
  background: #D9AA55;
  animation: heroScrolly 2.2s ease-in-out infinite;
}
@keyframes heroScrolly {
  0% { transform: translateY(0); opacity: 0; }
  40% { opacity: 1; }
  100% { transform: translateY(24px); opacity: 0; }
}
.website-exact-root .hero.grain.dark canvas.motes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

/* Remove custom circle cursor and keep default simple mouse pointer */
.cur {
  display: none !important;
}

/* Page visibility: inactive pages hidden, active page displayed */
.website-exact-root {
  display: block !important;
}

.website-exact-root .page {
  display: none !important;
}

.website-exact-root .page.on {
  display: block !important;
  opacity: 1 !important;
  visibility: visible !important;
}

/* Single-screen Viewport Fit for Hero Section */
.website-exact-root .hero {
  position: relative !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

@media (min-width: 901px) {
  .website-exact-root .hero {
    height: 100vh !important;
    min-height: 600px !important;
    max-height: 100vh !important;
    padding: 76px 0 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .website-exact-root .hero .wrap {
    display: grid !important;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) !important;
    gap: clamp(24px, 3.5vw, 60px) !important;
    align-items: center !important;
    width: 100% !important;
    max-width: 1320px !important;
    margin: 0 auto !important;
    padding: 0 clamp(24px, 4vw, 56px) !important;
  }

  .website-exact-root .hero .eyebrow {
    font-size: 13px !important;
    letter-spacing: 0.12em !important;
    margin-bottom: 0 !important;
  }

  .website-exact-root .hero h1 {
    font-size: clamp(28px, 3.4vw, 52px) !important;
    line-height: 1.1 !important;
    margin-top: 10px !important;
    margin-bottom: 14px !important;
    letter-spacing: -0.025em !important;
  }

  .website-exact-root .hero .lead {
    font-size: clamp(14px, 1.15vw, 16.5px) !important;
    line-height: 1.48 !important;
    margin-top: 0 !important;
    margin-bottom: 18px !important;
    max-width: 520px !important;
  }

  .website-exact-root .hero .btns {
    margin-top: 0 !important;
    margin-bottom: 16px !important;
    gap: 12px !important;
  }

  .website-exact-root .hero .btn {
    padding: 10px 22px !important;
    font-size: 14px !important;
  }

  .website-exact-root .hero .live {
    margin-top: 0 !important;
    margin-bottom: 12px !important;
    padding: 10px 18px !important;
    font-size: 13px !important;
    gap: 10px 16px !important;
    border-radius: 14px !important;
    max-width: 560px !important;
  }

  .website-exact-root .hero .note {
    margin-top: 0 !important;
    font-size: 12.5px !important;
  }

  .website-exact-root .hero .orb {
    max-width: clamp(280px, 28vw, 400px) !important;
    width: 100% !important;
    aspect-ratio: 1 !important;
    margin: 0 auto !important;
    display: grid !important;
    place-items: center !important;
    z-index: 5 !important;
    transition: transform 0.2s cubic-bezier(0.2, 0.7, 0.2, 1) !important;
    will-change: transform;
  }

  .website-exact-root .hero .scroll {
    bottom: 12px !important;
    height: 38px !important;
  }
}

@media (max-width: 900px) {
  .website-exact-root .hero {
    padding: 100px 0 60px !important;
    min-height: auto !important;
  }
  .website-exact-root .hero .wrap {
    padding: 0 20px !important;
  }
  .website-exact-root .hero .orb {
    max-width: 300px !important;
    margin: 0 auto 24px auto !important;
    display: grid !important;
    place-items: center !important;
    position: relative !important;
  }
}

/* Cosmic Orbital Mandala with Rotating Electrons */
.website-exact-root .hero .orb {
  position: relative !important;
  width: 100% !important;
  max-width: 520px !important;
  aspect-ratio: 1 !important;
  margin: 0 auto !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  z-index: 5 !important;
  transition: transform 0.2s cubic-bezier(0.2, 0.7, 0.2, 1) !important;
  will-change: transform;
}

.website-exact-root .hero .orb .cosmic-mandala {
  width: 100% !important;
  height: 100% !important;
  max-width: 100% !important;
  max-height: 100% !important;
  overflow: visible !important;
  display: block !important;
}

/* Electron Orbit Rotation Animations */
@keyframes electron-spin-cw {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes electron-spin-ccw {
  from { transform: rotate(360deg); }
  to { transform: rotate(-360deg); }
}

@keyframes electron-pulse {
  0%, 100% {
    filter: drop-shadow(0 0 6px #F8D78B) drop-shadow(0 0 14px #D9AA55);
  }
  50% {
    filter: drop-shadow(0 0 12px #FFFFFF) drop-shadow(0 0 22px #F8D78B) drop-shadow(0 0 35px #D9AA55);
  }
}

@keyframes stardust-twinkle {
  0%, 100% { opacity: 0.25; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.25); }
}

.website-exact-root .hero .orb .electron-orbit {
  transform-origin: 0px 0px;
  will-change: transform;
}

.website-exact-root .hero .orb .electron-orbit.orbit-spin-1 {
  animation: electron-spin-cw 12s linear infinite;
}

.website-exact-root .hero .orb .electron-orbit.orbit-spin-2 {
  animation: electron-spin-ccw 18s linear infinite;
}

.website-exact-root .hero .orb .electron-orbit.orbit-spin-3 {
  animation: electron-spin-cw 26s linear infinite;
}

.website-exact-root .hero .orb .electron-orbit.orbit-spin-4 {
  animation: electron-spin-cw 34s linear infinite, electron-pulse 3s ease-in-out infinite;
}

.website-exact-root .hero .orb .electron-orbit.orbit-spin-5 {
  animation: electron-spin-ccw 44s linear infinite;
}

.website-exact-root .hero .orb .twinkle-1 { animation: stardust-twinkle 2.5s ease-in-out infinite; }
.website-exact-root .hero .orb .twinkle-2 { animation: stardust-twinkle 3.2s ease-in-out 0.8s infinite; }
.website-exact-root .hero .orb .twinkle-3 { animation: stardust-twinkle 4s ease-in-out 1.5s infinite; }

/* Interactive Badges & Medallion */
.website-exact-root .hero .orb .progression-badges .badge-item {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease;
  cursor: pointer;
}

.website-exact-root .hero .orb .progression-badges .badge-item:hover {
  filter: drop-shadow(0 0 12px rgba(248, 215, 139, 0.9)) drop-shadow(0 4px 16px rgba(0, 0, 0, 0.85));
}

.website-exact-root .hero .orb .center-medallion {
  transition: filter 0.3s ease;
}

.website-exact-root .hero .orb .center-medallion:hover {
  filter: drop-shadow(0 0 35px rgba(217, 170, 85, 0.65));
}

@keyframes floatOrb {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-11px); }
}

/* Two Doors Interactive Hover Accordion (Hovered expands to full dominant size, other shrinks to half size) */
@media (min-width: 769px) {
  .website-exact-root .doors,
  .website-exact-root .door-grid {
    display: flex !important;
    gap: 28px !important;
    margin-top: 40px !important;
    width: 100% !important;
  }

  .website-exact-root .door {
    flex: 1 1 50% !important;
    min-width: 0 !important;
    transition: flex 0.55s cubic-bezier(0.22, 1, 0.36, 1), 
                transform 0.4s ease, 
                box-shadow 0.4s ease, 
                opacity 0.4s ease,
                padding 0.4s ease !important;
  }

  .website-exact-root .doors:hover .door:not(:hover),
  .website-exact-root .door-grid:hover .door:not(:hover) {
    flex: 0.55 1 28% !important;
    opacity: 0.72 !important;
    padding: clamp(24px, 2.5vw, 40px) !important;
  }

  .website-exact-root .doors .door:hover,
  .website-exact-root .door-grid .door:hover {
    flex: 1.65 1 72% !important;
    opacity: 1 !important;
    box-shadow: 0 40px 80px -30px rgba(15, 18, 51, 0.75) !important;
    z-index: 2;
  }
}

@media (max-width: 768px) {
  .website-exact-root .doors,
  .website-exact-root .door-grid {
    display: flex !important;
    flex-direction: column !important;
    gap: 20px !important;
  }
}

@media(max-width:860px){
  .pgrid { grid-template-columns: 1fr !important; }
}



.store-btn{display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:8px !important;height:42px !important;width:auto !important;padding:0 18px !important;border-radius:999px !important;border:1.5px solid rgba(217,170,85,.55) !important;background:rgba(217,170,85,.08) !important;color:#F8D78B !important;font-family:var(--sans) !important;font-size:14px !important;font-weight:600 !important;letter-spacing:.02em !important;line-height:1 !important;text-decoration:none !important;white-space:nowrap !important;box-sizing:border-box !important;flex-shrink:0 !important;transition:border-color .25s,color .25s,background .25s,transform .2s !important}
.store-btn svg{flex-shrink:0 !important;width:16px !important;height:16px !important;display:block !important}
.store-btn:hover{border-color:#F8D78B !important;color:#FFFFFF !important;background:rgba(217,170,85,.18) !important;transform:translateY(-1px)}
@media (max-width:640px){.store-btn span{display:none !important}.store-btn{width:42px !important;padding:0 !important}}


/* Animated Flower Mandala Background */
.website-exact-root .sec.dark { position: relative; overflow: hidden; }
.website-exact-root .sec.dark > .wrap { position: relative; z-index: 2; }
.website-exact-root .mandala {
  position: absolute;
  pointer-events: none;
  z-index: 1;
  color: #D9AA55;
  opacity: 0.22;
  right: -8%;
  top: 50%;
  width: min(620px, 60vw);
  aspect-ratio: 1;
  margin-top: calc(min(620px, 60vw) / -2);
}
.website-exact-root .mandala.mandala-left {
  right: auto;
  left: -10%;
  opacity: 0.18;
}
.website-exact-root .mandala svg {
  width: 100%;
  height: 100%;
  animation: mandalaSpin 180s linear infinite;
}
.website-exact-root .mandala .dr {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: mandalaDraw 3.6s ease-out forwards;
}
@keyframes mandalaSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes mandalaDraw {
  to { stroke-dashoffset: 0; }
}

/* N-A-R-A-Y-A-N 7-Card Row Matching Screenshot */
.website-exact-root .n7 {
  display: grid !important;
  grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
  gap: 16px !important;
  margin-top: 38px !important;
}
.website-exact-root .n7 > div {
  background: #1B2056 !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  border-radius: 18px !important;
  padding: 30px 14px 28px !important;
  text-align: center !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 10px !important;
  min-height: 210px !important;
  transition: transform 0.25s ease, border-color 0.25s ease !important;
}
.website-exact-root .n7 > div:hover {
  transform: translateY(-4px) !important;
  border-color: rgba(217, 170, 85, 0.55) !important;
}
.website-exact-root .n7 > div b {
  font-family: var(--serif) !important;
  font-size: clamp(32px, 3vw, 44px) !important;
  font-weight: 400 !important;
  line-height: 1 !important;
  color: #FFFFFF !important;
  margin-bottom: 6px !important;
}
.website-exact-root .n7 > div small {
  font-size: 15px !important;
  font-weight: 700 !important;
  color: #FFFFFF !important;
  line-height: 1.3 !important;
}
.website-exact-root .n7 > div span {
  font-size: 13px !important;
  line-height: 1.45 !important;
  color: rgba(214, 214, 234, 0.78) !important;
}
@media (max-width: 1080px) {
  .website-exact-root .n7 {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  }
}
@media (max-width: 640px) {
  .website-exact-root .n7 {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}

/* Restored Original P.A.U.S.E. Section + Ring5 Animation */
.website-exact-root #method.sec.dark {
  background: #0f1233 !important;
  color: #F8F5EF !important;
  padding: clamp(72px, 9vw, 120px) 0 !important;
}
.website-exact-root #method .h2 { color: #FFFFFF !important; }
.website-exact-root #method .h2 em { color: var(--gold) !important; }
.website-exact-root .pz {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important;
  gap: clamp(24px, 4vw, 70px) !important;
  margin-top: 48px !important;
  align-items: start !important;
}
.website-exact-root .pl {
  border-top: 1px solid rgba(248, 245, 239, 0.18) !important;
}
.website-exact-root .pl button {
  display: flex !important;
  align-items: center !important;
  gap: 26px !important;
  width: 100% !important;
  text-align: left !important;
  padding: 20px 8px !important;
  background: transparent !important;
  border: none !important;
  border-bottom: 1px solid rgba(248, 245, 239, 0.18) !important;
  cursor: pointer !important;
  transition: padding-left 0.25s ease !important;
}
.website-exact-root .pl button i {
  font-style: normal !important;
  font-family: var(--serif) !important;
  font-size: 40px !important;
  line-height: 1 !important;
  width: 44px !important;
  color: rgba(248, 245, 239, 0.55) !important;
  transition: color 0.25s ease !important;
}
.website-exact-root .pl button b {
  font-size: 18px !important;
  font-weight: 600 !important;
  color: #F8F5EF !important;
}
.website-exact-root .pl button:hover,
.website-exact-root .pl button[aria-selected="true"] {
  padding-left: 22px !important;
}
.website-exact-root .pl button[aria-selected="true"] i,
.website-exact-root .pl button:hover i {
  color: var(--gold) !important;
}
.website-exact-root .pz .pcard {
  position: relative !important;
  border-radius: 28px !important;
  padding: clamp(30px, 4vw, 54px) !important;
  background: rgba(255, 255, 255, 0.06) !important;
  border: 1px solid rgba(217, 170, 85, 0.35) !important;
  overflow: hidden !important;
  min-height: 360px !important;
}
.website-exact-root .pz .pcard h3 {
  font-family: var(--serif) !important;
  font-size: clamp(34px, 4vw, 54px) !important;
  font-weight: 300 !important;
  color: #FFFFFF !important;
  margin: 0 !important;
}
.website-exact-root .pz .pcard p {
  margin-top: 16px !important;
  font-size: 18px !important;
  max-width: 440px !important;
  color: #dcdcf0 !important;
}
.website-exact-root .pz .pcard .q {
  margin-top: 22px !important;
  font-family: var(--serif) !important;
  font-style: italic !important;
  color: var(--gold) !important;
  font-size: 20px !important;
}
.website-exact-root .pz .pcard .big {
  position: absolute !important;
  right: -10px !important;
  bottom: -60px !important;
  font-family: var(--serif) !important;
  font-size: 300px !important;
  line-height: 1 !important;
  color: rgba(217, 170, 85, 0.08) !important;
  pointer-events: none !important;
  user-select: none !important;
}
.website-exact-root .ring5 {
  width: 168px !important;
  height: 168px !important;
  margin-bottom: 26px !important;
  overflow: visible !important;
  display: block !important;
}
.website-exact-root .ring5 .base {
  fill: none !important;
  stroke: rgba(248, 245, 239, 0.22) !important;
  stroke-width: 1 !important;
}
.website-exact-root .ring5 .prog {
  fill: none !important;
  stroke: var(--gold) !important;
  stroke-width: 2 !important;
  stroke-dasharray: 402.1 !important;
  stroke-dashoffset: 402.1;
  transition: stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.website-exact-root .ring5 .nd circle {
  fill: #171B48 !important;
  stroke: rgba(217, 170, 85, 0.6) !important;
  stroke-width: 1.2 !important;
  transition: fill 0.4s, stroke 0.4s !important;
}
.website-exact-root .ring5 .nd text {
  fill: #F8F5EF !important;
  font-family: var(--serif) !important;
  font-size: 9px !important;
  text-anchor: middle !important;
  dominant-baseline: central !important;
}
.website-exact-root .ring5 .nd.on circle {
  fill: var(--gold) !important;
  stroke: var(--gold) !important;
  r: 9;
}
.website-exact-root .ring5 .nd.on text {
  fill: #0f1233 !important;
}
@media (max-width: 860px) {
  .website-exact-root .pz { grid-template-columns: 1fr !important; }
}

/* Academy (#begin) Light Cream + White Card Design Matching Screenshot 2 */
.website-exact-root #begin.sec {
  background: #F8F5EF !important;
  color: #3a3753 !important;
  position: relative !important;
  z-index: 3 !important;
}
.website-exact-root #begin .eyebrow {
  color: #7A5718 !important;
}
.website-exact-root #begin .h2 {
  color: #171B48 !important;
}
.website-exact-root #begin .h2 em {
  color: #7A5718 !important;
}
.website-exact-root #begin .lead {
  color: #55526e !important;
}
.website-exact-root #begin .grid {
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  gap: 20px !important;
  margin-top: 38px !important;
}
@media (max-width: 1120px) {
  .website-exact-root #begin .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}
@media (max-width: 640px) {
  .website-exact-root #begin .grid {
    grid-template-columns: 1fr !important;
  }
}
.website-exact-root #begin .pcard {
  background: #FFFFFF !important;
  border: 1px solid rgba(23, 27, 72, 0.12) !important;
  border-radius: 20px !important;
  padding: 28px 24px 26px !important;
  color: #3a3753 !important;
  box-shadow: 0 12px 32px -18px rgba(23, 27, 72, 0.16) !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
}
.website-exact-root #begin .pcard .tag {
  color: #7A5718 !important;
  background: transparent !important;
  font-size: 11px !important;
  font-weight: 700 !important;
  letter-spacing: 0.14em !important;
  text-transform: uppercase !important;
  padding: 0 !important;
  margin-bottom: 10px !important;
}
.website-exact-root #begin .pcard h3 {
  font-family: var(--serif) !important;
  font-size: 24px !important;
  line-height: 1.22 !important;
  color: #171B48 !important;
  margin: 0 0 12px !important;
  max-width: 82% !important;
}
.website-exact-root #begin .pcard p {
  font-size: 15px !important;
  line-height: 1.62 !important;
  color: #55526e !important;
  margin: 0 !important;
}
.website-exact-root #begin .pcard .small {
  color: #6b6884 !important;
  margin-top: 12px !important;
  font-size: 14px !important;
}
.website-exact-root #begin .pcard .link-u {
  color: #171B48 !important;
  font-weight: 700 !important;
  font-size: 14px !important;
  border-bottom: 1.5px solid #D9AA55 !important;
  padding-bottom: 3px !important;
  width: auto !important;
  display: inline-block !important;
  text-decoration: none !important;
}
.website-exact-root #begin .pcard .link-u:hover {
  color: #7A5718 !important;
  border-bottom-color: #7A5718 !important;
}
@media (max-width: 640px) {
  .website-exact-root .hero {
    padding: 96px 0 48px !important;
    height: auto !important;
    max-height: none !important;
  }
  .website-exact-root .hero .btns {
    flex-direction: column !important;
    align-items: stretch !important;
  }
  .website-exact-root .hero .btns .btn {
    width: 100% !important;
    justify-content: center !important;
  }
  .website-exact-root .hero .orb {
    max-width: min(280px, 82vw) !important;
  }
  .website-exact-root .pz .pcard .big {
    font-size: 180px !important;
    bottom: -30px !important;
  }
}
@media (max-width: 380px) {
  .website-exact-root .n7 {
    grid-template-columns: 1fr !important;
  }
}
</style>