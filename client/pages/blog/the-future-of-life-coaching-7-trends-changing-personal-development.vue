<template>
  <div class="narayan-subpage article-detail-page">
    <!-- Hero Article Header -->
    <section class="phero dark grain">
      <i class="aurora" aria-hidden="true"><b></b><b></b><b></b></i>
      <span class="mandala" aria-hidden="true">
        <svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle r="98" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <circle r="80" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <circle r="56" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <circle r="36" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <ellipse cx="0" cy="-70" rx="6.5" ry="21" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(45)" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(90)" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
          <ellipse cx="0" cy="-70" rx="6.5" ry="21" transform="rotate(135)" fill="none" stroke="currentColor" stroke-width="0.28" class="dr" />
        </svg>
      </span>
      <div class="wrap">
        <p class="crumb">
          <NuxtLink to="/">Home</NuxtLink> / <NuxtLink to="/blog">Blog</NuxtLink> / The Future of Life Coaching
        </p>

        <div class="flex items-center gap-2.5 flex-wrap">
          <span class="brand-category-pill">
            Coaching Insights &bull; Industry Research
          </span>
          <span class="text-xs text-[#EAE2D4]/75 flex items-center gap-1 font-medium">
            <svg class="w-3.5 h-3.5 text-[#D9AA55]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            9 min read
          </span>
          <span class="text-xs text-[#EAE2D4]/40">&bull;</span>
          <span class="text-xs text-[#D9AA55] font-semibold tracking-wide">Updated 1 December 2026</span>
        </div>

        <h1 class="hero-article-title">
          The Future of Life Coaching: <em>7 Trends Changing Personal Development</em>
        </h1>

        <p class="lead hero-in">
          Coaching hit US$5.34bn globally and 80% of consumers still want it human-led. Explore the 7 research-backed trends shaping the future of life coaching worldwide and in India, and what they mean for you.
        </p>

        <!-- Author Bio Bar -->
        <div class="author-bio-bar">
          <div class="author-avatar-wrap">
            <img
              src="/ranu.webp"
              alt="Ranu Patel"
              class="author-avatar-img"
            />
          </div>
          <div>
            <div class="author-name">Ranu Patel</div>
            <div class="author-role">Life Transformation Coach &amp; Healer &bull; The Narayan Presence</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Breadcrumb Component -->
    <UiPageBreadcrumb
      :items="[
        { label: 'Blog & Journal', to: '/blog' },
        { label: 'The Future of Life Coaching: 7 Trends' }
      ]"
      :prev="{ label: 'All Articles', to: '/blog' }"
      :next="{ label: 'Why Traditional Goal Setting Doesn\'t Work', to: '/blog/why-traditional-goal-setting-doesnt-work' }"
    />

    <!-- Main Article Body -->
    <section class="sec article-content-sec">
      <div class="wrap">
        <!-- Featured Image (Full Container Width) -->
        <div class="article-cover-wrapper mb-12">
          <div class="article-cover-box">
            <img
              src="/images/blog/the-future-of-life-coaching-7-trends-changing-personal-development.jpg"
              alt="Online life coaching session between a coach and client, representing the future of life coaching"
              class="article-cover-img"
            />
          </div>
          <div class="article-cover-caption">
            <span class="caption-badge">Coaching Insights &bull; ICF Data</span>
            <span class="caption-divider">&bull;</span>
            <span class="caption-text">Global &amp; India Coaching Industry Analysis by Ranu Patel</span>
          </div>
        </div>

        <!-- Editorial 2-Column Layout -->
        <div class="article-layout-grid">
          <!-- Main Article Prose Column -->
          <article class="article-prose space-y-12 leading-relaxed article-main-col">

            <!-- Introduction -->
            <div class="section-block" id="introduction">
              <div class="research-warning-card">
                <div class="warning-card-header">
                  <span class="warning-badge">
                    <svg class="w-4 h-4 text-[#D9AA55]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    ICF 2026 Consumer &amp; Industry Insight
                  </span>
                  <span class="warning-study-tag">Global Study</span>
                </div>
                <blockquote class="warning-quote-text">
                  <span class="quote-symbol" aria-hidden="true">“</span>Three out of four people around the world know what coaching is. Two out of three think well of it. Yet fewer than one in five have ever worked with a coach.<span class="quote-symbol-close" aria-hidden="true">”</span>
                </blockquote>
                <div class="warning-citation">
                  &mdash; International Coaching Federation (<a href="https://coachingfederation.org/resource/2026-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF, 2026</a>)
                </div>
              </div>

              <div class="intro-narrative mt-10">
                <p class="intro-lead-text">
                  Here's a strange fact about coaching in 2026.
                </p>
                <p>
                  Three out of four people around the world know what coaching is. Two out of three think well of it. Yet fewer than one in five have ever worked with a coach (<a href="https://coachingfederation.org/resource/2026-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF, 2026</a>).
                </p>
                <p>
                  That gap between awareness and action is one of the most important clues about where coaching is heading. People are interested. But many still aren't sure what coaching is for, whether it's worth the money, or how it fits alongside AI tools that now answer life questions for free.
                </p>
                <p>
                  At the same time, the profession is growing faster than ever. There are more coaches, more revenue and more demand from emerging markets, including India.
                </p>
                <p>
                  This article looks at the <strong>7 trends shaping the future of life coaching in 2026 and beyond</strong>. It's based on the latest data from the International Coaching Federation (ICF) and other sources. Most trend articles are written for coaches trying to grow their business. This one is written for both sides: the people thinking about working with a coach, and the coaches serving them.
                </p>
              </div>
            </div>

            <!-- The Short Answer Box -->
            <div class="brand-executive-box">
              <div class="brand-executive-pill">The Short Answer</div>
              <h2 class="text-xl sm:text-2xl font-bold font-serif mb-4 brand-gold-heading">
                What Is the Future of <em>Life Coaching?</em>
              </h2>
              <p class="text-sm sm:text-base text-primary-contrast mb-3">
                The future of life coaching is <strong>human-led, technology-supported, more specialised and more accountable</strong>.
              </p>
              <p class="text-sm sm:text-base text-primary-contrast mb-0">
                Coaching is moving online by default, using AI for support rather than replacement, focusing more on mental clarity and wellbeing, and growing fastest in emerging markets such as Asia. Clients increasingly expect coaches to show credentials and evidence of results.
              </p>
            </div>

            <!-- Life Coaching Industry Statistics -->
            <div class="section-block" id="industry-stats">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Life Coaching Industry Statistics: <em>Where Coaching Stands Today</em>
              </h2>

              <div class="brand-table-wrap my-6">
                <table class="brand-plan-table">
                  <thead>
                    <tr>
                      <th>Measure</th>
                      <th>Figure</th>
                      <th>Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Coach practitioners worldwide</strong></td>
                      <td><strong class="text-[#F8D78B]">122,974</strong> (record high, up 15% since 2023)</td>
                      <td><a href="https://coachingfederation.org/resource/2025-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF 2025 Global Coaching Study</a></td>
                    </tr>
                    <tr>
                      <td><strong>Annual industry revenue</strong></td>
                      <td><strong class="text-[#F8D78B]">US$5.34 billion</strong> (up 17% since 2023)</td>
                      <td><a href="https://coachingfederation.org/blog/coaching-industry-continues-global-growth-with-5-34-billion-usd-revenue-new-research-reveals/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF</a></td>
                    </tr>
                    <tr>
                      <td><strong>Coaches expecting revenue growth next year</strong></td>
                      <td><strong class="text-[#F8D78B]">59%</strong></td>
                      <td><a href="https://coachingfederation.org/blog/global-coaching-industry-surpasses-5-34-billion-as-emerging-markets-drive-growth/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF</a></td>
                    </tr>
                    <tr>
                      <td><strong>Coaches specialising in leadership/executive coaching</strong></td>
                      <td><strong class="text-[#F8D78B]">54%</strong></td>
                      <td><a href="https://coachingfederation.org/blog/coaching-industry-continues-global-growth-with-5-34-billion-usd-revenue-new-research-reveals/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF</a></td>
                    </tr>
                    <tr>
                      <td><strong>Consumers aware of coaching</strong></td>
                      <td><strong class="text-[#F8D78B]">74%</strong></td>
                      <td><a href="https://coachingfederation.org/resource/2026-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF 2026 Consumer Study</a></td>
                    </tr>
                    <tr>
                      <td><strong>Consumers who have experienced coaching</strong></td>
                      <td><strong class="text-[#F8D78B]">17%</strong></td>
                      <td><a href="https://coachingfederation.org/resource/2026-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF 2026 Consumer Study</a></td>
                    </tr>
                    <tr>
                      <td><strong>Consumers who prefer coaching to stay human-led</strong></td>
                      <td><strong class="text-[#F8D78B]">80%</strong></td>
                      <td><a href="https://coachingfederation.org/resource/2026-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF 2026 Consumer Study</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="brand-caveat">
                <strong>A note on numbers:</strong> You'll see very different "coaching market size" figures online, from about US$4 billion to over US$20 billion. They usually measure different things, such as business training or wellness coaching. The ICF figures above come from a survey of more than 10,000 coaches and are the most consistent long-term measure of the profession.
              </p>
            </div>

            <!-- 7 Trends Changing Life Coaching and Personal Development -->
            <div class="section-block" id="seven-trends">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
                7 Trends Changing <em>Life Coaching and Personal Development</em>
              </h2>

              <div class="space-y-6">

                <!-- Trend 1 -->
                <div class="brand-phase-box" id="trend-1">
                  <div class="phase-header">
                    <span class="phase-num">01</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 1 &bull; Human-Led Hybrid</span>
                      <h3 class="phase-title">AI supports coaching, but people still want a human</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      AI is the biggest change in coaching, but not in the way headlines suggest.
                    </p>
                    <p>
                      Nearly three-quarters of consumers expect technology to play a moderate or major role in coaching. Yet <strong>80% prefer coaching to remain human-led</strong>. Their top concerns about AI are the potential loss of empathy (43%), understanding (38%) and human connection (36%) (<a href="https://coachingfederation.org/resource/2026-icf-global-coaching-study-executive-summary/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF, 2026</a>).
                    </p>
                    <p>
                      Coaches themselves are adopting technology slowly. Only 19% invested in new technology such as AI in the past year, and over half (53%) haven't brought digital platforms into their services (<a href="https://coachingfederation.org/blog/global-coaching-industry-surpasses-5-34-billion-as-emerging-markets-drive-growth/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF</a>).
                    </p>
                    <div class="brand-example-callout mt-4">
                      <strong>What this means:</strong> The near future is hybrid. AI will help with reflection prompts, reminders, preparation and between-session practice, while the human coach handles presence, challenge and accountability. Our earlier article, <NuxtLink to="/blog/can-ai-replace-human-coaches-in-2026" class="link-inline">Can AI Replace Human Coaches?</NuxtLink>, explores what AI coaching can and can't do in detail.
                    </div>
                  </div>
                </div>

                <!-- Trend 2 -->
                <div class="brand-phase-box" id="trend-2">
                  <div class="phase-header">
                    <span class="phase-num">02</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 2 &bull; Digital Access</span>
                      <h3 class="phase-title">Online coaching becomes the default, not the alternative</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Coaching no longer depends on living in the same city as your coach. <strong>47% of coaches now use digital coaching platforms</strong>, and 54% say improving technology-driven solutions is a priority for meeting future client demand (<a href="https://www.erickson.edu/resources/the-state-of-the-coaching-profession" target="_blank" rel="noopener noreferrer" class="link-inline">Erickson Coaching International</a>).
                    </p>
                    <p>
                      For clients, especially in India, this changes access. Someone in Rajkot, Indore or Coimbatore can now work with a coach anywhere in the world, from home, at a time that suits them. Online life coaching services also tend to offer more flexible formats: shorter sessions, voice-note check-ins and programmes spread over weeks rather than months.
                    </p>
                    <div class="brand-example-callout mt-4">
                      <strong>What this means:</strong> Location matters less. Fit, approach and trust matter more.
                    </div>
                  </div>
                </div>

                <!-- Trend 3 -->
                <div class="brand-phase-box" id="trend-3">
                  <div class="phase-header">
                    <span class="phase-num">03</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 3 &bull; Mental Clarity</span>
                      <h3 class="phase-title">Mental clarity and wellbeing move to the centre</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Ten years ago, much coaching focused on performance: promotions, productivity and targets. Today, more people seek coaching because they feel overloaded, scattered or burnt out.
                    </p>
                    <p>
                      The pressure is real, especially in India. In a Deloitte survey of nearly 4,000 Indian employees, <strong>80% reported mental health issues in the past year</strong> (<a href="https://www.peoplematters.in/article/employee-relations/unhealthy-cost-poor-employee-mental-health-costs-india-inc-around-14-billion-yearly-35231" target="_blank" rel="noopener noreferrer" class="link-inline">People Matters</a>). Deloitte estimated that poor employee mental health costs Indian employers around <strong>US$14 billion a year</strong> through absenteeism, presenteeism and attrition (<a href="https://www2.deloitte.com/in/en/pages/life-sciences-and-healthcare/articles/mental-health-press-release-2022.html" target="_blank" rel="noopener noreferrer" class="link-inline">Deloitte India</a>).
                    </p>
                    <p>
                      This is driving demand for <NuxtLink to="/life-coaching" class="link-inline">mental clarity coaching</NuxtLink> around stress, overthinking, work-life balance and mindful use of technology.
                    </p>
                    <div class="brand-caveat">
                      <strong>An important boundary:</strong> Coaching supports healthy people who want to grow. It doesn't diagnose or treat mental health conditions. Good coaches know when to refer clients to a psychologist, psychiatrist or doctor. In India, <strong>Tele-MANAS (14416)</strong> is a free, 24&times;7 government mental health helpline (<a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2022057" target="_blank" rel="noopener noreferrer" class="link-inline">PIB</a>).
                    </div>
                  </div>
                </div>

                <!-- Trend 4 -->
                <div class="brand-phase-box" id="trend-4">
                  <div class="phase-header">
                    <span class="phase-num">04</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 4 &bull; Focused Depth</span>
                      <h3 class="phase-title">Specialisation replaces the generalist coach</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      "Life coach" is becoming too broad a label. Clients increasingly look for coaches who understand their specific situation: new managers, founders, mid-career changers, women returning to work, people dealing with overthinking.
                    </p>
                    <p>
                      The ICF data shows how coaching is diversifying across generations. Leadership and executive coaching remains the most common specialisation (54% of coaches). But only 66% of millennial coaches focus on it, compared with 81% of Baby Boomer coaches (<a href="https://coachingfederation.org/blog/coaching-industry-continues-global-growth-with-5-34-billion-usd-revenue-new-research-reveals/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF</a>). Younger coaches are spreading into a wider range of life and wellbeing areas.
                    </p>
                    <div class="brand-example-callout mt-4">
                      <strong>What this means:</strong> If you're looking for a coach, look for one who has worked with people facing what you face, not just one with a general certificate.
                    </div>
                  </div>
                </div>

                <!-- Trend 5 -->
                <div class="brand-phase-box" id="trend-5">
                  <div class="phase-header">
                    <span class="phase-num">05</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 5 &bull; Accountability</span>
                      <h3 class="phase-title">Credentials, ethics and evidence of results matter more</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Coaching is largely unregulated. There are no strict legal requirements to call yourself a life coach (<a href="https://www-cloudfront-alias.coursera.org/in/articles/certified-life-coach" target="_blank" rel="noopener noreferrer" class="link-inline">Coursera</a>). As more people enter the field, clients are becoming more careful.
                    </p>
                    <p>
                      In ICF's 2026 consumer research, <strong>77% of consumers said they value professional credentials</strong> when choosing a coach, and <strong>76% consider evidence of results important</strong> (<a href="https://coachingfederation.org/blog/new-consumer-insights-for-your-practice-and-the-profession/" target="_blank" rel="noopener noreferrer" class="link-inline">ICF</a>).
                    </p>
                    <div class="brand-example-callout mt-4">
                      <strong>What this means:</strong> Expect coaches to be more transparent about their training, ethical standards, methods and what clients can realistically expect. Be cautious of anyone promising guaranteed outcomes, quick transformations or "cures".
                    </div>
                  </div>
                </div>

                <!-- Trend 6 -->
                <div class="brand-phase-box" id="trend-6">
                  <div class="phase-header">
                    <span class="phase-num">06</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 6 &bull; Shared Practice</span>
                      <h3 class="phase-title">Group coaching and community grow alongside one-to-one</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      One-to-one coaching isn't going away. But more coaches now offer group programmes, cohorts and communities, where a small group works through a shared theme together.
                    </p>
                    <p>
                      Robust industry-wide data on this shift is still limited, but it's visible across coaching platforms. One platform reported that nearly half of its coaches now operate hybrid models, with group coaching and community features treated as core parts of the service (<a href="https://www.trainerize.com/blog/tz-collective-event-recap-how-coaches-grow-through-community/" target="_blank" rel="noopener noreferrer" class="link-inline">ABC Trainerize</a>).
                    </p>
                    <p>
                      For clients, group coaching can mean lower cost, peer support and shared accountability. The trade-off is less individual attention. Many people now start with a group workshop and move to one-to-one coaching when they want deeper personal work.
                    </p>
                  </div>
                </div>

                <!-- Trend 7 -->
                <div class="brand-phase-box" id="trend-7">
                  <div class="phase-header">
                    <span class="phase-num">07</span>
                    <div class="flex-1">
                      <span class="phase-tag">Trend 7 &bull; Global &amp; Cultural Shift</span>
                      <h3 class="phase-title">Emerging markets, including India, drive growth</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Coaching's centre of gravity is shifting. Between 2019 and 2022, the number of coach practitioners in Asia grew by <strong>86%</strong>, one of the fastest increases of any region (<a href="https://coachingfederation.org/app/uploads/2023/04/2023ICFGlobalCoachingStudy_ExecutiveSummary.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">ICF 2023</a>).
                    </p>
                    <p>
                      Emerging regions are also leading in client growth. Coaches in the Middle East and Africa reported 72% client growth, Latin America and the Caribbean 65%, and Asia 63% (<a href="https://learningnews.com/news/learning-news/2026/coaching-market-grows-as-ai-adoption-lags" target="_blank" rel="noopener noreferrer" class="link-inline">Learning News, citing ICF</a>).
                    </p>
                    <p>
                      Alongside this growth, there's a quieter trend: <strong>culturally rooted coaching</strong>. Many clients want coaching that respects their family structures, values and traditions, rather than models imported without change. In India, this often means coaching that blends modern methods with reflective practices such as mindfulness, journaling and self-inquiry.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <!-- Future of Coaching Industry in India -->
            <div class="section-block" id="india-future">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                What Is the Future of the <em>Coaching Industry in India?</em>
              </h2>
              <p>
                India looks set to be one of the most important coaching markets of the next decade, though the data is still developing.
              </p>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div class="brand-phase-box p-5">
                  <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">Fast Growth Projections</span>
                  <p class="text-xs sm:text-sm text-primary-contrast m-0">
                    An industry whitepaper presented at a 2025 HR conference described India as the world's second-fastest-growing market for coaching platforms, projecting India's digital coaching market to grow from <strong>US$231.6 million in 2023 to US$971 million by 2034</strong> (<a href="https://www.tribuneindia.com/news/business/global-coaching-platforms-to-triple-by-2035-india-ranks-among-fastest-growing-markets-weace-unveils-whitepaper-at-conference-2" target="_blank" rel="noopener noreferrer" class="link-inline">Tribune India</a>). Treat these as industry projections, not official statistics.
                  </p>
                </div>
                <div class="brand-phase-box p-5">
                  <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">Clear Demand Drivers</span>
                  <p class="text-xs sm:text-sm text-primary-contrast m-0">
                    Workplace stress, competitive job markets, career changes and a growing openness to talking about mental wellbeing.
                  </p>
                </div>
                <div class="brand-phase-box p-5">
                  <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">Access Beyond Metros</span>
                  <p class="text-xs sm:text-sm text-primary-contrast m-0">
                    Online coaching lets people in tier-2 and tier-3 cities work with experienced coaches without travel.
                  </p>
                </div>
                <div class="brand-phase-box p-5">
                  <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">A Maturity Gap</span>
                  <p class="text-xs sm:text-sm text-primary-contrast m-0">
                    As in the rest of the world, the industry is unregulated. Choosing credentialed, ethical coaches matters even more in a fast-growing market.
                  </p>
                </div>
              </div>

              <p class="myth-insight-box">
                The biggest opportunity may be the awareness gap itself. Many people know the word "coach" but aren't sure how coaching differs from therapy, mentoring or advice. Coaches who explain this clearly will build the most trust.
              </p>
            </div>

            <!-- Personal Development Trends for 2026 and Beyond -->
            <div class="section-block" id="personal-development-trends">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Personal Development Trends <em>for 2026 and Beyond</em>
              </h2>
              <p>
                Beyond coaching itself, a few wider self-development trends are shaping how people grow:
              </p>
              <ul class="space-y-3 list-none pl-0 my-4 text-primary-contrast text-sm sm:text-base">
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>From hustle to sustainable growth:</strong> Less focus on doing more, and more on clarity, rest and direction.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Mindful use of technology:</strong> People want help managing digital overload, not just more productivity apps.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Systems over resolutions:</strong> A shift from big annual goals to small daily practices and habits.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Inner work becomes mainstream:</strong> Practices such as reflection, breathwork and journaling move from niche to everyday.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Human skills as career protection:</strong> As AI spreads, people invest in focus, emotional intelligence and judgement.</span>
                </li>
              </ul>
              <p class="text-sm text-muted-contrast">
                You can read more about these in our guides on <NuxtLink to="/blog/why-traditional-goal-setting-doesnt-work" class="link-inline font-semibold">why traditional goal setting doesn't work</NuxtLink> and <NuxtLink to="/blog/10-skills-you-need-to-succeed-in-an-ai-driven-world" class="link-inline font-semibold">the skills you need in an AI-driven world</NuxtLink>.
              </p>
            </div>

            <!-- What These Trends Mean for You -->
            <div class="section-block" id="what-this-means">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
                What These Trends <em>Mean for You</em>
              </h2>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- For Seekers -->
                <div class="brand-phase-box">
                  <span class="phase-tag mb-2">If You're Considering a Life Coach</span>
                  <ol class="space-y-3 text-sm sm:text-base text-primary-contrast list-decimal pl-5 mt-2 mb-0">
                    <li><strong>Get clear on why you want coaching.</strong> Is it a decision, a pattern, a transition or a feeling of being stuck?</li>
                    <li><strong>Check credentials and ethics.</strong> Ask about their training, any professional body membership and their code of ethics.</li>
                    <li><strong>Ask how they work.</strong> Sessions, duration, between-session support and how they use technology or AI.</li>
                    <li><strong>Ask what happens if coaching isn't the right fit,</strong> including when they would refer you to a mental health professional.</li>
                    <li><strong>Start small.</strong> A workshop, a discovery call or a short programme lets you test fit before committing.</li>
                  </ol>
                </div>

                <!-- For Coaches -->
                <div class="brand-phase-box">
                  <span class="phase-tag mb-2">If You're a Coach</span>
                  <ul class="space-y-3 list-none pl-0 text-sm sm:text-base text-primary-contrast mt-2 mb-0">
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>Learn to use AI tools for support, while protecting confidentiality and the human relationship.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>Choose a clear specialisation based on who you genuinely understand.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>Be transparent about credentials, methods and realistic outcomes.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>Consider group formats to make coaching more affordable and accessible.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>Know your boundaries and build referral relationships with mental health professionals.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Frequently Asked Questions -->
            <div class="section-block" id="faqs">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
                Frequently Asked <em>Questions</em>
              </h2>

              <div class="space-y-4">
                <div
                  v-for="(faq, fIdx) in faqs"
                  :key="fIdx"
                  class="brand-faq-item"
                >
                  <button
                    type="button"
                    class="brand-faq-btn"
                    @click="toggleFaq(fIdx)"
                    :aria-expanded="openFaqs[fIdx] ? 'true' : 'false'"
                  >
                    <span class="font-serif font-bold text-base sm:text-lg text-primary-contrast text-left pr-4">
                      {{ faq.q }}
                    </span>
                    <span class="faq-icon" :class="{ open: openFaqs[fIdx] }">
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  <div v-show="openFaqs[fIdx]" class="brand-faq-content">
                    <p class="text-sm sm:text-base text-muted-contrast m-0 leading-relaxed">
                      {{ faq.a }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Conclusion -->
            <div class="section-block" id="conclusion">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Conclusion: A Profession <em>Growing Up</em>
              </h2>
              <p>
                The future of life coaching isn't humans versus machines, or online versus offline. It's a profession growing up.
              </p>
              <p>
                Coaching is reaching more people in more places, using technology to extend support between sessions, and focusing on the issues people struggle with most: clarity, stress, direction and balance. At the same time, clients are asking sharper questions about credentials, ethics and results, and that is good for everyone.
              </p>
              <p>
                What won't change is the core of coaching: <strong>a person who is fully present with you, asks the questions you've been avoiding, and helps you act on what you already know matters.</strong>
              </p>
            </div>

            <!-- Clarity Reset CTA Banner -->
            <div class="brand-reset-box">
              <span class="brand-reset-pill">Free Clarity Reset Workshop</span>
              <h3 class="text-2xl sm:text-3xl font-serif font-bold text-[#F8F5EF] mb-3">
                Curious About Coaching, Without the Pressure?
              </h3>
              <p class="text-sm sm:text-base text-[#EAE2D4] mb-6 max-w-xl leading-relaxed">
                If you're curious about coaching but not sure it's for you, start with a simple, no-pressure step. Join our free Clarity Reset Workshop, a calm, guided session to step out of the mental noise and see what you want next.
              </p>
              <div class="flex items-center gap-4 flex-wrap">
                <NuxtLink to="/programmes" class="btn-gold">
                  Reserve your free seat &rarr;
                </NuxtLink>
                <NuxtLink to="/life-coaching" class="btn-outline-gold">
                  Book a 1-on-1 Session &rarr;
                </NuxtLink>
              </div>
            </div>

            <div class="text-xs text-muted-contrast text-center mt-6">
              The Narayan Presence offers coaching and reflective practice. It is not a substitute for therapy or medical care.
            </div>

          </article>

          <!-- Sticky Editorial Sidebar -->
          <aside class="article-sidebar">
            <div class="sidebar-sticky-wrap">

              <!-- Table of Contents -->
              <div class="sidebar-card">
                <div class="sidebar-card-header">
                  <span class="sidebar-icon">📑</span>
                  <h3 class="sidebar-title">In This Guide</h3>
                </div>
                <nav class="sidebar-nav">
                  <a href="#introduction" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Introduction &amp; The Gap
                  </a>
                  <a href="#industry-stats" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> ICF Coaching Statistics
                  </a>
                  <a href="#trend-1" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 01. AI Supports, Human Leads
                  </a>
                  <a href="#trend-2" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 02. Online Coaching Default
                  </a>
                  <a href="#trend-3" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 03. Mental Clarity &amp; Wellbeing
                  </a>
                  <a href="#trend-4" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 04. Specialisation Over Generalists
                  </a>
                  <a href="#trend-5" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 05. Credentials &amp; Ethics
                  </a>
                  <a href="#trend-6" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 06. Group &amp; Community Coaching
                  </a>
                  <a href="#trend-7" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 07. Emerging Markets &amp; India
                  </a>
                  <a href="#india-future" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Coaching Industry in India
                  </a>
                  <a href="#what-this-means" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> What This Means for You
                  </a>
                  <a href="#faqs" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Frequently Asked Questions
                  </a>
                </nav>
              </div>

              <!-- Key Takeaways -->
              <div class="sidebar-card">
                <div class="sidebar-card-header">
                  <span class="sidebar-icon">📊</span>
                  <h3 class="sidebar-title">Key ICF Data Points</h3>
                </div>
                <ul class="sidebar-takeaways">
                  <li>
                    <strong>US$5.34 Billion:</strong> Global coaching revenue grew 17% since 2023 across 122,974 practitioners.
                  </li>
                  <li>
                    <strong>80% Human-Led:</strong> Consumers expect AI tools to assist, but strongly prefer human empathy and connection.
                  </li>
                  <li>
                    <strong>India Growth:</strong> Digital coaching platforms in India are projected to reach US$971M by 2034.
                  </li>
                </ul>
              </div>

              <!-- Author Card -->
              <div class="sidebar-card author-sidebar-card">
                <div class="flex items-center gap-3.5 mb-3">
                  <img src="/ranu.webp" alt="Ranu Patel" class="sidebar-author-img" />
                  <div>
                    <div class="sidebar-author-name">Ranu Patel</div>
                    <div class="sidebar-author-title">Life &amp; Transformation Coach</div>
                  </div>
                </div>
                <p class="sidebar-author-bio">
                  Founder of The Narayan Presence. Helping professionals and seekers transition from mental overwhelm to centered mastery.
                </p>
                <NuxtLink to="/life-coaching" class="sidebar-author-link">
                  Work with Ranu 1-on-1 &rarr;
                </NuxtLink>
              </div>

              <!-- Featured Workshop Widget -->
              <div class="sidebar-card workshop-sidebar-card">
                <span class="sidebar-pill">Free Live Session</span>
                <h4 class="sidebar-cta-title">The Clarity Reset Workshop</h4>
                <p class="sidebar-cta-text">
                  Step out of the mental noise and experience calm, presence-centered coaching with Ranu Patel.
                </p>
                <NuxtLink to="/programmes" class="btn-sidebar-gold">
                  Reserve Free Seat &rarr;
                </NuxtLink>
              </div>

              <!-- Recommended Reading -->
              <div class="sidebar-card">
                <div class="sidebar-card-header">
                  <span class="sidebar-icon">📖</span>
                  <h3 class="sidebar-title">Recommended Reading</h3>
                </div>
                <div class="space-y-3">
                  <NuxtLink to="/blog/can-ai-replace-human-coaches-in-2026" class="sidebar-related-item">
                    <span class="related-tag">Coaching &amp; AI</span>
                    <span class="related-title">Can AI Replace Human Coaches in 2026?</span>
                  </NuxtLink>
                  <NuxtLink to="/blog/why-traditional-goal-setting-doesnt-work" class="sidebar-related-item">
                    <span class="related-tag">Mindfulness &amp; Clarity</span>
                    <span class="related-title">Why Traditional Goal Setting Doesn't Work</span>
                  </NuxtLink>
                  <NuxtLink to="/blog/10-skills-you-need-to-succeed-in-an-ai-driven-world" class="sidebar-related-item">
                    <span class="related-tag">Future &amp; Mastery</span>
                    <span class="related-title">10 Skills You Need to Succeed in an AI-Driven World</span>
                  </NuxtLink>
                </div>
              </div>

            </div>
          </aside>
        </div><!-- /.article-layout-grid -->
      </div><!-- /.wrap -->
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTheme } from '~/composables/useTheme'

const { isDark } = useTheme()

// FAQ Accordion State
const openFaqs = ref<Record<number, boolean>>({
  0: true,
  1: false,
  2: false,
  3: false,
  4: false,
  5: false
})

const toggleFaq = (idx: number) => {
  openFaqs.value[idx] = !openFaqs.value[idx]
}

const faqs = [
  {
    q: 'What is the future of life coaching?',
    a: 'Life coaching is becoming more hybrid (human-led with AI support), online, specialised and focused on mental clarity and wellbeing. Clients increasingly expect credentials and evidence of results, and growth is fastest in emerging markets such as Asia.'
  },
  {
    q: 'Is the life coaching industry growing?',
    a: 'Yes. The 2025 ICF Global Coaching Study counted a record 122,974 coach practitioners and US$5.34 billion in revenue, up 17% since 2023. Most coaches expect revenue to keep growing.'
  },
  {
    q: 'Will AI replace life coaches?',
    a: 'Current evidence suggests AI will support coaching rather than replace it. In ICF\'s 2026 consumer research, 80% of consumers said they prefer coaching to remain human-led, citing concerns about losing empathy and human connection.'
  },
  {
    q: 'What is the future of life coaching in India?',
    a: 'India is one of the fastest-growing coaching markets, driven by workplace stress, career change and online access. Industry projections are strong, but the sector is unregulated, so choosing credentialed and ethical coaches is important.'
  },
  {
    q: 'What are the biggest coaching trends for 2026?',
    a: 'Hybrid human and AI coaching, online delivery as the default, a focus on mental clarity and wellbeing, specialisation, stronger emphasis on credentials and results, group and community coaching, and growth in emerging markets.'
  },
  {
    q: 'Is online life coaching as effective as in-person coaching?',
    a: 'For many people, online coaching works well and makes coaching more accessible. What matters most is the coach\'s skill, the trust between coach and client, and the client\'s readiness to act, not the format.'
  }
]

useHead({
  title: 'The Future of Life Coaching: 7 Trends to Watch (2027) — Narayan Presence',
  meta: [
    { name: 'description', content: 'Coaching hit $5.34bn and 80% still want it human-led. 7 trends shaping life coaching worldwide and in India, and what they mean for you.' },
    { name: 'keywords', content: 'future of life coaching, future of coaching, future of coaching industry, future of coaching industry in india, what is the future of life coaching in india, life coaching trends, coaching trends 2026, coaching industry trends, online coaching trends, life coaching industry trends, life coaching industry growth, personal development trends, personal development trends 2026, self development trends, life coaching industry, life coaching industry in india, life coaching industry statistics, online life coaching, online life coaching services, ai coaching' },
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
    { name: 'author', content: 'Ranu Patel' },
    { property: 'og:title', content: 'The Future of Life Coaching: 7 Trends to Watch (2027)' },
    { property: 'og:description', content: 'Coaching hit $5.34bn and 80% still want it human-led. 7 trends shaping life coaching worldwide and in India, and what they mean for you.' },
    { property: 'og:image', content: 'https://narayanpresence.com/images/blog/the-future-of-life-coaching-7-trends-changing-personal-development.jpg' },
    { property: 'og:image:alt', content: 'Online life coaching session between a coach and client, representing the future of life coaching' },
    { property: 'og:url', content: 'https://narayanpresence.com/blog/the-future-of-life-coaching-7-trends-changing-personal-development' },
    { property: 'og:type', content: 'article' },
    { property: 'og:site_name', content: 'The Narayan Presence' },
    { property: 'article:published_time', content: '2026-12-01T00:00:00+05:30' },
    { property: 'article:modified_time', content: '2026-12-02T16:26:00+05:30' },
    { property: 'article:section', content: 'Coaching Insights' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'The Future of Life Coaching: 7 Trends to Watch (2027)' },
    { name: 'twitter:description', content: 'Coaching hit $5.34bn and 80% still want it human-led. 7 trends shaping life coaching worldwide and in India.' },
    { name: 'twitter:image', content: 'https://narayanpresence.com/images/blog/the-future-of-life-coaching-7-trends-changing-personal-development.jpg' }
  ],
  link: [
    { rel: 'canonical', href: 'https://narayanpresence.com/blog/the-future-of-life-coaching-7-trends-changing-personal-development' },
    { rel: 'stylesheet', href: '/style.css' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://narayanpresence.com/#organization',
            'name': 'The Narayan Presence',
            'url': 'https://narayanpresence.com',
            'logo': {
              '@type': 'ImageObject',
              'url': 'https://narayanpresence.com/logo.png'
            }
          },
          {
            '@type': 'BlogPosting',
            '@id': 'https://narayanpresence.com/blog/the-future-of-life-coaching-7-trends-changing-personal-development#article',
            'headline': 'The Future of Life Coaching: 7 Trends Changing Personal Development',
            'description': 'Coaching hit $5.34bn and 80% still want it human-led. 7 trends shaping life coaching worldwide and in India, and what they mean for you.',
            'image': 'https://narayanpresence.com/images/blog/the-future-of-life-coaching-7-trends-changing-personal-development.jpg',
            'datePublished': '2026-12-01T00:00:00+05:30',
            'dateModified': '2026-12-02T16:26:00+05:30',
            'articleSection': 'Coaching Insights',
            'keywords': ['future of life coaching', 'life coaching trends', 'coaching industry growth', 'online life coaching', 'future of coaching in India'],
            'mainEntityOfPage': 'https://narayanpresence.com/blog/the-future-of-life-coaching-7-trends-changing-personal-development',
            'author': {
              '@type': 'Person',
              'name': 'Ranu Patel',
              'jobTitle': 'Life Transformation Coach & Healer',
              'url': 'https://narayanpresence.com/founder'
            },
            'publisher': {
              '@id': 'https://narayanpresence.com/#organization'
            }
          },
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': 'https://narayanpresence.com/'
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': 'Blog & Journal',
                'item': 'https://narayanpresence.com/blog'
              },
              {
                '@type': 'ListItem',
                'position': 3,
                'name': 'The Future of Life Coaching: 7 Trends',
                'item': 'https://narayanpresence.com/blog/the-future-of-life-coaching-7-trends-changing-personal-development'
              }
            ]
          },
          {
            '@type': 'FAQPage',
            'mainEntity': faqs.map(f => ({
              '@type': 'Question',
              'name': f.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': f.a
              }
            }))
          }
        ]
      })
    }
  ]
})
</script>

<style scoped>
.narayan-subpage {
  font-family: 'DM Sans', -apple-system, sans-serif;
  color: var(--body);
}

:global(html) {
  scroll-behavior: smooth;
}

.narayan-subpage h1,
.narayan-subpage h2,
.narayan-subpage h3,
.narayan-subpage h4 {
  font-family: 'Fraunces', Georgia, serif;
}

/* Category Pill */
.brand-category-pill {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px 12px;
  border-radius: 9999px;
  background: #171B48;
  color: #F8D78B;
  border: 1px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 2px 8px rgba(15, 18, 51, 0.25);
}

/* Hero Typography */
.hero-article-title {
  margin-top: 18px;
  font-size: clamp(32px, 4.4vw, 56px);
  line-height: 1.15;
  font-weight: 300;
  letter-spacing: -0.02em;
  color: #F8F5EF;
}

.hero-article-title em {
  color: #F8D78B;
  font-style: italic;
  font-weight: 400;
}

/* Author Bio Bar */
.author-bio-bar {
  margin-top: 28px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 20px;
  border-top: 1px solid rgba(217, 170, 85, 0.25);
}

.author-avatar-wrap {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  padding: 2px;
  background: linear-gradient(135deg, #D9AA55 0%, #7A5718 100%);
  box-shadow: 0 0 16px rgba(217, 170, 85, 0.35);
  flex-shrink: 0;
}

.author-avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}

.author-name {
  font-size: 15px;
  font-weight: 700;
  color: #F8F5EF;
}

.author-role {
  font-size: 12px;
  color: #F8D78B;
  margin-top: 2px;
}

/* Featured Cover Presentation */
.article-cover-wrapper {
  margin-bottom: 40px;
}

.article-cover-box {
  border-radius: 24px;
  overflow: hidden;
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 24px 60px -15px rgba(0, 0, 0, 0.7), 0 0 35px -5px rgba(217, 170, 85, 0.22);
  background: #0F1233;
}

.article-cover-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.article-cover-caption {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  padding: 0 8px;
  flex-wrap: wrap;
}

.caption-badge {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #0F1233;
  background: #F8D78B;
  padding: 3px 10px;
  border-radius: 9999px;
}

.caption-divider {
  color: rgba(217, 170, 85, 0.4);
}

.caption-text {
  font-size: 13px;
  color: #EAE2D4;
  opacity: 0.85;
}

/* Editorial 2-Column Grid Layout */
.article-layout-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  position: relative;
}

@media (min-width: 1024px) {
  .article-layout-grid {
    grid-template-columns: minmax(0, 1fr) 340px;
    gap: 48px;
    align-items: start;
  }
}

@media (min-width: 1280px) {
  .article-layout-grid {
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: 56px;
  }
}

.article-main-col {
  min-width: 0;
}

.section-block {
  scroll-margin-top: 100px;
}

/* Sidebar Styling */
.article-sidebar {
  width: 100%;
}

.sidebar-sticky-wrap {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (min-width: 1024px) {
  .sidebar-sticky-wrap {
    position: sticky;
    top: 96px;
  }
}

.sidebar-card {
  border-radius: 20px;
  padding: 24px 22px;
  background: linear-gradient(160deg, #181D50 0%, #0F133B 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.35);
  box-shadow: 0 10px 28px -6px rgba(0, 0, 0, 0.45);
}

.sidebar-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(217, 170, 85, 0.2);
}

.sidebar-icon {
  font-size: 18px;
}

.sidebar-title {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 17px;
  font-weight: 700;
  color: #F8D78B;
  margin: 0;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sidebar-nav-link {
  font-size: 13.5px;
  color: #EDE8DF;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.15s ease;
  line-height: 1.4;
  padding: 5px 8px;
  border-radius: 8px;
}

.sidebar-nav-link:hover {
  color: #F8D78B;
  background: rgba(217, 170, 85, 0.12);
  transform: translateX(3px);
}

.nav-dot {
  color: #D9AA55;
  font-size: 15px;
}

.sidebar-takeaways {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar-takeaways li {
  font-size: 13.5px;
  line-height: 1.55;
  color: #EDE8DF;
  padding-left: 14px;
  border-left: 2px solid #D9AA55;
}

.sidebar-takeaways strong {
  color: #F8D78B;
}

.sidebar-author-img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid #D9AA55;
}

.sidebar-author-name {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 16px;
  font-weight: 700;
  color: #F8F5EF;
}

.sidebar-author-title {
  font-size: 12px;
  color: #F8D78B;
}

.sidebar-author-bio {
  font-size: 13px;
  line-height: 1.55;
  color: #EDE8DF;
  opacity: 0.85;
  margin: 0 0 14px 0 !important;
}

.sidebar-author-link {
  font-size: 13px;
  font-weight: 700;
  color: #F8D78B;
  text-decoration: none;
  display: inline-block;
  transition: color 0.15s ease;
}

.sidebar-author-link:hover {
  color: #FFFFFF;
}

.workshop-sidebar-card {
  background: linear-gradient(150deg, #20184A 0%, #120F36 100%);
  border-color: rgba(217, 170, 85, 0.5);
}

.sidebar-pill {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #0F1233;
  background: #F8D78B;
  padding: 3px 10px;
  border-radius: 9999px;
  margin-bottom: 10px;
}

.sidebar-cta-title {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 19px;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 6px;
}

.sidebar-cta-text {
  font-size: 13px;
  line-height: 1.55;
  color: #EDE8DF;
  margin-bottom: 16px !important;
}

.btn-sidebar-gold {
  display: block;
  text-align: center;
  font-size: 13.5px;
  font-weight: 700;
  color: #0F1233 !important;
  background: linear-gradient(135deg, #F8D78B 0%, #D9AA55 100%);
  padding: 10px 18px;
  border-radius: 9999px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-sidebar-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(217, 170, 85, 0.4);
}

.sidebar-related-item {
  display: block;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(15, 18, 51, 0.5);
  border: 1px solid rgba(217, 170, 85, 0.2);
  text-decoration: none;
  transition: all 0.15s ease;
}

.sidebar-related-item:hover {
  border-color: #D9AA55;
  background: rgba(23, 27, 72, 0.7);
  transform: translateX(2px);
}

.related-tag {
  display: block;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #D9AA55;
  margin-bottom: 2px;
}

.related-title {
  display: block;
  font-size: 13px;
  color: #F8F5EF;
  line-height: 1.45;
  font-weight: 500;
}

/* Article Typography */
.article-prose {
  font-size: 18.5px;
  line-height: 1.85;
  color: #EDE8DF;
}

.article-prose p {
  color: #EDE8DF;
  margin-bottom: 22px;
}

:global(:root:not([data-theme="light"])) .article-prose p,
:global([data-theme="dark"]) .article-prose p {
  color: #EDE8DF;
}

:global(:root:not([data-theme="light"])) .article-prose strong,
:global([data-theme="dark"]) .article-prose strong {
  color: #FFFFFF;
  font-weight: 600;
}

:global(:root:not([data-theme="light"])) .article-prose em,
:global([data-theme="dark"]) .article-prose em {
  color: #F8D78B;
}

.brand-gold-heading {
  color: var(--fg);
}

.brand-gold-heading em {
  color: #D9AA55;
  font-style: italic;
}

:global(:root:not([data-theme="light"])) .brand-gold-heading em,
:global([data-theme="dark"]) .brand-gold-heading em {
  color: #F8D78B;
}

.text-primary-contrast {
  color: #F8F5EF;
}

.text-muted-contrast {
  color: #EAE2D4;
  opacity: 0.85;
}

.intro-lead-text {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 24px;
  line-height: 1.55;
  color: #FFFFFF !important;
  font-weight: 600;
  margin-bottom: 18px;
}

/* Inline Links */
.link-inline {
  color: #F8D78B;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s ease;
}

.link-inline:hover {
  color: #FFFFFF;
}

/* Research / Quote Callout Card */
.research-warning-card {
  position: relative;
  margin: 32px 0;
  padding: 30px 32px;
  border-radius: 22px;
  background: linear-gradient(150deg, #1A1F56 0%, #11153D 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  border-left: 5px solid #D9AA55;
  box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(248, 215, 139, 0.2);
}

.warning-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 10px;
}

.warning-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #F8D78B;
  background: rgba(217, 170, 85, 0.15);
  border: 1px solid rgba(217, 170, 85, 0.35);
  padding: 4px 12px;
  border-radius: 9999px;
}

.warning-study-tag {
  font-size: 12px;
  color: #EAE2D4;
  opacity: 0.75;
  font-family: monospace;
}

.warning-quote-text {
  font-family: 'Fraunces', Georgia, serif;
  font-style: italic;
  font-size: 21px;
  line-height: 1.65;
  color: #F8F5EF;
  margin: 0 0 14px 0;
  position: relative;
}

.quote-symbol {
  color: #F8D78B;
  font-size: 28px;
  margin-right: 4px;
  line-height: 1;
}

.quote-symbol-close {
  color: #F8D78B;
  font-size: 28px;
  margin-left: 4px;
  line-height: 1;
}

.warning-citation {
  font-size: 13.5px;
  color: #D9AA55;
  font-weight: 500;
  border-top: 1px solid rgba(217, 170, 85, 0.2);
  padding-top: 12px;
}

/* Practical Insight & Caveat Boxes */
.myth-insight-box {
  padding: 20px 24px;
  border-radius: 16px;
  background: linear-gradient(150deg, #181D52 0%, #10143C 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(248, 215, 139, 0.15);
  font-size: 15.5px;
  line-height: 1.7;
  color: #EDE8DF;
}

.brand-caveat {
  font-size: 14.5px !important;
  color: #EDE8DF !important;
  padding: 14px 18px;
  border-radius: 12px;
  background: linear-gradient(150deg, #131742 0%, #0D1030 100%);
  border: 1px solid rgba(217, 170, 85, 0.3);
  border-left: 3px solid #D9AA55;
  margin: 16px 0 !important;
  line-height: 1.65;
}

/* Brand Example Callout */
.brand-example-callout {
  padding: 16px 20px;
  border-radius: 14px;
  background: linear-gradient(145deg, #131742 0%, #0D1030 100%);
  border: 1px solid rgba(217, 170, 85, 0.35);
  border-left: 3px solid #D9AA55;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
  font-size: 14.5px;
  line-height: 1.65;
  color: #EDE8DF;
}

/* Executive Box */
.brand-executive-box {
  margin: 36px 0;
  padding: 32px 30px;
  border-radius: 24px;
  background: linear-gradient(145deg, #171B48 0%, #0F1233 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.5);
  position: relative;
}

.brand-executive-box p {
  color: #EAE2D4;
}

.brand-executive-box strong {
  color: #F8F5EF;
}

.brand-executive-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #0F1233;
  background: #F8D78B;
  padding: 4px 12px;
  border-radius: 9999px;
  margin-bottom: 14px;
}

/* Phase Boxes */
.brand-phase-box {
  border-radius: 20px;
  padding: 28px 26px;
  background: linear-gradient(160deg, #1A1F52 0%, #10143B 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.4);
  box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  transition: all 0.25s ease;
}

.brand-phase-box:hover {
  transform: translateY(-3px);
  border-color: rgba(217, 170, 85, 0.65);
  box-shadow: 0 16px 36px -8px rgba(0, 0, 0, 0.6), 0 0 20px rgba(217, 170, 85, 0.15);
}

.phase-header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(217, 170, 85, 0.2);
}

.phase-num {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #171B48;
  color: #F8D78B;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Fraunces', Georgia, serif;
  font-weight: 700;
  font-size: 18px;
  border: 1px solid rgba(217, 170, 85, 0.4);
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(15, 18, 51, 0.2);
}

.phase-tag {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #F8D78B;
  display: inline-block;
  margin-bottom: 4px;
}

.phase-title {
  font-size: 19px;
  font-weight: 700;
  font-family: 'Fraunces', Georgia, serif;
  color: var(--fg);
  line-height: 1.35;
  margin: 0;
}

.phase-body p {
  font-size: 16px;
  line-height: 1.75;
  margin-bottom: 14px;
}

/* Tables */
.brand-table-wrap {
  overflow-x: auto;
  border-radius: 18px;
  border: 1.5px solid rgba(217, 170, 85, 0.3);
  box-shadow: 0 8px 24px -4px rgba(23, 27, 72, 0.08);
  margin: 24px 0;
}

.brand-plan-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}

.brand-plan-table th {
  background: #171B48;
  color: #F8D78B;
  font-family: 'Fraunces', Georgia, serif;
  font-weight: 700;
  text-align: left;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(217, 170, 85, 0.3);
}

.brand-plan-table td {
  padding: 16px 20px;
  border-bottom: 1px solid rgba(217, 170, 85, 0.15);
  vertical-align: middle;
}

.brand-plan-table tr:nth-child(even) {
  background: rgba(23, 27, 72, 0.3);
}

/* FAQ Accordion */
.brand-faq-item {
  border-radius: 16px;
  border: 1.5px solid rgba(217, 170, 85, 0.35);
  overflow: hidden;
  background: linear-gradient(160deg, #171C4F 0%, #0F133B 100%);
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.4);
  transition: border-color 0.2s ease;
}

.brand-faq-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 22px;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
}

.faq-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid rgba(217, 170, 85, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #F8D78B;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}

.faq-icon.open {
  transform: rotate(180deg);
  background: #171B48;
}

.brand-faq-content {
  padding: 16px 22px 22px 22px;
  border-top: 1px solid rgba(217, 170, 85, 0.15);
}

/* Workshop CTA Banner */
.brand-reset-box {
  margin-top: 48px;
  padding: 40px 36px;
  border-radius: 24px;
  background: linear-gradient(135deg, #171B48 0%, #0F1233 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.35);
  box-shadow: 0 20px 48px -12px rgba(15, 18, 51, 0.45);
  position: relative;
  overflow: hidden;
}

.brand-reset-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #0F1233;
  background: #F8D78B;
  padding: 4px 14px;
  border-radius: 9999px;
  margin-bottom: 14px;
}

.btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #D9AA55 0%, #C4953E 100%);
  color: #0F1233 !important;
  font-weight: 700;
  font-size: 15px;
  padding: 12px 24px;
  border-radius: 9999px;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(217, 170, 85, 0.35);
  transition: all 0.2s ease;
}

.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(217, 170, 85, 0.5);
  background: linear-gradient(135deg, #F8D78B 0%, #D9AA55 100%);
}

.btn-outline-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #F8D78B !important;
  border: 1.5px solid rgba(217, 170, 85, 0.6);
  font-weight: 700;
  font-size: 15px;
  padding: 11px 22px;
  border-radius: 9999px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-outline-gold:hover {
  border-color: #F8D78B;
  background: rgba(217, 170, 85, 0.15);
  transform: translateY(-2px);
}

@media (max-width: 640px) {
  .hero-article-title {
    font-size: 28px;
  }
  .brand-phase-box {
    padding: 20px 18px;
  }
  .brand-reset-box {
    padding: 28px 20px;
  }
}
</style>
