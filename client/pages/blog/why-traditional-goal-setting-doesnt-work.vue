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
          <NuxtLink to="/">Home</NuxtLink> / <NuxtLink to="/blog">Blog</NuxtLink> / Why Traditional Goal Setting Doesn't Work
        </p>

        <div class="flex items-center gap-2.5 flex-wrap">
          <span class="brand-category-pill">
            Personal Growth &bull; Mental Clarity
          </span>
          <span class="text-xs text-[#EAE2D4]/75 flex items-center gap-1 font-medium">
            <svg class="w-3.5 h-3.5 text-[#D9AA55]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            8 min read
          </span>
          <span class="text-xs text-[#EAE2D4]/40">&bull;</span>
          <span class="text-xs text-[#D9AA55] font-semibold tracking-wide">Updated 30 November 2026</span>
        </div>

        <h1 class="hero-article-title">
          Why Traditional Goal Setting Doesn't Work <em>(And What to Do Instead)</em>
        </h1>

        <p class="lead hero-in">
          Goals aren't useless—they're just misused. Discover why psychological research warns against overprescribing goals, and how a simple three-part method of Direction, System, and Intention creates sustainable progress for 2027.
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
        { label: 'Why Traditional Goal Setting Doesn\'t Work' }
      ]"
      :prev="{ label: 'All Articles', to: '/blog' }"
      :next="{ label: 'How to Reinvent Yourself in 2027', to: '/blog/how-to-reinvent-yourself-in-2027' }"
    />

    <!-- Main Article Body -->
    <section class="sec article-content-sec">
      <div class="wrap">
        <!-- Featured Image (Full Container Width) -->
        <div class="article-cover-wrapper mb-12">
          <div class="article-cover-box">
            <img
              src="/images/blog/why-traditional-goal-setting-doesnt-work.jpg"
              alt="Why Traditional Goal Setting Doesn't Work - The Narayan Presence with Ranu Patel"
              class="article-cover-img"
            />
          </div>
          <div class="article-cover-caption">
            <span class="caption-badge">Evidence-Based Personal Growth</span>
            <span class="caption-divider">•</span>
            <span class="caption-text">Psychological Frameworks &amp; Research Analysis by Ranu Patel</span>
          </div>
        </div>

        <!-- Editorial 2-Column Layout -->
        <div class="article-layout-grid">
          <!-- Main Article Prose Column -->
          <article class="article-prose space-y-12 leading-relaxed article-main-col">
          
          <!-- Introduction -->
          <div class="section-block">
            <!-- Harvard/Wharton Research Pullquote -->
            <div class="research-warning-card">
              <div class="warning-card-header">
                <span class="warning-badge">
                  <svg class="w-4 h-4 text-[#D9AA55]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Harvard &amp; Wharton Psychological Finding
                </span>
                <span class="warning-study-tag">Ordóñez et al., 2009</span>
              </div>
              <blockquote class="warning-quote-text">
                <span class="quote-symbol" aria-hidden="true">“</span>Goals should come with a warning label, like prescription-strength medicine. Used carelessly, they narrow vision, trigger reckless shortcuts, and erode intrinsic joy.<span class="quote-symbol-close" aria-hidden="true">”</span>
              </blockquote>
              <div class="warning-citation">
                — Ordóñez, Schweitzer, Galinsky &amp; Bazerman &bull; <em>Goals Gone Wild: The Systematic Side Effects of Overprescribing Goals</em>
              </div>
            </div>

            <!-- Narrative Opening -->
            <div class="intro-narrative mt-10">
              <p class="intro-lead-text">
                Every December, millions of people sit down with a fresh notebook and write the same kind of list.
              </p>

              <!-- Illustrated December Notebook Card -->
              <div class="resolution-notebook-card my-8">
                <div class="notebook-header">
                  <div class="flex items-center gap-2">
                    <span class="notebook-icon">📓</span>
                    <span class="notebook-title">The Typical December 31st List</span>
                  </div>
                  <span class="notebook-date">December 31st</span>
                </div>
                <ul class="notebook-list">
                  <li><span class="notebook-bullet">◻</span> Lose 10 kilos by summer</li>
                  <li><span class="notebook-bullet">◻</span> Earn 20% more revenue</li>
                  <li><span class="notebook-bullet">◻</span> Read 24 books this year</li>
                  <li><span class="notebook-bullet">◻</span> Finally start that business</li>
                </ul>
                <div class="notebook-verdict">
                  <span class="verdict-tag">By February:</span>
                  <span class="verdict-text">Most of those notebooks are tucked away in a drawer—abandoned not from lack of willpower, but from flawed goal architecture.</span>
                </div>
              </div>

              <p>
                The usual explanation is that people simply lack discipline. But here’s an uncomfortable fact: <strong>goal setting is one of the most studied ideas in psychology, and the research doesn't say <em>"try harder"</em>.</strong> It says that the way most of us set goals is the fundamental problem.
              </p>
              <p>
                Researchers from Harvard, Wharton, Northwestern and the University of Arizona even argued that goals should come with a warning label, like prescription-strength medicine (<a href="https://experts.arizona.edu/en/publications/goals-gone-wild-the-systematic-side-effects-of-overprescribing-go/" target="_blank" rel="noopener noreferrer" class="link-inline">Ordóñez et al., 2009</a>).
              </p>
              <p>
                This article explains why traditional goal setting so often fails, what the research actually recommends instead, and a simple three-part method (<strong>direction, system and intention</strong>) that you can use for 2027 and beyond.
              </p>
            </div>
          </div>

          <!-- The Short Answer Box -->
          <div class="brand-executive-box">
            <div class="brand-executive-pill">The Short Answer</div>
            <h3 class="text-xl sm:text-2xl font-bold font-serif mb-4 brand-gold-heading">
              Why Goal Setting <em>Doesn't Work</em>
            </h3>
            <p class="text-sm sm:text-base text-primary-contrast mb-3">
              Goal setting fails when a goal is asked to do a job it was never designed for.
            </p>
            <p class="text-sm sm:text-base text-primary-contrast mb-4">
              Goals are good at giving direction and focusing effort on simple, measurable tasks. They are poor at helping you learn something new, change who you are, or stay consistent through ordinary bad weeks. For those jobs, you need <strong>systems</strong> (what you do daily) and <strong>intentions</strong> (how you want to be while doing it).
            </p>
            <p class="text-sm sm:text-base font-semibold text-[#F8D78B] m-0">
              ✨ Goals aren't useless. They're just being used for the wrong jobs.
            </p>
          </div>

          <!-- Myth: Only 8% achieve their goals -->
          <div class="section-block" id="myth-8-percent">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              First, a Myth: <em>"Only 8% of People Achieve Their Goals"</em>
            </h2>
            <p>
              You'll see this number repeated on hundreds of self-help websites, often with no traceable scientific source. The best empirical research tells a very different story.
            </p>
            <p>
              In the largest experimental study of New Year’s resolutions, with 1,066 participants followed for a full year, <strong>55% of those who responded considered themselves successful at the one-year mark</strong> (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7725288" target="_blank" rel="noopener noreferrer" class="link-inline">Oscarsson et al., PLOS ONE, 2020</a>).
            </p>
            <div class="myth-insight-box my-6">
              <div class="flex items-start gap-3.5">
                <span class="text-2xl flex-shrink-0">💡</span>
                <div>
                  <h4 class="text-base font-bold text-[#F8D78B] font-serif mb-1">The Practical Takeaway</h4>
                  <p class="text-sm sm:text-base leading-relaxed text-[#EDE8DF] m-0">
                    The research shows that the reality isn't "almost everyone fails." Rather, <strong>how you frame and structure your intention makes a decisive difference</strong>. That's empowering news, because your daily systems are entirely within your conscious control.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Why do most goals fail? 6 reasons backed by research -->
          <div class="section-block" id="why-goals-fail">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
              Why Do Most Goals Fail? <em>6 Reasons Backed by Research</em>
            </h2>

            <div class="space-y-6">
              
              <!-- Reason 1 -->
              <div class="brand-phase-box">
                <div class="phase-header">
                  <span class="phase-num">01</span>
                  <div class="flex-1">
                    <span class="phase-tag">Research Insight</span>
                    <h3 class="phase-title">The Goal Is the Wrong Type for the Task</h3>
                  </div>
                </div>
                <div class="phase-body">
                  <p>
                    Classic goal-setting research shows that specific, difficult goals boost performance on simple, familiar tasks. But on complex or novel tasks, the evidence flips. Studies suggest that specific, difficult performance goals can actually harm learning and skill acquisition, and that <strong>learning goals work far better</strong> when a task is complex or you lack the initial knowledge to do it well (<a href="https://keep.lib.asu.edu/system/files/c160/Goal_setting_in_teams_the_impact_of_learning_and_performance_goals_on_process_and_performance.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">Seijts et al., via ASU</a>; <a href="https://philarchive.org/archive/ROHCMO" target="_blank" rel="noopener noreferrer" class="link-inline">Rohe et al.</a>).
                  </p>
                  <div class="brand-example-callout mt-4">
                    <strong>Real-World Example:</strong> <em>"Get 10 coaching clients by March"</em> is a performance goal. If you've never sold coaching before, <em>"Learn and test three distinct ways to find clients by March"</em> is a learning goal—and it is exponentially more likely to get you results without panic.
                  </div>
                </div>
              </div>

              <!-- Reason 2 -->
              <div class="brand-phase-box">
                <div class="phase-header">
                  <span class="phase-num">02</span>
                  <div class="flex-1">
                    <span class="phase-tag">Research Insight</span>
                    <h3 class="phase-title">Goals Narrow Your Vision and Create Side Effects</h3>
                  </div>
                </div>
                <div class="phase-body">
                  <p>
                    Ordóñez and colleagues identified systematic side effects of narrow goal setting: a blind tunnel vision that neglects everything outside the metric, riskier choices, a rise in ethical compromises, inhibited learning, and reduced intrinsic motivation (<a href="https://experts.arizona.edu/en/publications/goals-gone-wild-the-systematic-side-effects-of-overprescribing-go/" target="_blank" rel="noopener noreferrer" class="link-inline">Ordóñez et al., 2009</a>).
                  </p>
                  <p class="text-sm text-muted-contrast m-0">
                    In personal life, this looks like hitting a rigid career or body target while sleep, relationships, and genuine joy quietly disintegrate in the background.
                  </p>
                </div>
              </div>

              <!-- Reason 3 -->
              <div class="brand-phase-box">
                <div class="phase-header">
                  <span class="phase-num">03</span>
                  <div class="flex-1">
                    <span class="phase-tag">Research Insight</span>
                    <h3 class="phase-title">Imagining Success Can Drain Your Real Energy</h3>
                  </div>
                </div>
                <div class="phase-body">
                  <p>
                    Vision boards and "visualize yourself crossing the finish line" exercises feel exhilarating in the moment. But psychologist Gabriele Oettingen's research revealed that <strong>positive fantasies about an ideal future actually lowered people's blood pressure and physiological energy</strong> compared with realistic, grounded thinking.
                  </p>
                  <p class="text-sm text-muted-contrast m-0">
                    Fantasies give the brain a synthetic taste of victory, tricking the subconscious into feeling that the hard effort has already been done (<a href="https://www.bps.org.uk/research-digest/why-positive-fantasies-make-your-dreams-less-likely-come-true" target="_blank" rel="noopener noreferrer" class="link-inline">BPS Research Digest</a>).
                  </p>
                </div>
              </div>

              <!-- Reason 4 -->
              <div class="brand-phase-box">
                <div class="phase-header">
                  <span class="phase-num">04</span>
                  <div class="flex-1">
                    <span class="phase-tag">Research Insight</span>
                    <h3 class="phase-title">Announcing Your Goal Can Feel Like Achieving It</h3>
                  </div>
                </div>
                <div class="phase-body">
                  <p>
                    Telling everyone on social media about an identity goal (<em>"I'm finally writing my book"</em>) frequently backfires. In experiments led by Peter Gollwitzer, identity-related intentions that other people noticed and praised were acted on <strong>substantially less</strong> than intentions kept private (<a href="https://www.socmot.uni-konstanz.de/node/131" target="_blank" rel="noopener noreferrer" class="link-inline">Gollwitzer et al., 2009</a>).
                  </p>
                  <p class="text-sm text-muted-contrast m-0">
                    Being socially acknowledged creates a premature sense of identity possession, reducing the hunger to sit down and do the unglamorous daily work.
                  </p>
                </div>
              </div>

              <!-- Reason 5 -->
              <div class="brand-phase-box">
                <div class="phase-header">
                  <span class="phase-num">05</span>
                  <div class="flex-1">
                    <span class="phase-tag">Research Insight</span>
                    <h3 class="phase-title">Goals Tell You Where to Go, Not What to Do on Tuesday</h3>
                  </div>
                </div>
                <div class="phase-body">
                  <p>
                    James Clear, author of <em>Atomic Habits</em>, summarizes this truth brilliantly: <strong>winners and losers share the exact same goals</strong> (<a href="https://jamesclear.com/goals-systems" target="_blank" rel="noopener noreferrer" class="link-inline">James Clear</a>).
                  </p>
                  <p class="text-sm text-muted-contrast m-0">
                    Every athlete in an Olympic final wants the gold medal. The goal does not differentiate them. What they do on ordinary, rainy Tuesday mornings does.
                  </p>
                </div>
              </div>

              <!-- Reason 6 -->
              <div class="brand-phase-box">
                <div class="phase-header">
                  <span class="phase-num">06</span>
                  <div class="flex-1">
                    <span class="phase-tag">Research Insight</span>
                    <h3 class="phase-title">Goals Are Often Phrased as Things to Stop</h3>
                  </div>
                </div>
                <div class="phase-body">
                  <p>
                    <em>"Stop scrolling," "quit sugar," "no more procrastinating."</em>
                  </p>
                  <p>
                    In the landmark 1,066-person study, goals phrased as <strong>approaching something new succeeded 58.9% of the time</strong>, compared with just <strong>47.1%</strong> for avoidance goals centered on stopping an old behavior (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7725288" target="_blank" rel="noopener noreferrer" class="link-inline">Oscarsson et al., 2020</a>). The human nervous system directs energy toward creation far better than suppression.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <!-- Do SMART goals work? -->
          <div class="section-block" id="smart-goals">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              Do SMART Goals <em>Work?</em>
            </h2>
            <p>
              SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound) are valuable for clear, controllable tasks such as <em>"submit the tax report by Friday"</em> or <em>"save ₹10,000 this month"</em>.
            </p>
            <p>
              However, SMART goals consistently struggle in three everyday human situations:
            </p>
            <ul class="space-y-2 list-none pl-0 my-3 text-primary-contrast text-sm sm:text-base">
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>When you're learning something new:</strong> You cannot accurately assess what is "achievable" before you comprehend the terrain.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>When the goal is about who you want to become:</strong> Inner evolution like <em>"be more patient"</em> or <em>"lead with presence"</em> resists being squeezed into a mechanical metric.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>When life is unpredictable:</strong> A rigid, uncompromising deadline turns one difficult family or health month into total demoralization.</span>
              </li>
            </ul>
            <p class="text-sm text-muted-contrast">
              SMART goals aren't wrong. They are simply one specific tool, best reserved for closed-ended, predictable operational tasks.
            </p>
          </div>

          <!-- Systems vs goals: what's the difference? -->
          <div class="section-block" id="systems-vs-goals">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              Systems vs Goals: <em>What's the Difference?</em>
            </h2>
            <p>
              A <strong>goal</strong> is the destination or metric you want. A <strong>system</strong> is the repeatable process and cadence that reliably produces it (<a href="https://jamesclear.com/?p=5344" target="_blank" rel="noopener noreferrer" class="link-inline">James Clear</a>).
            </p>

            <div class="brand-table-wrap my-6">
              <table class="brand-plan-table">
                <thead>
                  <tr>
                    <th>Life Area</th>
                    <th>The Traditional Goal</th>
                    <th>The Sustainable System</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Health</strong></td>
                    <td>Lose 8 kilos by June</td>
                    <td>Walk 20 minutes after dinner; prep nutritious meals every Sunday</td>
                  </tr>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Career</strong></td>
                    <td>Get promoted this year</td>
                    <td>Share one proactive, useful strategic insight with my manager every Friday</td>
                  </tr>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Writing</strong></td>
                    <td>Publish a book</td>
                    <td>Write 300 words at 7:00 am every weekday morning</td>
                  </tr>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Money</strong></td>
                    <td>Save ₹2 Lakhs</td>
                    <td>Automated bank transfer to investments the moment salary credits</td>
                  </tr>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Mind</strong></td>
                    <td>Stop overthinking</td>
                    <td>Write top 3 worries on paper at 9:00 pm, then close the notebook</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p class="font-medium text-primary-contrast">
              Notice the crucial distinction: <strong>Every system is something you can execute today</strong>, regardless of how far away the horizon may appear.
            </p>
          </div>

          <!-- Building systems that actually stick -->
          <div class="section-block">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              Building Systems That <em>Actually Stick</em>
            </h2>
            <p>
              The most empirically verified tool for building a system is the <strong>if-then plan</strong> (implementation intention):
            </p>
            <div class="brand-practice-pill my-4">
              <span class="practice-label">The Core Formula:</span>
              <span class="text-lg font-serif">“If [Specific Trigger / Time / Location], then I will [Concrete Action].”</span>
            </div>
            <p>
              For example: <em>"If it is 7:00 am and I have poured my tea, then I will write for 15 minutes."</em>
            </p>
            <p>
              A landmark meta-analysis spanning 94 independent studies with over 8,000 participants concluded that implementation intentions have a <strong>medium-to-large positive effect</strong> on reaching personal and professional goals (<a href="https://www.socmot.uni-konstanz.de/sites/default/files/Gollwitzer_Oettingen_11_Planning_Goal_Striving.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">Gollwitzer &amp; Oettingen</a>).
            </p>
          </div>

          <!-- Intention setting: the missing piece -->
          <div class="section-block" id="intention-setting">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              Intention Setting: <em>The Missing Piece</em>
            </h2>
            <h3 class="text-xl font-serif font-bold text-primary-contrast mb-3">
              What Is Intention Setting? (Meaning)
            </h3>
            <p>
              Intention setting means consciously choosing <strong>how you want to be</strong>—your qualities, internal attitude, and manner of showing up—rather than only what you want to extract or achieve.
            </p>
            <p>
              A goal says: <em>"Run a half marathon."</em> An intention says: <em>"I move my body with patience, gratitude, and somatic respect."</em>
            </p>
            <p>
              You can achieve the external goal and still feel depleted and empty. But you can embody your intention every single day.
            </p>

            <div class="brand-example-callout my-6">
              <span class="text-xs font-bold uppercase tracking-wider text-[#F8D78B] block mb-1">Vedic Wisdom: Sankalpa</span>
              This principle holds deep roots in Indian contemplative tradition. In yoga, a <em>sankalpa</em> is a heartfelt resolve: a short, positive statement anchored in the present tense, such as <em>"peace is my true nature"</em> (<a href="https://www.yogapedia.com/definition/5751/sankalpa" target="_blank" rel="noopener noreferrer" class="link-inline">Yogapedia</a>). It begins from the grounded realization that you already possess the inner wholeness you seek (<a href="https://yogainternational.com/article/view/how-to-create-a-sankalpa" target="_blank" rel="noopener noreferrer" class="link-inline">Yoga International</a>).
            </div>

            <p class="brand-caveat">
              <em>An honest note:</em> There is far less laboratory research on intention setting than on mechanical if-then plans. Its power is best understood as giving your daily systems meaning, emotional grounding, and resilience—not as a magical substitute for action.
            </p>

            <h3 class="text-xl font-serif font-bold text-primary-contrast mt-8 mb-4">
              Five Powerful Intention Setting Examples
            </h3>
            <ul class="space-y-2.5 list-none pl-0 text-sm sm:text-base text-primary-contrast">
              <li class="flex items-start gap-2.5">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>For Work:</strong> "I bring calm, sovereign focus to one task at a time."</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>For Health:</strong> "I treat my body as a sacred home I care for, not something I fight."</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>For Relationships:</strong> "I listen to understand and connect, not to defend or reply."</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>For a Hard Season:</strong> "I keep going gently, honoring my pace even on slow days."</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>For Overthinking:</strong> "I anchor into this physical breath whenever my mind races into the future."</span>
              </li>
            </ul>

            <!-- 5-Minute Meditation Box -->
            <div class="brand-phase-box my-8">
              <span class="brand-reset-pill">Micro-Practice</span>
              <h4 class="text-xl font-serif font-bold text-[#F8D78B] mb-3">
                A 5-Minute Intention Setting Meditation
              </h4>
              <ol class="space-y-2.5 text-sm sm:text-base text-primary-contrast list-decimal pl-5">
                <li><strong>Sit comfortably.</strong> Close your eyes and take five slow, diaphragmatic breaths, allowing each exhale to be longer than the inhale.</li>
                <li><strong>Ask yourself quietly:</strong> <em>"What matters most to my peace in this season of life?"</em> Wait in silence for the true answer rather than forcing one.</li>
                <li><strong>Distill the answer:</strong> Turn it into a brief, present-tense affirmation beginning with <em>"I am"</em> or <em>"I"</em>.</li>
                <li><strong>Repeat silently three times:</strong> Notice how your chest, throat, and shoulders feel as you speak it internally.</li>
                <li><strong>Visualize integration:</strong> Picture one specific moment today where you will embody this intention in real life.</li>
              </ol>
            </div>
          </div>

          <!-- What to do instead: The Direction–System–Intention Method -->
          <div class="section-block" id="direction-system-intention">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              What to Do Instead: <em>The Direction–System–Intention Method</em>
            </h2>
            <p>
              You do not have to choose between goals, systems, and intentions. Each serves a distinct biological and psychological function. When united, they cover each other's vulnerabilities:
            </p>

            <div class="brand-table-wrap my-6">
              <table class="brand-plan-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>The Question It Solves</th>
                    <th>Its Exact Function</th>
                    <th>Practical Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Direction (Goal)</strong></td>
                    <td>Where am I heading?</td>
                    <td>Gives broad focus; kept flexible and reviewed periodically</td>
                    <td>Build a sustainable coaching practice in 2027</td>
                  </tr>
                  <tr>
                    <td><strong class="text-[#F8D78B]">System (Process)</strong></td>
                    <td>What will I do, and when?</td>
                    <td>Creates repeatable progress on both good and difficult days</td>
                    <td>If it is Saturday 9:00 am, I record one educational lesson</td>
                  </tr>
                  <tr>
                    <td><strong class="text-[#F8D78B]">Intention (Anchor)</strong></td>
                    <td>Who do I want to be while doing it?</td>
                    <td>Gives meaning; preserves emotional safety and steadiness</td>
                    <td>I share what I know with generosity, calm, and zero fear</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 class="text-xl font-serif font-bold text-primary-contrast mt-6 mb-3">
              How to Set It Up in 30 Minutes
            </h3>
            <ol class="space-y-3 text-sm sm:text-base text-primary-contrast list-decimal pl-5">
              <li><strong>Choose one direction:</strong> Write it as an approach or learning goal, never as something to suppress. Keep it focused on a single domain.</li>
              <li><strong>Run a reality check (WOOP):</strong> Apply Gabriele Oettingen’s proven method: name your <em>Wish</em>, the best <em>Outcome</em>, the primary inner <em>Obstacle</em>, and your concrete <em>Plan</em> to navigate that hurdle (<a href="https://www.npr.org/transcripts/477379965" target="_blank" rel="noopener noreferrer" class="link-inline">NPR Hidden Brain</a>).</li>
              <li><strong>Design one friction-free system:</strong> Transform your plan into an if-then rule tied to an established daily environmental cue.</li>
              <li><strong>Set your inner intention:</strong> One grounded present-tense statement defining your character.</li>
              <li><strong>Keep it private initially:</strong> Share quiet progress, not loud plans. Let your actions speak before your announcements do.</li>
              <li><strong>Review every two weeks:</strong> Ask: <em>Did I execute the system? Is the direction still aligned?</em> Adjust the system before abandoning the direction.</li>
            </ol>
          </div>

          <!-- How to achieve goals with ADHD -->
          <div class="section-block" id="goals-with-adhd">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              How to Achieve Goals <em>With ADHD</em>
            </h2>
            <p>
              Many neurodivergent individuals and people with ADHD find traditional goal setting acutely agonizing. There is a precise neurological explanation.
            </p>
            <p>
              Psychologist Russell Barkley describes <strong>"time blindness"</strong>: difficulty perceiving temporal distance, where the further away a milestone sits, the less real it feels to the brain (<a href="https://www.understood.org/en/articles/adhd-time-blindness" target="_blank" rel="noopener noreferrer" class="link-inline">Understood.org</a>). An abstract target set in December feels practically invisible by March.
            </p>
            <p>
              Expert clinical recommendations emphasize bringing the future directly into the visual present (<a href="https://www.additudemag.com/wasting-time-adhd-and-time-perception/" target="_blank" rel="noopener noreferrer" class="link-inline">ADDitude Magazine</a>):
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div class="brand-phase-box p-5">
                <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">1. Shrink the Horizon</span>
                <p class="text-xs sm:text-sm text-primary-contrast m-0">Trade 12-month resolutions for 1-week or 2-week agile sprints that hold immediate dopamine relevance.</p>
              </div>
              <div class="brand-phase-box p-5">
                <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">2. Make Systems Visible</span>
                <p class="text-xs sm:text-sm text-primary-contrast m-0">Physical hourglass timers, colorful sticky notes, and analog whiteboards outperform digital apps hidden behind phone screens.</p>
              </div>
              <div class="brand-phase-box p-5">
                <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">3. Body Doubling</span>
                <p class="text-xs sm:text-sm text-primary-contrast m-0">Work alongside another person in shared physical presence or silent virtual co-working to anchor focus.</p>
              </div>
              <div class="brand-phase-box p-5">
                <span class="text-xs font-bold text-[#F8D78B] uppercase tracking-wider block mb-1">4. Plan for Restarts, Not Streaks</span>
                <p class="text-xs sm:text-sm text-primary-contrast m-0">Missing a day is an expected part of living. Systems are designed to be resumed effortlessly without guilt.</p>
              </div>
            </div>

            <p class="text-xs text-muted-contrast">
              <em>Note:</em> Professional ADHD coaching supports executive function, planning, and goal framing (<a href="https://chadd.org/wp-content/uploads/2018/05/coaching-adults-PDF-Update-1.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">CHADD</a>). If ADHD significantly impairs your work or relationships, speak with a licensed clinician for diagnosis and support.
            </p>
          </div>

          <!-- Goal setting examples: before and after -->
          <div class="section-block" id="before-after">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              Goal Setting Examples: <em>Before and After</em>
            </h2>
            <div class="brand-table-wrap">
              <table class="brand-plan-table">
                <thead>
                  <tr>
                    <th>Traditional Goal</th>
                    <th>The Better Version (Direction + System + Intention)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Lose weight this year</strong></td>
                    <td>Feel strong and vibrant by June. <em>System:</em> If it is 7:00 pm, I walk 20 minutes. <em>Intention:</em> I care for my physical body with love.</td>
                  </tr>
                  <tr>
                    <td><strong>Stop procrastinating</strong></td>
                    <td>Complete my certification by March. <em>System:</em> If I open my laptop, I spend 25 minutes on the course first. <em>Intention:</em> I begin before I feel ready.</td>
                  </tr>
                  <tr>
                    <td><strong>Be more confident</strong></td>
                    <td>Speak up authentically at work. <em>System:</em> If a meeting starts, I contribute one insight in the first 15 minutes. <em>Intention:</em> My presence adds value.</td>
                  </tr>
                  <tr>
                    <td><strong>Reduce stress</strong></td>
                    <td>Feel calm and unhurried by spring. <em>System:</em> If I sit in my car after work, I take 5 slow breaths before driving. <em>Intention:</em> I respond, I do not react.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- How to achieve goals in 2026 and 2027 -->
          <div class="section-block">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
              How to Achieve Goals in <em>2026 and 2027</em>
            </h2>
            <p>
              If you are reading this as the year draws to a close, use these final weeks strategically:
            </p>
            <ul class="space-y-2 list-none pl-0 my-3 text-primary-contrast text-sm sm:text-base">
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>Review your past year kindly:</strong> Which systems generated quiet joy or consistency, even partially? Protect and keep those.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>Choose one direction for 2027:</strong> Not ten disjointed ambitions. A single primary focus produces disproportionate clarity.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>Start the system before 1 January:</strong> A modest start today builds neurological familiarity before the holiday pressure arrives.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>Anchor your annual intention:</strong> Write your intention statement and position it where your eyes meet it every sunrise.</span>
              </li>
            </ul>
            <p class="text-sm text-muted-contrast mt-2">
              If you are also navigating a larger personal transition, explore our step-by-step roadmap: <NuxtLink to="/blog/how-to-reinvent-yourself-in-2027" class="link-inline font-semibold">How to Reinvent Yourself in 2027: A Complete Personal Growth Guide</NuxtLink>.
            </p>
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
                  @click="toggleFaq(fIdx)"
                  class="brand-faq-btn"
                  :aria-expanded="openFaqs[fIdx]"
                >
                  <span class="font-semibold text-base sm:text-lg text-primary-contrast pr-4 text-left">
                    {{ faq.q }}
                  </span>
                  <span class="faq-icon" :class="{ 'open': openFaqs[fIdx] }">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div v-show="openFaqs[fIdx]" class="brand-faq-content">
                  <p class="text-muted-contrast text-sm sm:text-base leading-relaxed m-0">
                    {{ faq.a }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Conclusion -->
          <div class="section-block">
            <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
              Conclusion: Turning Struggle into Practice
            </h2>
            <p>
              Traditional goal setting doesn't fail because you are weak or undisciplined. It fails because a single blunt tool is being asked to do three jobs: give high-level direction, generate daily operational momentum, and keep you steady through inevitable bad weeks.
            </p>
            <p>
              Give each job its own dedicated instrument:
            </p>
            <ul class="space-y-1.5 list-none pl-0 text-primary-contrast text-sm sm:text-base mb-4">
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>A Direction</strong> to orient where you aim.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>A System</strong> to follow on ordinary, unmotivated days.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#D9AA55] font-bold">&bull;</span>
                <span><strong>An Intention</strong> that keeps you anchored in who you are becoming.</span>
              </li>
            </ul>
            <p>
              Start small, keep your commitments private for a few weeks, and review your progress every fortnight. Progress will stop feeling like a brutal fight—and begin feeling like a conscious, rewarding practice.
            </p>
          </div>

          <!-- Workshop CTA Banner -->
          <div class="brand-reset-box">
            <span class="brand-reset-pill">Practical Next Step</span>
            <h3 class="text-2xl sm:text-3xl font-serif font-bold text-[#F8F5EF] mb-3">
              Step Out of the Mental Noise in the <em>Clarity Reset Workshop</em>
            </h3>
            <p class="text-[#EAE2D4]/90 text-base max-w-xl mb-6 leading-relaxed">
              If your mind feels too crowded to even choose a direction, start with clarity. Join our free, guided session with Ranu Patel to calm late-night mental loops and decide what truly matters for your year ahead.
            </p>
            <div class="flex items-center gap-4 flex-wrap">
              <NuxtLink to="/programmes" class="btn-gold">
                Reserve Your Free Seat &rarr;
              </NuxtLink>
              <NuxtLink to="/life-coaching" class="btn-outline-gold">
                Explore 1-on-1 Clarity Coaching &rarr;
              </NuxtLink>
            </div>
          </div>

          <div class="text-xs text-muted-contrast text-center mt-6">
            The Narayan Presence offers transformational life coaching and reflective practice. It is not a substitute for clinical psychotherapy, medical diagnosis, or medical ADHD treatment.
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
                <a href="#myth-8-percent" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> The 8% Success Myth
                </a>
                <a href="#why-goals-fail" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> 6 Reasons Goals Fail
                </a>
                <a href="#smart-goals" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> Do SMART Goals Work?
                </a>
                <a href="#systems-vs-goals" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> Systems vs. Goals
                </a>
                <a href="#intention-setting" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> Intention &amp; Sankalpa
                </a>
                <a href="#direction-system-intention" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> The 3-Part Method
                </a>
                <a href="#goals-with-adhd" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> ADHD &amp; Time Blindness
                </a>
                <a href="#before-after" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> Before &amp; After Examples
                </a>
                <a href="#faqs" class="sidebar-nav-link">
                  <span class="nav-dot">•</span> Frequently Asked Questions
                </a>
              </nav>
            </div>

            <!-- Key Research Takeaways -->
            <div class="sidebar-card">
              <div class="sidebar-card-header">
                <span class="sidebar-icon">💡</span>
                <h3 class="sidebar-title">Core Research Takeaways</h3>
              </div>
              <ul class="sidebar-takeaways">
                <li>
                  <strong>Harvard Warning:</strong> Ordóñez et al. proved narrow goals harm learning and trigger riskier shortcuts.
                </li>
                <li>
                  <strong>The 55% Reality:</strong> Oscarsson's 1,066-person study shows approach goals succeed twice as often as avoidance goals.
                </li>
                <li>
                  <strong>The Tuesday Test:</strong> Goals choose direction; daily systems dictate what you actually do on ordinary Tuesdays.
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
              <span class="sidebar-pill">Upcoming Live Session</span>
              <h4 class="sidebar-cta-title">The Clarity Reset</h4>
              <p class="sidebar-cta-text">
                Build your Direction, System, and Intention in a live 90-minute workshop for 2027.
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
                <NuxtLink to="/blog/how-to-reinvent-yourself-in-2027" class="sidebar-related-item">
                  <span class="related-tag">Personal Growth</span>
                  <span class="related-title">How to Reinvent Yourself in 2027: A Complete Guide</span>
                </NuxtLink>
                <NuxtLink to="/blog/10-skills-you-need-to-succeed-in-an-ai-driven-world" class="sidebar-related-item">
                  <span class="related-tag">Future Skills</span>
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
    q: 'Why does goal setting not work for me?',
    a: 'Usually because the goal is the wrong type for the task (such as setting an aggressive performance target on a complex skill you haven\'t learned yet), it is phrased as something to stop, it is set too far in the future to feel tangible, or there is no if-then daily system backing it up. Fix the daily system before assuming your character is flawed.'
  },
  {
    q: 'What are the best alternatives to SMART goals?',
    a: 'Proven alternatives include Learning Goals (which prioritize skill acquisition over premature metrics), Systems built with implementation intentions (If-Then plans), WOOP (mental contrasting with implementation intentions), and present-moment Intention Setting.'
  },
  {
    q: 'Is it better to focus on systems or goals?',
    a: 'Both are essential, but for distinct functions. Goals set the broad directional vector; systems generate the daily compounding execution. If you only have time to design one, focus entirely on the system.'
  },
  {
    q: 'What is the difference between a goal and an intention?',
    a: 'A goal is an external outcome you hope to achieve in the future. An intention describes who you choose to be right now in this moment while working toward that future. Intentions can be experienced immediately on any ordinary Tuesday.'
  },
  {
    q: 'Should I tell people about my goals?',
    a: 'For identity-based ambitions, research suggests keeping them private initially. Announcing big declarations triggers social praise that gives the brain a premature feeling of accomplishment, reducing the drive to do the actual work. Share quiet progress rather than loud plans.'
  },
  {
    q: 'How can I achieve goals with ADHD?',
    a: 'Use short 1–2 week sprints instead of distant 12-month resolutions, employ visual analog timers and whiteboards, utilize body doubling, introduce novelty, and design plans that celebrate restarts rather than punishing broken streaks.'
  }
]

useHead({
  title: 'Why Goal Setting Doesn\'t Work (And What to Do Instead) — Narayan Presence',
  meta: [
    { name: 'description', content: 'Goals aren\'t useless, they\'re misused. What research says about why goals fail, plus systems, intentions and a 3-part method that works.' },
    { name: 'keywords', content: 'why goal setting doesn\'t work, why goals fail, why do most goals fail, smart goals don\'t work, alternatives to goal setting, systems vs goals, intention setting, intention setting meaning, how to achieve goals with adhd, goal setting examples' },
    { property: 'og:title', content: 'Why Goal Setting Doesn\'t Work (And What to Do Instead)' },
    { property: 'og:description', content: 'Goals aren\'t useless, they\'re misused. What research says about why goals fail, plus systems, intentions and a 3-part method that works.' },
    { property: 'og:image', content: 'https://narayanpresence.com/images/blog/why-traditional-goal-setting-doesnt-work.jpg' },
    { property: 'og:type', content: 'article' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Why Goal Setting Doesn\'t Work (And What to Do Instead)' },
    { name: 'twitter:description', content: 'Goals aren\'t useless, they\'re misused. Discover the Direction–System–Intention method.' },
    { name: 'twitter:image', content: 'https://narayanpresence.com/images/blog/why-traditional-goal-setting-doesnt-work.jpg' }
  ],
  link: [
    { rel: 'canonical', href: 'https://narayanpresence.com/blog/why-traditional-goal-setting-doesnt-work' },
    { rel: 'stylesheet', href: '/style.css' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            '@id': 'https://narayanpresence.com/blog/why-traditional-goal-setting-doesnt-work#article',
            'headline': 'Why Traditional Goal Setting Doesn\'t Work (And What to Do Instead)',
            'description': 'Goals aren\'t useless, they\'re misused. What research says about why goals fail, plus systems, intentions and a 3-part method that works.',
            'image': 'https://narayanpresence.com/images/blog/why-traditional-goal-setting-doesnt-work.jpg',
            'datePublished': '2026-11-30T00:00:00+05:30',
            'dateModified': '2026-11-30T20:00:00+05:30',
            'mainEntityOfPage': 'https://narayanpresence.com/blog/why-traditional-goal-setting-doesnt-work',
            'author': {
              '@type': 'Person',
              'name': 'Ranu Patel',
              'jobTitle': 'Life Transformation Coach & Healer',
              'url': 'https://narayanpresence.com/founder'
            },
            'publisher': {
              '@type': 'Organization',
              'name': 'The Narayan Presence',
              'url': 'https://narayanpresence.com',
              'logo': {
                '@type': 'ImageObject',
                'url': 'https://narayanpresence.com/logo.png'
              }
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
                'name': 'Why Traditional Goal Setting Doesn\'t Work',
                'item': 'https://narayanpresence.com/blog/why-traditional-goal-setting-doesnt-work'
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
  font-size: clamp(28px, 4.2vw, 50px);
  line-height: 1.18;
  font-weight: 700;
  color: #F8F5EF;
}

.hero-article-title em {
  font-style: italic;
  color: #D9AA55;
}

/* Author Bar */
.author-bio-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(217, 170, 85, 0.25);
  max-width: 440px;
}

.author-avatar-wrap {
  position: relative;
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

/* Inline Links */
.link-inline {
  color: #F8D78B;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s ease;
}

:global(:root:not([data-theme="light"])) .link-inline,
:global([data-theme="dark"]) .link-inline {
  color: #F8D78B;
}

.link-inline:hover {
  color: #FFFFFF;
}

/* Harvard/Wharton Research Warning Card */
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

/* Resolution Notebook Card */
.resolution-notebook-card {
  border-radius: 18px;
  padding: 24px 26px;
  background: linear-gradient(160deg, #171C4E 0%, #0E1236 100%);
  border: 1.5px dashed rgba(217, 170, 85, 0.45);
  box-shadow: 0 10px 28px -6px rgba(0, 0, 0, 0.45);
}

.notebook-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px dashed rgba(217, 170, 85, 0.25);
}

.notebook-icon {
  font-size: 20px;
}

.notebook-title {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 17px;
  font-weight: 700;
  color: #F8D78B;
}

.notebook-date {
  font-size: 12px;
  color: #EAE2D4;
  opacity: 0.75;
  font-style: italic;
}

.notebook-list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px 18px;
}

.notebook-list li {
  font-size: 15.5px;
  color: #EDE8DF;
  display: flex;
  align-items: center;
  gap: 8px;
}

.notebook-bullet {
  color: #D9AA55;
  font-size: 16px;
}

.notebook-verdict {
  padding: 12px 16px;
  border-radius: 12px;
  background: rgba(217, 170, 85, 0.1);
  border: 1px solid rgba(217, 170, 85, 0.25);
  font-size: 14px;
  color: #F8F5EF;
  line-height: 1.55;
}

.verdict-tag {
  color: #F8D78B;
  font-weight: 700;
  margin-right: 6px;
}

.intro-lead-text {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 24px;
  line-height: 1.55;
  color: #FFFFFF !important;
  font-weight: 600;
  margin-bottom: 18px;
}

/* Practical Myth Insight Box */
.myth-insight-box {
  padding: 20px 24px;
  border-radius: 16px;
  background: linear-gradient(150deg, #181D52 0%, #10143C 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(248, 215, 139, 0.15);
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

/* Pullquote Legacy / Standard */
.brand-pullquote {
  position: relative;
  margin: 28px 0;
  padding: 24px 30px;
  border-left: 4px solid #D9AA55;
  background: linear-gradient(150deg, #1A1F56 0%, #11153D 100%);
  border-radius: 0 20px 20px 0;
  box-shadow: 0 12px 32px -8px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(217, 170, 85, 0.35);
}

:global(:root:not([data-theme="light"])) .brand-pullquote,
:global([data-theme="dark"]) .brand-pullquote {
  background: linear-gradient(150deg, #1A1F56 0%, #11153D 100%);
  border-left-color: #D9AA55;
}

.brand-pullquote p {
  font-family: 'Fraunces', Georgia, serif;
  font-style: italic;
  font-size: 20px;
  line-height: 1.6;
  color: #F8F5EF;
  margin: 0;
}

.brand-pullquote-mark {
  position: absolute;
  top: -10px;
  left: 12px;
  font-size: 60px;
  line-height: 1;
  color: #D9AA55;
  opacity: 0.3;
  font-family: 'Fraunces', Georgia, serif;
  pointer-events: none;
}

.brand-caveat {
  font-size: 14px !important;
  color: var(--muted);
  padding: 10px 14px;
  border-radius: 10px;
  background: rgba(234, 226, 212, 0.4);
  border-left: 3px solid #D9AA55;
  margin: 14px 0 !important;
}

:global(:root:not([data-theme="light"])) .brand-caveat,
:global([data-theme="dark"]) .brand-caveat {
  background: rgba(15, 18, 51, 0.6);
}

/* Executive Box */
.brand-executive-box {
  margin: 36px 0;
  padding: 32px 30px;
  border-radius: 24px;
  background: linear-gradient(145deg, rgba(23, 27, 72, 0.04) 0%, rgba(217, 170, 85, 0.07) 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.35);
  box-shadow: 0 12px 32px -8px rgba(23, 27, 72, 0.08);
  position: relative;
}

:global(:root:not([data-theme="light"])) .brand-executive-box,
:global([data-theme="dark"]) .brand-executive-box {
  background: linear-gradient(145deg, #171B48 0%, #0F1233 100%);
  border-color: rgba(217, 170, 85, 0.45);
  box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.5);
}

:global(:root:not([data-theme="light"])) .brand-executive-box p,
:global([data-theme="dark"]) .brand-executive-box p {
  color: #EAE2D4;
}

:global(:root:not([data-theme="light"])) .brand-executive-box strong,
:global([data-theme="dark"]) .brand-executive-box strong {
  color: #F8F5EF;
}

.brand-executive-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #171B48;
  background: #D9AA55;
  padding: 4px 12px;
  border-radius: 9999px;
  margin-bottom: 14px;
}

:global(:root:not([data-theme="light"])) .brand-executive-pill,
:global([data-theme="dark"]) .brand-executive-pill {
  color: #0F1233;
  background: #F8D78B;
}

/* Group Cards */
.brand-group-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 24px 22px;
  border-radius: 20px;
  background: #FFFFFF;
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 8px 24px -4px rgba(23, 27, 72, 0.08);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

:global(:root:not([data-theme="light"])) .brand-group-card,
:global([data-theme="dark"]) .brand-group-card {
  background: linear-gradient(160deg, #1A1F52 0%, #10143B 100%);
  border-color: rgba(217, 170, 85, 0.4);
  box-shadow: 0 10px 28px -6px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.brand-group-card:hover {
  transform: translateY(-4px);
  border-color: #D9AA55;
  box-shadow: 0 16px 36px -8px rgba(23, 27, 72, 0.2), 0 0 20px rgba(217, 170, 85, 0.2);
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.group-badge {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding: 3px 10px;
  border-radius: 9999px;
  background: #171B48;
  color: #F8D78B;
  border: 1px solid rgba(217, 170, 85, 0.4);
}

:global(:root:not([data-theme="light"])) .group-badge,
:global([data-theme="dark"]) .group-badge {
  background: rgba(217, 170, 85, 0.18);
  color: #F8D78B;
  border-color: rgba(217, 170, 85, 0.5);
}

.group-icon {
  font-size: 20px;
  line-height: 1;
}

.group-title {
  font-family: 'Fraunces', Georgia, serif;
  font-weight: 700;
  font-size: 20px;
  line-height: 1.25;
  color: #7A5718;
  margin-bottom: 8px;
}

:global(:root:not([data-theme="light"])) .group-title,
:global([data-theme="dark"]) .group-title {
  color: #F8D78B;
}

.group-sub {
  font-size: 14px;
  font-weight: 700;
  color: #171B48;
  line-height: 1.45;
  margin-bottom: 14px;
}

:global(:root:not([data-theme="light"])) .group-sub,
:global([data-theme="dark"]) .group-sub {
  color: #F8F5EF;
}

.group-divider {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, rgba(217, 170, 85, 0.5) 0%, rgba(217, 170, 85, 0.05) 100%);
  margin-bottom: 14px;
}

.group-desc {
  font-size: 13.5px;
  color: #4A4B68;
  line-height: 1.6;
  margin: 0 !important;
  font-style: italic;
}

:global(:root:not([data-theme="light"])) .group-desc,
:global([data-theme="dark"]) .group-desc {
  color: #EAE2D4;
}

.gold-quote {
  color: #D9AA55;
  font-weight: 700;
  font-size: 16px;
}

:global(:root:not([data-theme="light"])) .gold-quote,
:global([data-theme="dark"]) .gold-quote {
  color: #F8D78B;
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

:global(:root:not([data-theme="light"])) .brand-phase-box,
:global([data-theme="dark"]) .brand-phase-box {
  background: linear-gradient(160deg, #1A1F52 0%, #10143B 100%);
  border-color: rgba(217, 170, 85, 0.4);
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
  color: #B8860B;
  display: inline-block;
  margin-bottom: 4px;
}

:global(:root:not([data-theme="light"])) .phase-tag,
:global([data-theme="dark"]) .phase-tag {
  color: #F8D78B;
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

.brand-practice-pill {
  margin-top: 18px;
  padding: 16px 20px;
  border-radius: 14px;
  background: rgba(217, 170, 85, 0.12);
  border: 1px solid rgba(217, 170, 85, 0.35);
  font-size: 15px;
  line-height: 1.65;
  color: var(--fg);
}

:global(:root:not([data-theme="light"])) .brand-practice-pill,
:global([data-theme="dark"]) .brand-practice-pill {
  background: rgba(23, 27, 72, 0.6);
}

.practice-label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7A5718;
  margin-bottom: 4px;
}

:global(:root:not([data-theme="light"])) .practice-label,
:global([data-theme="dark"]) .practice-label {
  color: #F8D78B;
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
  background: rgba(234, 226, 212, 0.25);
}

:global(:root:not([data-theme="light"])) .brand-plan-table tr:nth-child(even),
:global([data-theme="dark"]) .brand-plan-table tr:nth-child(even) {
  background: rgba(23, 27, 72, 0.3);
}

/* FAQ Accordion */
.brand-faq-item {
  border-radius: 16px;
  border: 1.5px solid rgba(217, 170, 85, 0.28);
  overflow: hidden;
  background: rgba(23, 27, 72, 0.03);
  transition: border-color 0.2s ease;
}

:global(:root:not([data-theme="light"])) .brand-faq-item,
:global([data-theme="dark"]) .brand-faq-item {
  background: linear-gradient(160deg, #171C4F 0%, #0F133B 100%);
  border-color: rgba(217, 170, 85, 0.35);
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.4);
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
  color: #D9AA55;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}

:global(:root:not([data-theme="light"])) .faq-icon,
:global([data-theme="dark"]) .faq-icon {
  color: #F8D78B;
}

.faq-icon.open {
  transform: rotate(180deg);
  background: #171B48;
}

.brand-faq-content {
  padding: 0 22px 22px 22px;
  border-top: 1px solid rgba(217, 170, 85, 0.15);
  padding-top: 16px;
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
  .brand-pullquote {
    padding: 18px 20px;
  }
  .brand-pullquote p {
    font-size: 17px;
  }
  .brand-phase-box {
    padding: 20px 18px;
  }
  .brand-reset-box {
    padding: 28px 20px;
  }
}
</style>
