<template>
  <div class="website-exact-root" v-pre>
<div id="prog" aria-hidden="true"></div>
<div id="glow" aria-hidden="true"></div>
<a class="sr" href="#main">Skip to content</a>
<header class="nav" id="nav">
  <div class="wrap nav-in">
    <a class="brand" href="/" aria-label="The Narayan Presence, home"><img src="/assets/logo.webp" alt="The Narayan Presence logo" width="68" height="68"><span class="vh">The Narayan Presence</span></a>
    <nav class="links" aria-label="Main"><a href="/">Home</a><a href="/about">About</a><div class="dd"><button aria-haspopup="true" aria-expanded="false">Services</button><div class="menu"><a href="/life-coaching">Life Coaching<small>One-to-one, for a stuck decision</small></a><a href="/personal-transformation">Personal Transformation<small>Programmes that shift a pattern</small></a><a href="/reiki-healing">Healing &amp; Reiki<small>Explained honestly</small></a><a href="/meditation-mindfulness">Meditation &amp; Mindfulness<small>Five minutes at a time</small></a></div></div><div class="dd"><button aria-haspopup="true" aria-expanded="false">Programmes</button><div class="menu wide"><div><span class="mh">Life transformation</span><a href="/programmes/clear-mind-life-clarity">Clear Mind &amp; Life Clarity</a><a href="/programmes/emotional-awareness">Emotional Awareness &amp; Self-Mastery</a><a href="/programmes/conscious-relationships">Conscious Relationships</a><a href="/programmes/conscious-parenting">Conscious Parenting</a><a href="/programmes/21-day-conscious-living">21-Day Conscious Living</a><a href="/programmes/narayan-daily-practice">N-A-R-A-Y-A-N Daily Practice</a><a href="/programmes/108-day-narayan-journey">108-Day Narayan Journey</a></div><div><span class="mh">Coaching business</span><a href="/programmes/start-your-coaching-business">Start Your Coaching Business</a><a href="/programmes/coaching-offer-creation">Coaching Offer Creation</a><a href="/programmes/create-your-online-course">Create Your Online Course</a><a href="/programmes/build-coaching-website">Build Your Coaching Website</a><a href="/programmes/build-coaching-funnel">Build Your Coaching Funnel</a><a href="/programmes/automate-coaching-business">Automate Your Coaching Business</a><a href="/programmes/ai-for-coaches">AI for Coaches</a><a href="/programmes/build-coaching-membership">Build a Coaching Membership</a></div><a href="/programmes" style="grid-column:1/-1;border-top:1px solid rgba(217,170,85,.3);margin-top:6px;color:var(--gold)">See all programmes →</a></div></div><div class="dd"><button aria-haspopup="true" aria-expanded="false">Locations</button><div class="menu"><a href="/life-coach-ahmedabad">Life coach in Ahmedabad<small>In-person and online, from our home city</small></a><a href="/ahmedabad-areas" aria-current="page">Ahmedabad areas we serve<small>Gota, SG Highway, Sola, Bopal and more</small></a><a href="/life-coach-for-nri">Life coach for NRIs &amp; global<small>Online across time zones</small></a></div></div><a href="/community">Community</a><a href="/blog">Blog</a><a href="#enquire">Contact</a></nav>
    <div class="nav-r">
      <button class="icon-btn" id="themeBtn" aria-label="Switch between light and dark appearance" title="Switch appearance"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
      <a class="nl-sl" href="https://courses.narayanpresence.com/membership/learn/login" target="_blank" rel="noopener" data-track="student_login">Student login</a><a class="btn btn-line sm" href="https://narayanpresencestore85391.store.link" target="_blank" rel="noopener" data-track="store">Store</a>
      <a class="btn btn-gold mag" href="#enquire" data-track="header_cta">Book a conversation</a>
      <button class="icon-btn" id="menuBtn" aria-label="Open menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div>
</header>
<div id="drawer" role="dialog" aria-label="Menu">
  <button class="icon-btn" id="closeBtn" aria-label="Close menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <a href="/">Home</a><a href="/about">About</a><span class="dh">Services</span><a class="sub" href="/life-coaching">Life Coaching</a><a class="sub" href="/personal-transformation">Personal Transformation</a><a class="sub" href="/reiki-healing">Healing &amp; Reiki</a><a class="sub" href="/meditation-mindfulness">Meditation &amp; Mindfulness</a><span class="dh">Programmes</span><a class="sub" href="/programmes">All programmes</a><a class="sub" href="/programmes/clear-mind-life-clarity">Clear Mind &amp; Life Clarity</a><a class="sub" href="/programmes/emotional-awareness">Emotional Awareness &amp; Self-Mastery</a><a class="sub" href="/programmes/conscious-relationships">Conscious Relationships</a><a class="sub" href="/programmes/conscious-parenting">Conscious Parenting</a><a class="sub" href="/programmes/21-day-conscious-living">21-Day Conscious Living</a><a class="sub" href="/programmes/narayan-daily-practice">N-A-R-A-Y-A-N Daily Practice</a><a class="sub" href="/programmes/108-day-narayan-journey">108-Day Narayan Journey</a><a class="sub" href="/programmes/start-your-coaching-business">Start Your Coaching Business</a><a class="sub" href="/programmes/coaching-offer-creation">Coaching Offer Creation</a><a class="sub" href="/programmes/create-your-online-course">Create Your Online Course</a><a class="sub" href="/programmes/build-coaching-website">Build Your Coaching Website</a><a class="sub" href="/programmes/build-coaching-funnel">Build Your Coaching Funnel</a><a class="sub" href="/programmes/automate-coaching-business">Automate Your Coaching Business</a><a class="sub" href="/programmes/ai-for-coaches">AI for Coaches</a><a class="sub" href="/programmes/build-coaching-membership">Build a Coaching Membership</a><span class="dh">Locations</span><a class="sub" href="/life-coach-ahmedabad">Life coach in Ahmedabad</a><a class="sub" href="/ahmedabad-areas">Ahmedabad areas we serve</a><a class="sub" href="/life-coach-for-nri">Life coach for NRIs &amp; global</a><a href="/community">Community</a><a href="/blog">Blog</a><a href="#enquire">Contact</a><a href="https://courses.narayanpresence.com/membership/learn/login" target="_blank" rel="noopener">Student login</a><a href="https://narayanpresencestore85391.store.link" target="_blank" rel="noopener">Store</a>
</div>
<main id="main">
<section id="top" class="dark"><canvas id="fx" aria-hidden="true"></canvas><div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="wrap hero-grid"><div>
<div class="crumb"><a href="/">Home</a> / Areas We Serve in Ahmedabad</div>
<div class="kick">Life coaching · Ahmedabad areas · Online</div>
<h1 class="big" aria-label="Based in Gota. Close to wherever you are in Ahmedabad."><span class="w" aria-hidden="true"><span style="--i:0">Based</span></span> <span class="w" aria-hidden="true"><span style="--i:1">in</span></span> <span class="w" aria-hidden="true"><span style="--i:2">Gota.</span></span> <span class="w" aria-hidden="true"><span style="--i:3" class="gold-text"><em>Close</em></span></span> <span class="w" aria-hidden="true"><span style="--i:4" class="gold-text"><em>to</em></span></span> <span class="w" aria-hidden="true"><span style="--i:5" class="gold-text"><em>wherever</em></span></span> <span class="w" aria-hidden="true"><span style="--i:6" class="gold-text"><em>you</em></span></span> <span class="w" aria-hidden="true"><span style="--i:7" class="gold-text"><em>are</em></span></span> <span class="w" aria-hidden="true"><span style="--i:8" class="gold-text"><em>in</em></span></span> <span class="w" aria-hidden="true"><span style="--i:9" class="gold-text"><em>Ahmedabad.</em></span></span></h1>
<p class="hero-sub">Ranu P. is based in Gota, on SG Highway. Pick your area to see how coaching works from where you are. Distances are approximate.</p>
<div class="cta-row"><a class="btn btn-gold mag" href="#enquire" data-track="hero_primary">Request a conversation <span class="arrow">→</span></a><a class="btn btn-line mag" href="#faq" data-track="hero_secondary">Read the FAQs</a></div>
<div class="trustrow"><span>Coaching, not therapy</span><span>Online, worldwide</span><span>Plain-language fees, in writing</span></div>
</div><div class="art"><div class="s3d"><svg viewBox="0 0 400 400" role="img" aria-label="A winding gold path from where you are now to the next step, with other routes faded">
<defs><radialGradient id="ga"><stop offset="0" stop-color="#D9AA55" stop-opacity=".32"/><stop offset="1" stop-color="#D9AA55" stop-opacity="0"/></radialGradient></defs>
<circle cx="200" cy="200" r="196" fill="url(#ga)"/>
<g class="spin"><circle cx="200" cy="200" r="190" fill="none" stroke="#D9AA55" stroke-opacity=".45" stroke-dasharray="3 9"/></g>
<g class="spin2"><circle cx="200" cy="200" r="150" fill="none" stroke="#F8F5EF" stroke-opacity=".16"/></g>
<path d="M200 220 C 240 252, 300 262, 352 304" fill="none" stroke="#F8F5EF" stroke-opacity=".28" stroke-width="2" stroke-dasharray="4 9"/>
<path d="M200 220 C 152 192, 92 180, 50 126" fill="none" stroke="#F8F5EF" stroke-opacity=".28" stroke-width="2" stroke-dasharray="4 9"/>
<path class="draw" d="M56 338 C 132 338, 112 246, 200 220 S 292 132, 332 66" fill="none" stroke="#D9AA55" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="56" cy="338" r="6" fill="#F8F5EF"/>
<circle cx="200" cy="220" r="8" fill="#D9AA55"/><circle class="pulse" cx="200" cy="220" r="8" fill="#D9AA55"/>
<path class="pulse" d="M332 38 L337 60 L359 66 L337 72 L332 94 L327 72 L305 66 L327 60Z" fill="#f4dca4"/>
<text x="68" y="362" fill="#cfcfe8" font-size="12" font-family="DM Sans, sans-serif">where you are</text>
<text x="212" y="248" fill="#cfcfe8" font-size="12" font-family="DM Sans, sans-serif">the decision</text>
<text x="262" y="48" fill="#cfcfe8" font-size="12" font-family="DM Sans, sans-serif">next step</text>
</svg><span class="fchip" style="left:-3%;top:12%">Based in Gota, SG Highway</span><span class="fchip" style="right:-4%;top:42%">All of Ahmedabad</span><span class="fchip" style="left:6%;bottom:9%">Online</span><span class="orb3" style="width:26px;height:26px;right:14%;top:8%;--z:120px"></span><span class="orb3" style="width:14px;height:14px;left:20%;bottom:30%;--z:60px;animation-delay:-3s"></span><span class="gyro" style="left:-4%;top:56%;--s:84px" aria-hidden="true"><b></b><b></b><b></b><b></b></span><span class="gyro" style="right:2%;top:-2%;--s:62px" aria-hidden="true"><b></b><b></b><b></b><b></b></span></div></div></div></section>
<section class="sec" id="answer" style="padding:clamp(56px,7vw,90px) 0"><div class="wrap"><div class="quick">
<div class="qa rv"><span class="k">The short answer</span><h2>Which areas of Ahmedabad do you serve?</h2><p>Gota, SG Highway, Sola, Science City, Chandkheda, Thaltej, Bodakdev, Bopal and South Bopal, Satellite, Vastrapur, Prahlad Nagar, Naranpura and Navrangpura, plus the rest of Ahmedabad online.</p></div>
<div class="hi rv" style="--d:.12s" lang="hi"><span class="k">हिंदी में सार</span><h3>आप अहमदाबाद के किन इलाकों में काम करते हैं?</h3><p>गोटा, SG Highway, सोला, साइंस सिटी, चांदखेड़ा, थलतेज, बोदकदेव, बोपल, सैटेलाइट, वस्त्रापुर और पूरे अहमदाबाद में ऑनलाइन।</p></div>
</div></div></section>
<section class="sec "><span class="dc " style="right:2%;top:6%;width:clamp(110px,15vw,230px);height:clamp(110px,15vw,230px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(0.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(20.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(40.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(60.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(80.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(100.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(120.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(140.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(160.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(180.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(200.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(220.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(240.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(260.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(280.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(300.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(320.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(340.00 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(10.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(30.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(50.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(70.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(90.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(110.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(130.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(150.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(170.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(190.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(210.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(230.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(250.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(270.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(290.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(310.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(330.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(350.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><circle cx="100" cy="100" r="36" fill="#6a3b10" stroke="#4b2a0b" stroke-width="2"/><circle cx="100" cy="100" r="30" fill="#8a5217" opacity=".7"/><circle cx="97.6" cy="102.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.4" cy="95.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.5" cy="104.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="93.5" cy="98.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="106.2" cy="96.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.9" cy="107.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="96.0" cy="92.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.8" cy="103.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.8" cy="103.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="104.4" cy="90.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.3" cy="110.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.1" cy="94.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="111.6" cy="97.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="92.9" cy="110.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="98.4" cy="87.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="110.1" cy="108.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="86.4" cy="100.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="109.9" cy="90.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="99.3" cy="114.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.5" cy="88.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.0" cy="102.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="87.3" cy="108.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.5" cy="84.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.0" cy="114.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="84.3" cy="95.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.3" cy="92.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="93.4" cy="115.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="94.1" cy="83.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.7" cy="108.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="82.5" cy="104.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="109.9" cy="84.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.2" cy="118.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="85.0" cy="88.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="119.2" cy="98.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="86.7" cy="114.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.1" cy="80.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="113.5" cy="114.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="79.7" cy="98.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="116.4" cy="87.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="96.3" cy="120.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="88.7" cy="82.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.6" cy="105.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="80.7" cy="109.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="107.6" cy="79.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.3" cy="120.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="79.8" cy="90.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="121.6" cy="93.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="88.4" cy="119.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="95.1" cy="77.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="119.0" cy="113.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="76.6" cy="102.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.4" cy="81.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.9" cy="124.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="83.0" cy="82.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="124.4" cy="101.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="81.0" cy="115.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.4" cy="75.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="114.3" cy="120.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.3" cy="94.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="122.2" cy="87.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="92.1" cy="124.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="89.2" cy="76.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="124.1" cy="110.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.1" cy="108.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="112.5" cy="76.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="106.7" cy="126.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="77.3" cy="85.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.8" cy="95.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="83.1" cy="121.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.8" cy="72.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.3" cy="119.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="72.0" cy="99.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="121.0" cy="81.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.2" cy="128.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="82.8" cy="77.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="128.3" cy="105.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.4" cy="115.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="107.8" cy="71.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="113.3" cy="126.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="72.4" cy="89.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="127.6" cy="88.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="87.1" cy="126.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="91.3" cy="71.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.0" cy="115.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="70.2" cy="106.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="117.8" cy="75.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.7" cy="130.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="76.5" cy="79.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="131.1" cy="99.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="77.6" cy="121.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="101.8" cy="68.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.0" cy="124.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="68.5" cy="95.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.4" cy="82.0" r="1.5" fill="#d9a441" opacity=".85"/></svg></i></span></span><span class="dc dc2" style="right:-1%;top:46%;width:clamp(80px,10vw,160px);height:clamp(80px,10vw,160px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(22.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(67.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(112.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(157.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(202.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(247.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(292.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(337.00 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(0.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(45.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(90.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(135.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(180.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(225.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(270.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(315.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(30.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(90.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(150.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(210.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(270.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(330.00 100 100)"/><circle cx="100" cy="100" r="13" fill="#E8B94A" stroke="#B98419" stroke-width="2"/><circle cx="107.0" cy="100.0" r="1.6" fill="#8a5a0c"/><circle cx="103.5" cy="106.1" r="1.6" fill="#8a5a0c"/><circle cx="96.5" cy="106.1" r="1.6" fill="#8a5a0c"/><circle cx="93.0" cy="100.0" r="1.6" fill="#8a5a0c"/><circle cx="96.5" cy="93.9" r="1.6" fill="#8a5a0c"/><circle cx="103.5" cy="93.9" r="1.6" fill="#8a5a0c"/></svg></i></span></span><div class="wrap"><div class="split"><div><span class="eyebrow rv">Your area</span><h2 class="h2 rv" style="--d:.05s">Find <em>your neighbourhood.</em></h2><p class="lead rv" style="--d:.1s">Distances are approximate straight-line figures from Umiya Circle, Gota.</p><div class="rv" style="--d:.14s;margin-top:22px"><div class="tw"><table class="tz"><thead><tr><th>Area</th><th>Approx. distance from Gota</th><th>Where</th></tr></thead><tbody><tr><th colspan="3">Ring 1: 0-3 km from Gota: Closest: easiest to arrange a local conversation.</th></tr><tr><td><a class="link-u" href="/life-coach-gota-ahmedabad">Gota</a></td><td>~0-2 km</td><td>on SG Highway, around Umiya Circle</td></tr><tr><th colspan="3">Ring 2: 3-10 km: North and central-west Ahmedabad.</th></tr><tr><td><a class="link-u" href="/life-coach-sg-highway-ahmedabad">SG Highway</a></td><td>~0-10 km</td><td>along the Gota to Bodakdev stretch</td></tr><tr><td><a class="link-u" href="/life-coach-chandkheda-ahmedabad">Chandkheda</a></td><td>~3-5 km</td><td>north Ahmedabad, towards Motera</td></tr><tr><td><a class="link-u" href="/life-coach-sola-ahmedabad">Sola</a></td><td>~4-5 km</td><td>around Science City Road and Sola Bridge</td></tr><tr><td><a class="link-u" href="/life-coach-science-city-ahmedabad">Science City</a></td><td>~5-6 km</td><td>on Science City Road</td></tr><tr><td><a class="link-u" href="/life-coach-thaltej-ahmedabad">Thaltej</a></td><td>~6-7 km</td><td>near Thaltej Cross Roads on SG Highway</td></tr><tr><td><a class="link-u" href="/life-coach-naranpura-ahmedabad">Naranpura & Navrangpura</a></td><td>~8-11 km</td><td>central Ahmedabad, west of the river</td></tr><tr><td><a class="link-u" href="/life-coach-bodakdev-ahmedabad">Bodakdev</a></td><td>~8-10 km</td><td>between SG Highway and Judges Bungalow Road</td></tr><tr><th colspan="3">Ring 3: 10-15 km: West and central Ahmedabad. Online is the easiest default.</th></tr><tr><td><a class="link-u" href="/life-coach-bopal-ahmedabad">Bopal & South Bopal</a></td><td>~10-13 km</td><td>on the western side near SP Ring Road</td></tr><tr><td><a class="link-u" href="/life-coach-satellite-vastrapur-ahmedabad">Satellite, Vastrapur & Prahlad Nagar</a></td><td>~10-12 km</td><td>central-west Ahmedabad</td></tr></tbody></table></div></div></div><div class="ill" data-speed="-0.04"><svg viewBox="0 0 400 400" role="img" aria-label="A slowly turning mandala of petals"><defs><radialGradient id="g1"><stop offset="0" stop-color="#D9AA55" stop-opacity=".35"/><stop offset="1" stop-color="#D9AA55" stop-opacity="0"/></radialGradient><linearGradient id="g2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#171B48"/><stop offset="1" stop-color="#3b3f9e"/></linearGradient></defs><circle cx="200" cy="200" r="190" fill="url(#g1)"/>
<g class="sp"><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(0 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(30 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(60 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(90 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(120 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(150 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(180 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(210 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(240 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(270 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(300 200 200)"/><ellipse cx="200" cy="108" rx="22" ry="62" fill="#D9AA55" fill-opacity=".22" stroke="#D9AA55" stroke-opacity=".8" transform="rotate(330 200 200)"/></g>
<g class="sp2"><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(15 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(45 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(75 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(105 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(135 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(165 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(195 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(225 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(255 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(285 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(315 200 200)"/><ellipse cx="200" cy="140" rx="12" ry="40" fill="#171B48" fill-opacity=".22" stroke="#171B48" stroke-opacity=".7" transform="rotate(345 200 200)"/></g>
<circle class="pl" cx="200" cy="200" r="22" fill="#D9AA55"/><circle cx="200" cy="200" r="9" fill="#fff6dc"/></svg></div></div></div></section>
<section class="sec "><span class="dc " style="left:1%;bottom:4%;width:clamp(110px,14vw,220px);height:clamp(110px,14vw,220px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(22.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(67.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(112.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(157.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(202.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(247.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(292.00 100 100)"/><path d="M100 92 C124 62.6 119.2 20.60000000000001 100 8 C80.8 20.60000000000001 76 62.6 100 92 Z" fill="#F6B8CB" stroke="#D9748F" stroke-width="1.2" transform="rotate(337.00 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(0.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(45.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(90.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(135.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(180.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(225.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(270.00 100 100)"/><path d="M100 94 C122 69.5 117.6 34.5 100 24 C82.4 34.5 78 69.5 100 94 Z" fill="#FBD2DE" stroke="#E08AA3" stroke-width="1.2" transform="rotate(315.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(30.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(90.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(150.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(210.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(270.00 100 100)"/><path d="M100 96 C117 79.2 113.6 55.2 100 48 C86.4 55.2 83 79.2 100 96 Z" fill="#FFE9EF" stroke="#E9A0B5" stroke-width="1.2" transform="rotate(330.00 100 100)"/><circle cx="100" cy="100" r="13" fill="#E8B94A" stroke="#B98419" stroke-width="2"/><circle cx="107.0" cy="100.0" r="1.6" fill="#8a5a0c"/><circle cx="103.5" cy="106.1" r="1.6" fill="#8a5a0c"/><circle cx="96.5" cy="106.1" r="1.6" fill="#8a5a0c"/><circle cx="93.0" cy="100.0" r="1.6" fill="#8a5a0c"/><circle cx="96.5" cy="93.9" r="1.6" fill="#8a5a0c"/><circle cx="103.5" cy="93.9" r="1.6" fill="#8a5a0c"/></svg></i></span></span><span class="dc dc2" style="left:-1%;top:52%;width:clamp(70px,9vw,140px);height:clamp(70px,9vw,140px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(0.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(20.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(40.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(60.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(80.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(100.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(120.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(140.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(160.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(180.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(200.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(220.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(240.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(260.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(280.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(300.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(320.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(340.00 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(10.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(30.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(50.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(70.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(90.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(110.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(130.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(150.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(170.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(190.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(210.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(230.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(250.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(270.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(290.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(310.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(330.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(350.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><circle cx="100" cy="100" r="36" fill="#6a3b10" stroke="#4b2a0b" stroke-width="2"/><circle cx="100" cy="100" r="30" fill="#8a5217" opacity=".7"/><circle cx="97.6" cy="102.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.4" cy="95.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.5" cy="104.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="93.5" cy="98.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="106.2" cy="96.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.9" cy="107.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="96.0" cy="92.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.8" cy="103.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.8" cy="103.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="104.4" cy="90.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.3" cy="110.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.1" cy="94.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="111.6" cy="97.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="92.9" cy="110.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="98.4" cy="87.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="110.1" cy="108.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="86.4" cy="100.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="109.9" cy="90.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="99.3" cy="114.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.5" cy="88.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.0" cy="102.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="87.3" cy="108.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.5" cy="84.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.0" cy="114.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="84.3" cy="95.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.3" cy="92.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="93.4" cy="115.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="94.1" cy="83.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.7" cy="108.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="82.5" cy="104.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="109.9" cy="84.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.2" cy="118.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="85.0" cy="88.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="119.2" cy="98.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="86.7" cy="114.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.1" cy="80.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="113.5" cy="114.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="79.7" cy="98.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="116.4" cy="87.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="96.3" cy="120.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="88.7" cy="82.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.6" cy="105.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="80.7" cy="109.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="107.6" cy="79.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.3" cy="120.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="79.8" cy="90.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="121.6" cy="93.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="88.4" cy="119.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="95.1" cy="77.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="119.0" cy="113.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="76.6" cy="102.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.4" cy="81.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.9" cy="124.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="83.0" cy="82.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="124.4" cy="101.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="81.0" cy="115.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.4" cy="75.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="114.3" cy="120.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.3" cy="94.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="122.2" cy="87.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="92.1" cy="124.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="89.2" cy="76.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="124.1" cy="110.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.1" cy="108.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="112.5" cy="76.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="106.7" cy="126.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="77.3" cy="85.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.8" cy="95.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="83.1" cy="121.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.8" cy="72.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.3" cy="119.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="72.0" cy="99.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="121.0" cy="81.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.2" cy="128.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="82.8" cy="77.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="128.3" cy="105.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.4" cy="115.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="107.8" cy="71.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="113.3" cy="126.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="72.4" cy="89.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="127.6" cy="88.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="87.1" cy="126.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="91.3" cy="71.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.0" cy="115.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="70.2" cy="106.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="117.8" cy="75.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.7" cy="130.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="76.5" cy="79.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="131.1" cy="99.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="77.6" cy="121.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="101.8" cy="68.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.0" cy="124.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="68.5" cy="95.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.4" cy="82.0" r="1.5" fill="#d9a441" opacity=".85"/></svg></i></span></span><div class="wrap"><span class="eyebrow rv">Also at The Narayan Presence</span><h2 class="h2 rv" style="--d:.05s">Not quite what you need? <em>Look at these.</em></h2><div class="rel"><a class="relc rv" href="/life-coaching" style="--d:0.00s"><span class="t">Life Coaching</span><span class="small" style="color:var(--muted)">One-to-one coaching for a stuck decision or an overthinking loop.</span><span class="m">Explore →</span></a><a class="relc rv" href="/personal-transformation" style="--d:0.06s"><span class="t">Personal Transformation</span><span class="small" style="color:var(--muted)">Longer programmes on patterns, self-awareness and daily practice.</span><span class="m">Explore →</span></a><a class="relc rv" href="/reiki-healing" style="--d:0.12s"><span class="t">Healing & Reiki</span><span class="small" style="color:var(--muted)">Reiki explained honestly: what a session is, and what it is not.</span><span class="m">Explore →</span></a><a class="relc rv" href="/meditation-mindfulness" style="--d:0.18s"><span class="t">Meditation & Mindfulness</span><span class="small" style="color:var(--muted)">Short, guided practices for a mind that will not switch off.</span><span class="m">Explore →</span></a><a class="relc rv" href="/programmes" style="--d:0.24s"><span class="t">Programmes & Courses</span><span class="small" style="color:var(--muted)">Every life-transformation and coaching-business programme in one place.</span><span class="m">Explore →</span></a></div></div></section>
<section class="sec " id="faq"><span class="dc " style="right:1%;bottom:6%;width:clamp(90px,12vw,190px);height:clamp(90px,12vw,190px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(0.00 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(16.36 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(32.73 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(49.09 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(65.45 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(81.82 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(98.18 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(114.55 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(130.91 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(147.27 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(163.64 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(180.00 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(196.36 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(212.73 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(229.09 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(245.45 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(261.82 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(278.18 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(294.55 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(310.91 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(327.27 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(343.64 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(8.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(28.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(48.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(68.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(88.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(108.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(128.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(148.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(168.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(188.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(208.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(228.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(248.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(268.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(288.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(308.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(328.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(348.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(5.00 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(30.71 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(56.43 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(82.14 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(107.86 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(133.57 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(159.29 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(185.00 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(210.71 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(236.43 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(262.14 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(287.86 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(313.57 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(339.29 100 100)"/><circle cx="100" cy="100" r="11" fill="#D9701A"/></svg></i></span></span><span class="dc dc2" style="right:0%;top:40%;width:clamp(70px,9vw,140px);height:clamp(70px,9vw,140px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(0.00 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(16.36 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(32.73 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(49.09 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(65.45 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(81.82 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(98.18 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(114.55 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(130.91 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(147.27 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(163.64 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(180.00 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(196.36 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(212.73 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(229.09 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(245.45 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(261.82 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(278.18 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(294.55 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(310.91 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(327.27 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(343.64 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(8.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(28.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(48.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(68.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(88.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(108.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(128.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(148.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(168.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(188.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(208.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(228.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(248.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(268.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(288.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(308.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(328.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(348.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(5.00 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(30.71 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(56.43 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(82.14 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(107.86 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(133.57 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(159.29 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(185.00 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(210.71 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(236.43 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(262.14 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(287.86 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(313.57 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(339.29 100 100)"/><circle cx="100" cy="100" r="11" fill="#D9701A"/></svg></i></span></span><div class="wrap"><div style="text-align:center;max-width:900px;margin:0 auto"><span class="eyebrow rv">Honest answers</span><h2 class="h2 rv" style="--d:.05s">The questions people ask before they write to us.</h2></div><div class="faq" id="faqList"><div class="q open"><button aria-expanded="true" aria-controls="a0" id="b0">Where in Ahmedabad are you based?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a0" role="region" aria-labelledby="b0"><div><p>The Narayan Presence is based in Gota, on SG Highway near Umiya Circle. Sessions are online as standard, so people across Ahmedabad can join from home.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a1" id="b1">Which areas do you serve?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a1" role="region" aria-labelledby="b1"><div><p>People across Ahmedabad: Gota, SG Highway, Sola, Science City, Chandkheda, Thaltej, Bodakdev, Bopal and South Bopal, Satellite, Vastrapur, Prahlad Nagar, Naranpura and Navrangpura. Distances on this page are approximate.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a2" id="b2">Do you serve Gandhinagar, Surat or Vadodara?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a2" role="region" aria-labelledby="b2"><div><p>Yes, online. Dedicated pages for Gandhinagar and other Gujarat cities are planned.</p></div></div></div><div class="q"><button aria-expanded="false" aria-controls="a3" id="b3">Is this therapy?<span class="pm" aria-hidden="true">+</span></button><div class="a" id="a3" role="region" aria-labelledby="b3"><div><p>No. This is coaching and education. It does not diagnose or treat any condition.</p></div></div></div></div></div></section>
<section class="sec "><span class="dc " style="left:2%;top:5%;width:clamp(90px,11vw,170px);height:clamp(90px,11vw,170px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(0.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(20.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(40.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(60.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(80.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(100.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(120.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(140.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(160.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(180.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(200.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(220.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(240.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(260.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(280.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(300.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(320.00 100 100)"/><ellipse cx="100" cy="48" rx="13" ry="44" fill="#E59A12" stroke="#B8740A" stroke-width="1.2" opacity="1" transform="rotate(340.00 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(10.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(30.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(50.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(70.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(90.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(110.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(130.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(150.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(170.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(190.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(210.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(230.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(250.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(270.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(290.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(310.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(330.00 100 100)"/><ellipse cx="100" cy="54" rx="12" ry="38" fill="#F8C531" stroke="#D99A10" stroke-width="1.2" opacity="1" transform="rotate(350.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><circle cx="100" cy="100" r="36" fill="#6a3b10" stroke="#4b2a0b" stroke-width="2"/><circle cx="100" cy="100" r="30" fill="#8a5217" opacity=".7"/><circle cx="97.6" cy="102.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.4" cy="95.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.5" cy="104.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="93.5" cy="98.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="106.2" cy="96.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.9" cy="107.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="96.0" cy="92.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.8" cy="103.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.8" cy="103.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="104.4" cy="90.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.3" cy="110.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.1" cy="94.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="111.6" cy="97.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="92.9" cy="110.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="98.4" cy="87.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="110.1" cy="108.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="86.4" cy="100.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="109.9" cy="90.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="99.3" cy="114.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="90.5" cy="88.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.0" cy="102.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="87.3" cy="108.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.5" cy="84.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.0" cy="114.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="84.3" cy="95.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.3" cy="92.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="93.4" cy="115.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="94.1" cy="83.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.7" cy="108.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="82.5" cy="104.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="109.9" cy="84.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.2" cy="118.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="85.0" cy="88.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="119.2" cy="98.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="86.7" cy="114.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.1" cy="80.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="113.5" cy="114.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="79.7" cy="98.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="116.4" cy="87.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="96.3" cy="120.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="88.7" cy="82.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.6" cy="105.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="80.7" cy="109.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="107.6" cy="79.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="108.3" cy="120.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="79.8" cy="90.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="121.6" cy="93.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="88.4" cy="119.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="95.1" cy="77.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="119.0" cy="113.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="76.6" cy="102.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="115.4" cy="81.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="100.9" cy="124.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="83.0" cy="82.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="124.4" cy="101.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="81.0" cy="115.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.4" cy="75.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="114.3" cy="120.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.3" cy="94.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="122.2" cy="87.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="92.1" cy="124.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="89.2" cy="76.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="124.1" cy="110.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.1" cy="108.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="112.5" cy="76.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="106.7" cy="126.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="77.3" cy="85.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.8" cy="95.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="83.1" cy="121.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.8" cy="72.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.3" cy="119.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="72.0" cy="99.7" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="121.0" cy="81.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="97.2" cy="128.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="82.8" cy="77.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="128.3" cy="105.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="75.4" cy="115.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="107.8" cy="71.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="113.3" cy="126.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="72.4" cy="89.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="127.6" cy="88.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="87.1" cy="126.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="91.3" cy="71.2" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.0" cy="115.4" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="70.2" cy="106.3" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="117.8" cy="75.1" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="103.7" cy="130.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="76.5" cy="79.8" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="131.1" cy="99.0" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="77.6" cy="121.9" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="101.8" cy="68.6" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="120.0" cy="124.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="68.5" cy="95.5" r="1.5" fill="#d9a441" opacity=".85"/><circle cx="126.4" cy="82.0" r="1.5" fill="#d9a441" opacity=".85"/></svg></i></span></span><span class="dc dc2" style="left:-1%;top:44%;width:clamp(80px,10vw,160px);height:clamp(80px,10vw,160px)" aria-hidden="true"><span class="flw"><i class="fl l1"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(0.00 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(16.36 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(32.73 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(49.09 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(65.45 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(81.82 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(98.18 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(114.55 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(130.91 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(147.27 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(163.64 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(180.00 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(196.36 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(212.73 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(229.09 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(245.45 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(261.82 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(278.18 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(294.55 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(310.91 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(327.27 100 100)"/><ellipse cx="100" cy="48" rx="11" ry="34" fill="#F0841B" stroke="#C25C0A" stroke-width="1.2" opacity="1" transform="rotate(343.64 100 100)"/></svg></i><i class="fl l2"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(8.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(28.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(48.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(68.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(88.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(108.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(128.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(148.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(168.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(188.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(208.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(228.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(248.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(268.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(288.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(308.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(328.00 100 100)"/><ellipse cx="100" cy="60" rx="11" ry="30" fill="#F7A52A" stroke="#D07C12" stroke-width="1.2" opacity="1" transform="rotate(348.00 100 100)"/></svg></i><i class="fl l3"><svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false"><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(5.00 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(30.71 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(56.43 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(82.14 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(107.86 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(133.57 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(159.29 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(185.00 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(210.71 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(236.43 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(262.14 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(287.86 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(313.57 100 100)"/><ellipse cx="100" cy="74" rx="9" ry="22" fill="#FFC845" stroke="#E09A1B" stroke-width="1.2" opacity="1" transform="rotate(339.29 100 100)"/><circle cx="100" cy="100" r="11" fill="#D9701A"/></svg></i></span></span><div class="wrap"><div class="prac"><div class="arch rv"><img src="/assets/ranu-patel.webp" alt="Ranu P., Life Transformation Coach and Healer, co-founder of The Narayan Presence" width="640" height="690" loading="lazy"></div>
<div><span class="eyebrow rv">Who you will work with</span><h2 class="h2 rv" style="--d:.05s">Ranu P.</h2>
<p class="lead rv" style="--d:.1s">Life Transformation Coach &amp; Healer and co-founder of The Narayan Presence, based in Ahmedabad and working with people online worldwide.</p>
<p class="rv" style="margin-top:18px;max-width:640px;--d:.14s">Before coaching, Ranu spent 16+ years in IT, digital growth, SEO and business systems for clients in India and global markets. That work taught her to break any tangle into clear steps. Today she brings that structured thinking together with mindfulness, self-reflection, NLP and Narayan Reiki, used as practices for understanding yourself.</p>
<p class="rv" style="margin-top:14px;max-width:640px;--d:.18s">In sessions, Ranu asks more than she advises, so you hear your own thinking clearly and then decide.</p>
<div class="chips rv" style="--d:.2s"><span>Mindfulness</span><span>Self-reflection</span><span>NLP</span><span>Narayan Reiki</span></div>
<p class="byline rv">Her work is guided clarity and daily practice. It is coaching, not therapy: it is not medical or psychological treatment, and it never promises a cure or a result.</p>
<!-- DEV/OWNER: add verifiable training, certification and lineage details here once Ranu confirms them. Do not add credentials that are not documented. -->
</div></div></div></section>
<section class="sec contact" id="enquire"><div class="wrap cgrid">
<div><span class="eyebrow rv" style="color:var(--gold)">Start here</span><h2 class="h2 rv" style="--d:.05s">Tell us what is <em>going on.</em></h2>
<p class="lead rv" style="--d:.1s">A few lines is enough. There is no pressure to sign up.</p>
<div class="next rv" style="--d:.15s"><div><b>1</b><span>Send a short note about what you want to talk about, and your time zone.</span></div><div><b>2</b><span>We reply by email and say honestly whether coaching fits.</span></div><div><b>3</b><span>If it does, the scope, format and fees are agreed in writing first.</span></div></div>
<p class="disc rv">Please do not share medical diagnoses or detailed health history in this form. Fees, session length and cancellation terms are given to you in writing before you agree to anything.</p></div>
<form class="form rv" id="enq" style="--d:.1s;max-width:none;margin-top:0" data-mail="thenarayanpresence@gmail.com" novalidate>
<div class="field"><label for="fn">Your name</label><input id="fn" name="fn" autocomplete="name" required placeholder="First and last name"></div>
<div class="field"><label for="fe">Email</label><input id="fe" name="fe" type="email" autocomplete="email" required placeholder="you@example.com"></div>
<div class="field"><label for="fp">WhatsApp or phone <span style="font-weight:400;opacity:.7">(optional)</span></label><input id="fp" name="fp" type="tel" autocomplete="tel" placeholder="Include country code"></div>
<div class="field"><label for="ft">What would you like to talk about?</label><select id="ft" name="ft"><optgroup label="Services"><option selected>Life Coaching</option><option>Personal Transformation</option><option>Healing &amp; Reiki</option><option>Meditation &amp; Mindfulness</option><option>1 AM Reset Blueprint</option><option>Community (request to join)</option></optgroup><optgroup label="Life transformation programmes"><option>Clear Mind &amp; Life Clarity</option><option>Emotional Awareness &amp; Self-Mastery</option><option>Conscious Relationships</option><option>Conscious Parenting</option><option>21-Day Conscious Living</option><option>N-A-R-A-Y-A-N Daily Practice</option><option>108-Day Narayan Journey</option></optgroup><optgroup label="Coaching business programmes"><option>Start Your Coaching Business</option><option>Coaching Offer Creation</option><option>Create Your Online Course</option><option>Build Your Coaching Website</option><option>Build Your Coaching Funnel</option><option>Automate Your Coaching Business</option><option>AI for Coaches</option><option>Build a Coaching Membership</option></optgroup><option>Not sure yet, help me choose</option></select></div>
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
      <nav aria-label="Locations and more"><b style="color:var(--gold);font-size:12px;letter-spacing:.14em;text-transform:uppercase">Locations</b><a href="/life-coach-ahmedabad">Life coach in Ahmedabad</a><a href="/ahmedabad-areas">Ahmedabad areas we serve</a><a href="/life-coach-for-nri">Life coach for NRIs &amp; global</a><a href="/community">Community</a><a href="/blog">Blog</a><a href="/disclaimer">Disclaimer &amp; safety</a><a href="https://narayanpresencestore85391.store.link" target="_blank" rel="noopener">Store</a><a href="https://courses.narayanpresence.com/membership/learn/login" target="_blank" rel="noopener">Student login</a><a href="mailto:thenarayanpresence@gmail.com">thenarayanpresence@gmail.com</a></nav>
    </div>
    <small>© The Narayan Presence. Coaching and education, not medical, psychological or therapeutic care. Nothing on this page diagnoses, treats or cures any condition, and no result is guaranteed. If you are in distress, contact a qualified professional or your local emergency number. In India you can call Tele-MANAS on 14416.</small>
  </div>
</footer>
<div class="sticky" id="sticky"><a class="btn btn-gold" href="#enquire" data-track="sticky_cta">Request a conversation <span class="arrow">→</span></a></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

definePageMeta({
  layout: 'website'
})

useHead({
  "title": "Life Coach in Ahmedabad: Areas We Serve | Narayan Presence",
  "meta": [
    {
      "name": "description",
      "content": "Life coaching for Gota, SG Highway, Sola, Science City, Thaltej, Bopal, Satellite and more. Based in Gota, Ahmedabad. Online sessions."
    }
  ],
  "link": [
    {
      "rel": "icon",
      "href": "/assets/logo.webp"
    },
    {
      "rel": "stylesheet",
      "href": "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=DM+Sans:wght@400;500;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap"
    },
    {
      "rel": "canonical",
      "href": "https://digitalcoach.narayanpresence.com/ahmedabad-areas"
    }
  ],
  "script": [
    {
      "type": "application/ld+json",
      "children": "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/#org\",\n   \"name\": \"The Narayan Presence\",\n   \"url\": \"https://digitalcoach.narayanpresence.com/\",\n   \"logo\": \"https://digitalcoach.narayanpresence.com/logo.webp\",\n   \"email\": \"thenarayanpresence@gmail.com\",\n   \"address\": {\n    \"@type\": \"PostalAddress\",\n    \"addressLocality\": \"Gota, Ahmedabad\",\n    \"addressRegion\": \"Gujarat\",\n    \"addressCountry\": \"IN\"\n   },\n   \"areaServed\": [\n    {\n     \"@type\": \"City\",\n     \"name\": \"Ahmedabad\"\n    },\n    {\n     \"@type\": \"AdministrativeArea\",\n     \"name\": \"Gujarat\"\n    },\n    {\n     \"@type\": \"Country\",\n     \"name\": \"India\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"Person\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/#ranu\",\n   \"name\": \"Ranu P.\",\n   \"jobTitle\": \"Life Transformation Coach & Healer\",\n   \"worksFor\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/#org\"\n   },\n   \"image\": \"https://digitalcoach.narayanpresence.com/ranu-patel.webp\",\n   \"address\": {\n    \"@type\": \"PostalAddress\",\n    \"addressLocality\": \"Gota, Ahmedabad\",\n    \"addressRegion\": \"Gujarat\",\n    \"addressCountry\": \"IN\"\n   },\n   \"knowsAbout\": [\n    \"Mindfulness\",\n    \"Self-reflection\",\n    \"NLP\",\n    \"Narayan Reiki\",\n    \"Life coaching\"\n   ]\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/ahmedabad-areas\",\n   \"url\": \"https://digitalcoach.narayanpresence.com/ahmedabad-areas\",\n   \"name\": \"Life Coach in Ahmedabad: Areas We Serve | Narayan Presence\",\n   \"description\": \"Life coaching for Gota, SG Highway, Sola, Science City, Thaltej, Bopal, Satellite and more. Based in Gota, Ahmedabad. Online sessions.\",\n   \"inLanguage\": \"en-IN\",\n   \"isPartOf\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/#site\"\n   },\n   \"breadcrumb\": {\n    \"@type\": \"BreadcrumbList\",\n    \"itemListElement\": [\n     {\n      \"@type\": \"ListItem\",\n      \"position\": 1,\n      \"name\": \"Home\",\n      \"item\": \"https://digitalcoach.narayanpresence.com/\"\n     },\n     {\n      \"@type\": \"ListItem\",\n      \"position\": 2,\n      \"name\": \"Areas We Serve in Ahmedabad\",\n      \"item\": \"https://digitalcoach.narayanpresence.com/ahmedabad-areas\"\n     }\n    ]\n   },\n   \"about\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/ahmedabad-areas#service\"\n   }\n  },\n  {\n   \"@type\": \"Service\",\n   \"@id\": \"https://digitalcoach.narayanpresence.com/ahmedabad-areas#service\",\n   \"name\": \"Life coaching in Ahmedabad\",\n   \"serviceType\": \"Life coaching\",\n   \"description\": \"Life coaching for Gota, SG Highway, Sola, Science City, Thaltej, Bopal, Satellite and more. Based in Gota, Ahmedabad. Online sessions.\",\n   \"provider\": {\n    \"@id\": \"https://digitalcoach.narayanpresence.com/#ranu\"\n   },\n   \"url\": \"https://digitalcoach.narayanpresence.com/ahmedabad-areas\",\n   \"areaServed\": [\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Gota, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"SG Highway, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Sola, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Science City, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Chandkheda, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Thaltej, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Bodakdev, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Bopal & South Bopal, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Satellite, Vastrapur & Prahlad Nagar, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Naranpura & Navrangpura, Ahmedabad\"\n    },\n    {\n     \"@type\": \"Place\",\n     \"name\": \"Online\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Where in Ahmedabad are you based?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The Narayan Presence is based in Gota, on SG Highway near Umiya Circle. Sessions are online as standard, so people across Ahmedabad can join from home.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which areas do you serve?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"People across Ahmedabad: Gota, SG Highway, Sola, Science City, Chandkheda, Thaltej, Bodakdev, Bopal and South Bopal, Satellite, Vastrapur, Prahlad Nagar, Naranpura and Navrangpura. Distances on this page are approximate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do you serve Gandhinagar, Surat or Vadodara?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, online. Dedicated pages for Gandhinagar and other Gujarat cities are planned.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is this therapy?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. This is coaching and education. It does not diagnose or treat any condition.\"\n     }\n    }\n   ]\n  }\n ]\n}"
    }
  ]
})

onMounted(() => {
  try {
(function(){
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

  document.getElementById('themeBtn').addEventListener('click',function(){
    var cur=root.getAttribute('data-theme');
    if(!cur){cur=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    var nxt=cur==='dark'?'light':'dark';root.setAttribute('data-theme',nxt);root.classList.toggle('dark',nxt==='dark');root.classList.toggle('light',nxt==='light');if(document.body){document.body.setAttribute('data-theme',nxt);document.body.classList.toggle('dark',nxt==='dark');document.body.classList.toggle('light',nxt==='light');}try{localStorage.setItem('np-theme',nxt);}catch(e){}
  });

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
    console.warn('Page script init:', e)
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

.vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.brand{flex-shrink:0}.brand img{flex:none;object-fit:contain;width:68px;height:68px;padding:3px;box-shadow:0 0 0 2px rgba(217,170,85,.55),0 8px 22px -6px rgba(0,0,0,.5);transition:width .3s,height .3s}
header.nav{padding:12px 0}header.nav.stuck{padding:6px 0}header.nav.stuck .brand img{width:54px;height:54px}
.nl-sl{font-size:14px;font-weight:600;color:#F8F5EF;opacity:.9;white-space:nowrap;padding:8px 4px;border-bottom:1px solid rgba(217,170,85,.0);transition:border-color .3s,color .3s}.nl-sl:hover{color:var(--gold);border-color:var(--gold)}
.nav .btn.sm{padding:10px 18px;font-size:14px;border:1.5px solid var(--gold);color:var(--gold);background:transparent}.nav .btn.sm:hover{background:var(--gold);color:#0f1233}
.nav-in{gap:14px}.nav .links{gap:2px}.nav .links>a,.nav .links .dd>button{padding:8px 10px}
@media(max-width:1260px){.nl-sl{display:none}}
@media(max-width:1100px){.nav .btn.sm{display:none}}

/*DECO*/
.g3 .grid{grid-template-columns:repeat(3,1fr)!important}@media(max-width:860px){.g3 .grid{grid-template-columns:1fr!important}}
/* ====== 3D / motion layer ====== */
.aurora{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.aurora i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.5;animation:aur 18s ease-in-out infinite alternate}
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

.steps{margin-top:78px!important;gap:26px!important}
.steps::before{left:30px!important;right:30px!important;top:-1px!important;width:auto!important;height:2px!important;background:repeating-linear-gradient(90deg,var(--gold) 0 10px,transparent 10px 18px)!important;opacity:.7}
.step{padding:50px 24px 26px!important;border:1px solid var(--line);border-radius:24px;background:var(--card);transition:transform .45s,box-shadow .45s,border-color .45s;position:relative}
.step::before{display:none!important}
.step:hover{transform:translateY(-8px);border-color:var(--gold);box-shadow:0 28px 50px -26px rgba(23,27,72,.45)}
.step .no{position:absolute!important;left:24px!important;top:-30px!important;width:60px;height:60px;display:grid;place-items:center;line-height:1!important;border-radius:50%;font-family:var(--serif);font-size:24px!important;font-weight:700;color:#0f1233!important;background:linear-gradient(145deg,#fff0bd,#e2ac4a 60%,#c98f2c);box-shadow:0 0 0 6px rgba(217,170,85,.2),0 12px 24px -8px rgba(217,170,85,.8);animation:nodePulse 3.4s ease-in-out infinite}
.step:nth-child(2) .no{animation-delay:.4s}.step:nth-child(3) .no{animation-delay:.8s}.step:nth-child(4) .no{animation-delay:1.2s}
@keyframes nodePulse{50%{box-shadow:0 0 0 12px rgba(217,170,85,.08),0 12px 30px -6px rgba(217,170,85,1)}}
.step h3{font-size:24px!important}.step p{font-size:15.5px!important}
@media(max-width:900px){.steps::before{display:none!important}.steps{margin-top:60px!important;row-gap:48px!important}}
.sec.dk .step{background:rgba(255,255,255,.05)}
.sec{position:relative;overflow:hidden}
.sec>.wrap{position:relative;z-index:2}
.dc{position:absolute;z-index:1;pointer-events:none;perspective:900px;opacity:.9}
.dc .flw{position:relative;display:block;width:100%;height:100%;transform-style:preserve-3d;animation:flwTilt 16s ease-in-out infinite}
.dc .fl{position:absolute;inset:0;display:block;filter:drop-shadow(0 10px 14px rgba(60,30,0,.25))}
.dc .l1{transform:translateZ(0);animation:flwSpin 70s linear infinite}
.dc .l2{transform:translateZ(14px);animation:flwSpin 90s linear infinite reverse}
.dc .l3{transform:translateZ(30px)}
@keyframes flwTilt{0%,100%{transform:rotateX(52deg) rotateZ(-8deg) translateY(0)}50%{transform:rotateX(64deg) rotateZ(10deg) translateY(-12px)}}
@keyframes flwSpin{to{rotate:360deg}}
.sec.dk .dc,.sec.dark .dc{opacity:.75}
.sec::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(520px 360px at 8% 30%,rgba(217,170,85,.12),transparent 70%),radial-gradient(560px 380px at 94% 72%,rgba(120,100,200,.08),transparent 70%);z-index:0}
.dc2{opacity:.55}
@media(max-width:1000px){.dc2{display:none}}
@media(max-width:760px){.dc{opacity:.35!important;transform:scale(.8)}}
@media(max-width:1180px){.dc{opacity:.55}}

body:has(#article) #top h1{font-size:clamp(34px,4.6vw,64px)!important;line-height:1.08}body:has(#article) #top{min-height:0}
.article .byline2{color:var(--muted)}.article .byline2 b{color:var(--ink)}

.fcs{display:flex;flex-wrap:wrap;gap:10px;margin:30px 0 8px}.fc{font:600 15px 'DM Sans',sans-serif;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:10px 20px;cursor:pointer;transition:all .25s}
.fc:hover{border-color:var(--gold);transform:translateY(-2px)}.fc.on{background:var(--navy,#171B48);color:#F8F5EF;border-color:var(--navy,#171B48)}
.bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:26px;margin-top:30px}
.bcard{display:flex;flex-direction:column;border:1px solid var(--line);background:var(--card);border-radius:24px;overflow:hidden;transition:transform .35s,box-shadow .35s,border-color .35s;color:inherit;text-decoration:none}
.bcard:hover{transform:translateY(-8px);box-shadow:0 24px 50px rgba(23,27,72,.16);border-color:var(--gold)}
.bimg{position:relative;overflow:hidden;aspect-ratio:1200/630;background:#171B48}.bimg img{width:100%;height:100%;object-fit:cover;transition:transform .6s}.bcard:hover .bimg img{transform:scale(1.06)}
.bc{position:absolute;left:14px;top:14px;background:rgba(248,245,239,.94);color:#171B48;font:700 11px 'DM Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;border-radius:99px;padding:6px 12px}
.bt{padding:20px 22px 24px;display:flex;flex-direction:column;gap:9px;flex:1}.bt small{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--accent)}
.bt h3{font-size:22px;line-height:1.22}.bt p{font-size:15px;color:var(--muted);line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.bt .link-u{margin-top:auto}
.bfeat{margin:26px 0 8px}.bfeat img,.bfig img{width:100%;height:auto;border-radius:22px;display:block;box-shadow:0 18px 40px rgba(23,27,72,.14)}
.bfig{margin:34px 0}.bfig figcaption{font-size:14px;color:var(--muted);margin-top:10px;text-align:center}
.tldr{background:linear-gradient(135deg,#171B48,#262b6e);color:#F8F5EF;border-radius:22px;padding:24px 28px;margin:26px 0}.tldr b{display:block;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#D9AA55;margin-bottom:8px}.tldr p{font-size:19px;line-height:1.6;margin:0;color:#F8F5EF}
.toc{border:1px solid var(--line);background:var(--card);border-radius:20px;padding:20px 26px;margin:24px 0}.toc b{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}.toc ol{margin:10px 0 0;padding-left:22px;font-size:17px;line-height:1.9}.toc a{color:inherit}.toc a:hover{color:var(--accent)}
.keyp{border:2px solid var(--gold);border-radius:22px;padding:22px 28px;margin:38px 0;background:rgba(217,170,85,.08)}.keyp b{font:600 24px 'Fraunces',serif}.keyp ul{margin:12px 0 0}
.article ol{padding-left:24px;font-size:19px;line-height:1.7}.article li{margin-bottom:8px}.article h2{scroll-margin-top:96px}
details.qa{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:16px 22px;margin:12px 0}details.qa summary{cursor:pointer;font:600 19px 'DM Sans',sans-serif}details.qa p{margin:10px 0 0;font-size:17px}
.authbox{display:flex;gap:18px;align-items:center;border:1px solid var(--line);border-radius:22px;padding:20px 24px;background:var(--card);margin-top:34px}.authbox img{width:72px;height:72px;border-radius:50%;object-fit:cover;flex:none}.authbox p{font-size:15px;margin:4px 0 0;color:var(--muted)}
.post img{width:100%;height:auto;border-radius:16px;margin-bottom:8px;aspect-ratio:1200/630;object-fit:cover}
@media(max-width:640px){.tldr p{font-size:17px}.article ol,.article ul{font-size:17px}}

/* ---- Ultra-Responsive Cross-Device Polish (320px -> 4K) ---- */
html,body,.website-exact-root{max-width:100%;overflow-x:clip}
section,.bands,.band{max-width:100%;overflow-x:clip}
#drawer{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:72px clamp(20px,6vw,48px) 40px}
#drawer a{font-size:clamp(22px,6vw,38px);line-height:1.25}
@media(max-width:640px){
  .sec{padding:clamp(56px,12vw,84px) 0}
  .cta-row{display:flex;flex-direction:column;align-items:stretch;gap:12px}
  .cta-row .btn{width:100%;justify-content:center;padding:14px 20px;font-size:15px}
  .grid,.bgrid{grid-template-columns:1fr!important;gap:16px}
  .cols{grid-template-columns:1fr!important;gap:28px}
  .brand img{width:38px;height:38px}
  .brand span{font-size:14.5px}
}
</style>
