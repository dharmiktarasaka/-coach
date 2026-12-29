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
          <NuxtLink to="/">Home</NuxtLink> / <NuxtLink to="/blog">Blog</NuxtLink> / How to Build Self-Confidence
        </p>

        <div class="flex items-center gap-2.5 flex-wrap">
          <span class="brand-category-pill">
            Mindfulness &amp; Clarity &bull; Self-Mastery
          </span>
          <span class="text-xs text-[#EAE2D4]/75 flex items-center gap-1 font-medium">
            <svg class="w-3.5 h-3.5 text-[#D9AA55]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            9 min read
          </span>
          <span class="text-xs text-[#EAE2D4]/40">&bull;</span>
          <span class="text-xs text-[#D9AA55] font-semibold tracking-wide">Updated 3 December 2026</span>
        </div>

        <h1 class="hero-article-title">
          How to Build Self-Confidence <em>When You Feel Stuck in Life</em>
        </h1>

        <p class="lead hero-in">
          Confidence isn't a feeling you summon before acting. It's a belief built from evidence—and you can start collecting that evidence even while you feel stuck.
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
        { label: 'How to Build Self-Confidence When You Feel Stuck' }
      ]"
      :prev="{ label: 'All Articles', to: '/blog' }"
      :next="{ label: 'The Future of Life Coaching', to: '/blog/the-future-of-life-coaching-7-trends-changing-personal-development' }"
    />

    <!-- Main Article Body -->
    <section class="sec article-content-sec">
      <div class="wrap">
        <!-- Featured Image (Full Container Width) -->
        <div class="article-cover-wrapper mb-12">
          <div class="article-cover-box">
            <img
              src="/images/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life.jpg"
              alt="How to Build Self-Confidence When You Feel Stuck in Life - The Narayan Presence with Ranu Patel"
              class="article-cover-img"
            />
          </div>
          <div class="article-cover-caption">
            <span class="caption-badge">Personal Growth &amp; Self-Efficacy</span>
            <span class="caption-divider">&bull;</span>
            <span class="caption-text">Research-Backed Confidence &amp; Evidence Loop Guide by Ranu Patel</span>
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
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Breaking the Stuckness Loop
                  </span>
                  <span class="warning-study-tag">Evidence-Based Approach</span>
                </div>
                <blockquote class="warning-quote-text">
                  <span class="quote-symbol" aria-hidden="true">“</span>Confidence isn't a feeling you summon before acting. It's a belief built from evidence, and you can start collecting that evidence even while you feel stuck.<span class="quote-symbol-close" aria-hidden="true">”</span>
                </blockquote>
                <div class="warning-citation">
                  &mdash; Ranu Patel &bull; <em>The Narayan Presence</em>
                </div>
              </div>

              <div class="intro-narrative mt-10">
                <p class="intro-lead-text">
                  Feeling stuck and feeling low on confidence usually arrive together. And they feed each other.
                </p>
                <p>
                  You feel stuck, so you avoid taking a step. Because you haven't taken a step, you have no new proof that you can. With no proof, your confidence drops a little more. And with lower confidence, the next step feels even harder.
                </p>
                <p>
                  Round and round it goes.
                </p>
                <p>
                  Most advice tries to break this loop at the wrong point. It tells you to feel confident first: repeat affirmations, stand in a power pose, "believe in yourself". The research on those tips is surprisingly weak, and one popular technique can even make people with low self-esteem feel worse.
                </p>
                <p>
                  This guide takes a different route. You'll learn why you feel stuck, the signs and causes of low self-confidence, the six-step <strong>Evidence Loop</strong> for rebuilding it, and how to use it at work and in everyday life.
                </p>
              </div>
            </div>

            <!-- The Short Answer Box -->
            <div class="brand-executive-box">
              <div class="brand-executive-pill">The Short Answer</div>
              <h2 class="text-xl sm:text-2xl font-bold font-serif mb-4 brand-gold-heading">
                How Do You Build Self-Confidence <em>When You Feel Stuck?</em>
              </h2>
              <p class="text-sm sm:text-base text-primary-contrast mb-3">
                Build confidence by collecting small, real proofs that you can handle things. Take steps small enough to complete, treat yourself kindly when you stumble, learn from people like you who have done it, and calm your body so nerves don't look like danger. <strong>Confidence follows action more reliably than it leads it.</strong>
              </p>
              <p class="text-sm sm:text-base text-primary-contrast mb-0">
                This is based on psychologist Albert Bandura's research on <strong>self-efficacy</strong>, your belief in your ability to handle a specific situation. Bandura found that this belief is built from four sources: mastery experiences, watching others succeed, encouragement from others, and how you interpret your emotional and physical state (<a href="https://www.simplypsychology.org/self-efficacy.html" target="_blank" rel="noopener noreferrer" class="link-inline">Simply Psychology</a>).
              </p>
            </div>

            <!-- What does feeling stuck in life mean? -->
            <div class="section-block" id="what-stuck-means">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                What Does Feeling Stuck in Life <em>Mean?</em>
              </h2>
              <p>
                Feeling stuck in life means sensing that you're not moving forward, in your work, relationships or personal growth, and not knowing how to change it. Days feel repetitive. Effort feels pointless. You know something needs to shift, but you can't see what or how.
              </p>
              <p>
                Sociologist Corey Keyes coined a word for one common form of this: <strong>languishing</strong>. He describes it not as depression or sadness, but as "the absence of feeling good about your life": a lack of meaning, purpose or belonging that leads to emptiness and stagnation (<a href="https://www.wvtf.org/2021-05-04/living-but-not-flourishing-the-pandemic-fueled-feeling-known-as-languishing" target="_blank" rel="noopener noreferrer" class="link-inline">WVTF/NPR</a>). Psychologist Adam Grant has written that languishing dulls your motivation and disrupts your ability to focus (<a href="https://intheblack.cpaaustralia.com.au/work-life/how-to-stop-languishing-at-work" target="_blank" rel="noopener noreferrer" class="link-inline">CPA Australia</a>).
              </p>

              <h3 class="text-xl font-serif font-bold text-primary-contrast mt-8 mb-3">
                Five Kinds of Stuck
              </h3>
              <p>
                Not all stuckness is the same, and the fix depends on the type. See which one sounds most like you:
              </p>

              <div class="brand-table-wrap my-6">
                <table class="brand-plan-table">
                  <thead>
                    <tr>
                      <th>Type of stuck</th>
                      <th>What it feels like</th>
                      <th>What usually helps first</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Overload stuck</strong></td>
                      <td>Too much to do; your mind is full and nothing moves</td>
                      <td>Clearing mental clutter; one priority at a time</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Uncertainty stuck</strong></td>
                      <td>You don't know what you want or which option to choose</td>
                      <td>Small experiments instead of big decisions</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Fear stuck</strong></td>
                      <td>You know what to do but are afraid to fail or be judged</td>
                      <td>Tiny exposures that build evidence and confidence</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Languishing stuck</strong></td>
                      <td>Life feels flat, 'blah' and without meaning</td>
                      <td>Reconnecting with absorbing activity and people</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Low-mood stuck</strong></td>
                      <td>Persistent sadness, hopelessness, sleep or appetite changes</td>
                      <td>Talking to a doctor or mental health professional</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="text-sm text-muted-contrast">
                This guide focuses on the first four. If the last row sounds like you, please read the section on <a href="#when-to-get-support" class="link-inline">when to get support</a>.
              </p>
            </div>

            <!-- Low self-confidence: signs and reasons -->
            <div class="section-block" id="signs-and-reasons">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
                Low Self-Confidence: <em>Signs and Reasons</em>
              </h2>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div class="brand-phase-box">
                  <span class="phase-tag mb-2">Common Signs of Low Self-Confidence</span>
                  <ul class="space-y-2.5 list-none pl-0 text-sm sm:text-base text-primary-contrast mt-2 mb-0">
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>You avoid opportunities because you assume you'll fail</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>You over-prepare or need constant reassurance before acting</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>You downplay compliments and replay mistakes for days</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>You stay quiet in meetings even when you have something useful to say</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>You compare yourself to others and always come up short</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span>You procrastinate on things that matter, then feel worse about procrastinating</span>
                    </li>
                  </ul>
                </div>

                <div class="brand-phase-box">
                  <span class="phase-tag mb-2">Common Reasons for Low Self-Confidence</span>
                  <ul class="space-y-2.5 list-none pl-0 text-sm sm:text-base text-primary-contrast mt-2 mb-0">
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span><strong>A lack of recent wins:</strong> When you haven't stretched yourself in a while, you have no fresh evidence of capability.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span><strong>A harsh inner critic:</strong> Often learned early from criticism at home, school or work.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span><strong>Past setbacks</strong> that you've interpreted as proof you aren't good enough.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span><strong>Constant comparison,</strong> especially on social media, where you see others' highlights against your everyday life.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span><strong>Big life transitions:</strong> a new role, a career break, a move, a relationship ending.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#D9AA55] font-bold">&bull;</span>
                      <span><strong>Exhaustion and overload:</strong> A tired, overloaded mind reads challenges as threats.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Self-confidence vs self-esteem -->
              <div class="myth-insight-box">
                <h3 class="text-xl font-serif font-bold text-[#F8D78B] mb-3">
                  Self-Confidence vs Self-Esteem: What's the Difference?
                </h3>
                <p class="text-sm sm:text-base text-[#EDE8DF] mb-3">
                  The two are related but not the same:
                </p>
                <ul class="space-y-2 list-none pl-0 text-sm sm:text-base text-[#EDE8DF] mb-3">
                  <li class="flex items-start gap-2">
                    <span class="text-[#D9AA55] font-bold">&bull;</span>
                    <span><strong>Self-confidence</strong> is your belief that you can handle specific tasks or situations: <em>"I can give this presentation."</em> It can be high in one area and low in another.</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <span class="text-[#D9AA55] font-bold">&bull;</span>
                    <span><strong>Self-esteem</strong> is your overall sense of your worth as a person: <em>"I'm okay as I am."</em></span>
                  </li>
                </ul>
                <p class="text-sm sm:text-base text-[#EDE8DF] m-0">
                  This matters because the fixes differ. Confidence grows mainly through action and evidence. Self-esteem grows mainly through how you treat yourself, especially when things go wrong. <strong>The Evidence Loop below works on both.</strong>
                </p>
              </div>
            </div>

            <!-- Three popular confidence tips that don't work -->
            <div class="section-block" id="myths-that-fail">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
                Three Popular Confidence Tips <em>That Don't Work as Promised</em>
              </h2>

              <div class="space-y-6">
                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">01</span>
                    <div class="flex-1">
                      <span class="phase-tag">Common Trap</span>
                      <h3 class="phase-title">Positive Affirmations</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Repeating "I am confident" or "I am a lovable person" sounds harmless. But in experiments by psychologist Joanne Wood and colleagues, people with low self-esteem who repeated "I'm a lovable person" felt worse than those who didn't. The researchers concluded that such statements may backfire for the very people who need them most (<a href="https://pubmed.ncbi.nlm.nih.gov/19493324/" target="_blank" rel="noopener noreferrer" class="link-inline">Wood et al., Psychological Science, 2009</a>).
                    </p>
                    <p class="text-sm text-muted-contrast">
                      The likely reason: when a statement is far from what you believe, your mind argues back.
                    </p>
                    <div class="brand-example-callout">
                      <strong>Try instead:</strong> Statements you can actually believe, such as <em>"I'm learning to handle this"</em> or <em>"I've done hard things before."</em>
                    </div>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">02</span>
                    <div class="flex-1">
                      <span class="phase-tag">Common Trap</span>
                      <h3 class="phase-title">Power Posing</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Standing like a superhero for two minutes became famous as a confidence hack. A larger replication study found that power posing made people say they felt more powerful, but had no effect on their hormones or actual behaviour (<a href="https://www.econ.uzh.ch/dam/jcr:ffffffff-9293-f098-ffff-ffffb6dff410/PressEN.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">University of Zurich</a>). One of the original researchers has since said she no longer believes the effect is real (<a href="https://faculty.haas.berkeley.edu/dana_carney/pdf_my%20position%20on%20power%20poses.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">Dana Carney</a>).
                    </p>
                    <div class="brand-example-callout">
                      <strong>Try instead:</strong> Good posture is fine for comfort, but don't rely on it. Rely on preparation and small proofs.
                    </div>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">03</span>
                    <div class="flex-1">
                      <span class="phase-tag">Common Trap</span>
                      <h3 class="phase-title">Waiting Until You Feel Confident</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      Many people wait to feel ready before acting. But confidence is largely built by acting. If you wait for the feeling, you may wait a long time.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- The Evidence Loop: 6 steps -->
            <div class="section-block" id="evidence-loop">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                The Evidence Loop: <em>6 Steps to Rebuild Self-Confidence</em>
              </h2>
              <p class="mb-6">
                This method follows Bandura's four sources of self-efficacy, plus two steps that help when you feel stuck.
              </p>

              <div class="space-y-6">

                <!-- Step 1 -->
                <div class="brand-phase-box" id="step-1">
                  <div class="phase-header">
                    <span class="phase-num">01</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 1 &bull; Clarity</span>
                      <h3 class="phase-title">Name Your Kind of Stuck</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      Use the table above. Write one sentence: <em>"I'm stuck because…"</em> Naming it precisely turns a vague, heavy feeling into a specific problem you can work with.
                    </p>
                  </div>
                </div>

                <!-- Step 2 -->
                <div class="brand-phase-box" id="step-2">
                  <div class="phase-header">
                    <span class="phase-num">02</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 2 &bull; Self-Compassion</span>
                      <h3 class="phase-title">Quiet the Inner Critic With Self-Compassion</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Many people believe being hard on themselves keeps them motivated. Research suggests the opposite. In experiments at UC Berkeley, people encouraged to treat a mistake or weakness with self-compassion were more motivated to improve, and studied longer after failing a test, than those who simply boosted their self-esteem (<a href="https://pubmed.ncbi.nlm.nih.gov/22645164/" target="_blank" rel="noopener noreferrer" class="link-inline">Breines &amp; Chen, 2012</a>; <a href="https://www.psychologytoday.com/us/blog/the-science-of-willpower/201206/does-self-compassion-or-criticism-motivate-self-improvement" target="_blank" rel="noopener noreferrer" class="link-inline">Psychology Today</a>).
                    </p>
                    <p>
                      Self-compassion isn't letting yourself off the hook. It's speaking to yourself as you would to a good friend who's struggling: honestly, but kindly.
                    </p>
                    <div class="brand-example-callout">
                      <strong>Practice:</strong> When you notice self-criticism, ask: <em>"What would I say to a friend in this situation?"</em> Then say that to yourself.
                    </div>
                  </div>
                </div>

                <!-- Step 3 -->
                <div class="brand-phase-box" id="step-3">
                  <div class="phase-header">
                    <span class="phase-num">03</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 3 &bull; Mastery Experiences</span>
                      <h3 class="phase-title">Shrink the Next Step Until It's Almost Too Easy</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Bandura found that mastery experiences (actually succeeding at something) are the strongest source of self-efficacy (<a href="https://www.simplypsychology.org/self-efficacy.html" target="_blank" rel="noopener noreferrer" class="link-inline">Simply Psychology</a>).
                    </p>
                    <p>
                      When you're stuck, the problem is usually that the next step looks too big. So make it smaller. Not "change careers", but <em>"spend 20 minutes reading about one role that interests me"</em>. Not "become confident at work", but <em>"ask one question in tomorrow's meeting"</em>.
                    </p>
                    <p class="m-0 text-sm text-muted-contrast">
                      The step should be small enough that you'll actually do it. A completed small step builds more confidence than a planned big one.
                    </p>
                  </div>
                </div>

                <!-- Step 4 -->
                <div class="brand-phase-box" id="step-4">
                  <div class="phase-header">
                    <span class="phase-num">04</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 4 &bull; Visible Proof</span>
                      <h3 class="phase-title">Keep a Confidence Log</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Your mind remembers failures easily and forgets successes quickly. Correct that bias on purpose.
                    </p>
                    <p>
                      Every evening, write down three things you handled that day, however small: a difficult call, a task you'd been avoiding, a boundary you held. Within a few weeks, you'll have a written record that contradicts the story <em>"I can't"</em>.
                    </p>
                    <p class="m-0 text-sm text-[#F8D78B]">
                      This turns invisible progress into visible evidence.
                    </p>
                  </div>
                </div>

                <!-- Step 5 -->
                <div class="brand-phase-box" id="step-5">
                  <div class="phase-header">
                    <span class="phase-num">05</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 5 &bull; Social Modelling</span>
                      <h3 class="phase-title">Borrow Belief From Others</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Bandura's second and third sources are watching people similar to you succeed and encouragement from others. Both work best when they feel real.
                    </p>
                    <ul class="space-y-2 list-none pl-0 text-sm sm:text-base text-primary-contrast m-0">
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Find someone a step or two ahead of you, not a celebrity. Ask how they got started.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Spend time with people who encourage action, not just comfort.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Consider a group, workshop or coach, so you're not working through it alone.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <!-- Step 6 -->
                <div class="brand-phase-box" id="step-6">
                  <div class="phase-header">
                    <span class="phase-num">06</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 6 &bull; Somatic Reframing</span>
                      <h3 class="phase-title">Read Your Body's Signals Differently</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Bandura's fourth source is your physical and emotional state. A racing heart before a hard conversation can feel like proof you can't handle it. But it's often just your body preparing to act.
                    </p>
                    <ul class="space-y-2 list-none pl-0 text-sm sm:text-base text-primary-contrast m-0">
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Before a challenging moment, take five slow breaths with a longer exhale than inhale.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Reframe the feeling: <em>"This is my body getting ready, not a sign I'll fail."</em></span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Protect the basics (sleep, movement and breaks), because a depleted body reads everything as a threat.</span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>

            <!-- How to increase self-confidence at work -->
            <div class="section-block" id="work-confidence">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                How to Increase Self-Confidence <em>at Work</em>
              </h2>
              <p>
                Work is where many people feel their confidence most. The Evidence Loop applies directly:
              </p>
              <ul class="space-y-3 list-none pl-0 my-4 text-primary-contrast text-sm sm:text-base">
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Prepare one point in advance</strong> for each meeting, so speaking up feels less risky.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Ask for specific feedback,</strong> such as <em>"What's one thing I did well and one thing to improve?"</em>, so you have real data instead of guesses.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Volunteer for one small stretch task each month,</strong> slightly beyond your comfort zone.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Keep a work wins file:</strong> emails of thanks, problems solved, results delivered. Read it before reviews or difficult conversations.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Separate your role from your worth.</strong> A rejected idea is feedback on an idea, not on you.</span>
                </li>
              </ul>
              <p class="text-sm text-muted-contrast">
                If your work feels deeply misaligned rather than just challenging, our guide on <NuxtLink to="/blog/how-to-reinvent-yourself-in-2027" class="link-inline font-semibold">how to reinvent yourself</NuxtLink> explains how to test new directions through small experiments.
              </p>
            </div>

            <!-- 7-Day Reset -->
            <div class="section-block" id="seven-day-reset">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                What to Do When You Feel Stuck in a Rut: <em>A 7-Day Reset</em>
              </h2>
              <p>
                If you need a place to start this week, try this:
              </p>

              <div class="brand-phase-box my-6">
                <ol class="space-y-3 text-sm sm:text-base text-primary-contrast list-decimal pl-5 m-0">
                  <li><strong>Day 1:</strong> Name your kind of stuck in one sentence.</li>
                  <li><strong>Day 2:</strong> Clear one small area of mental or physical clutter: an inbox, a drawer, a pending decision.</li>
                  <li><strong>Day 3:</strong> Do one thing you've been avoiding, made as small as possible.</li>
                  <li><strong>Day 4:</strong> Change one routine: a different walk, a new place to work, a new morning order.</li>
                  <li><strong>Day 5:</strong> Talk to one person who's a step ahead of you, or who simply makes you feel more alive.</li>
                  <li><strong>Day 6:</strong> Spend 30 minutes on something absorbing for its own sake: music, drawing, cooking, a puzzle.</li>
                  <li><strong>Day 7:</strong> Read your confidence log. Choose next week's single small step.</li>
                </ol>
              </div>

              <h3 class="text-xl font-serif font-bold text-primary-contrast mt-8 mb-3">
                Feeling Stuck in Life and Career at the Same Time
              </h3>
              <p>
                When both your life and career feel stuck, it's tempting to change everything at once. That usually increases overwhelm. Pick the one area where a small change would make the other easier. Often that's energy: sleep, overload or mental clutter. Clear that first, then work on direction.
              </p>
              <p class="text-sm text-muted-contrast">
                If goals have repeatedly failed you, our article on <NuxtLink to="/blog/why-traditional-goal-setting-doesnt-work" class="link-inline font-semibold">why traditional goal setting doesn't work</NuxtLink> explains how to build simple daily systems instead.
              </p>
            </div>

            <!-- When to get support -->
            <div class="section-block" id="when-to-get-support">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                When to Get <em>Support</em>
              </h2>
              <div class="brand-caveat">
                <p class="mb-3">
                  Feeling stuck is a normal part of life. But please speak with a doctor or qualified mental health professional if you notice persistent sadness, hopelessness, loss of interest in most things, major changes in sleep or appetite, or thoughts of self-harm. These may be signs of depression or anxiety, which deserve proper care.
                </p>
                <p class="mb-3">
                  In India, <strong>Tele-MANAS (14416)</strong> is a free, 24&times;7 government mental health helpline (<a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2022057" target="_blank" rel="noopener noreferrer" class="link-inline">PIB</a>). If you are in immediate danger, contact local emergency services.
                </p>
                <p class="m-0">
                  For growth-focused support, when you're basically well but stuck, a coach can help you see blind spots and stay accountable.
                </p>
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
                Conclusion: Proving Doubt <em>Wrong, Gently</em>
              </h2>
              <p>
                Feeling stuck doesn't mean something is wrong with you. Often it means you've been waiting to feel confident before moving, when confidence actually comes from moving.
              </p>
              <p>
                You don't need a dramatic breakthrough. You need <strong>one small step, done kindly, written down, and repeated</strong>. Step by step, the evidence builds. And one day you'll notice that the voice saying "I can't" has gone quiet, not because you argued with it, but because you proved it wrong.
              </p>
            </div>

            <!-- Clarity Reset CTA Banner -->
            <div class="brand-reset-box">
              <span class="brand-reset-pill">Free Clarity Reset Workshop</span>
              <h3 class="text-2xl sm:text-3xl font-serif font-bold text-[#F8F5EF] mb-3">
                Too Crowded to Choose the First Step?
              </h3>
              <p class="text-sm sm:text-base text-[#EAE2D4] mb-6 max-w-xl leading-relaxed">
                If your mind feels too crowded to even choose the first step, start with clarity. Join our free Clarity Reset Workshop, a calm, guided session to step out of the mental noise and see your next step clearly.
              </p>
              <div class="flex items-center gap-4 flex-wrap">
                <NuxtLink to="/programmes" class="btn-gold">
                  Reserve your free seat &rarr;
                </NuxtLink>
                <NuxtLink to="/life-coaching" class="btn-outline-gold">
                  Explore 1-on-1 Coaching &rarr;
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
                    <span class="nav-dot">&bull;</span> The Confidence-Action Loop
                  </a>
                  <a href="#what-stuck-means" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Five Kinds of Stuck
                  </a>
                  <a href="#signs-and-reasons" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Signs, Causes &amp; Self-Esteem
                  </a>
                  <a href="#myths-that-fail" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 3 Tips That Don't Work
                  </a>
                  <a href="#evidence-loop" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> The 6-Step Evidence Loop
                  </a>
                  <a href="#work-confidence" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Confidence at Work
                  </a>
                  <a href="#seven-day-reset" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> The 7-Day Reset Plan
                  </a>
                  <a href="#when-to-get-support" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> When to Get Support
                  </a>
                  <a href="#faqs" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Frequently Asked Questions
                  </a>
                </nav>
              </div>

              <!-- Key Takeaways -->
              <div class="sidebar-card">
                <div class="sidebar-card-header">
                  <span class="sidebar-icon">💡</span>
                  <h3 class="sidebar-title">Core Research Takeaways</h3>
                </div>
                <ul class="sidebar-takeaways">
                  <li>
                    <strong>Bandura's Self-Efficacy:</strong> Confidence grows fastest from mastery experiences—small tasks you actually finish.
                  </li>
                  <li>
                    <strong>Self-Compassion Wins:</strong> Treating mistakes kindly increases motivation more than harsh self-criticism.
                  </li>
                  <li>
                    <strong>Evidence Log:</strong> Writing down three daily wins rewires the brain's negativity bias.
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
                  Founder of The Narayan Presence. Helping professionals and seekers move from self-doubt and overthinking to calm, decisive clarity.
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
                  Step out of the mental noise and see your next step clearly in a calm, guided session.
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
                  <NuxtLink to="/blog/why-traditional-goal-setting-doesnt-work" class="sidebar-related-item">
                    <span class="related-tag">Mindfulness &amp; Clarity</span>
                    <span class="related-title">Why Traditional Goal Setting Doesn't Work</span>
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
    q: 'How can I build self-confidence quickly?',
    a: 'Lasting confidence builds through repeated small successes rather than quick tricks. You can start this week: choose one small step you\'ve been avoiding, complete it, and write it down. Repeat daily.'
  },
  {
    q: 'Why do I have low self-confidence?',
    a: 'Common reasons include a lack of recent wins, a harsh inner critic, past setbacks, constant comparison, big life transitions and exhaustion. Often several combine.'
  },
  {
    q: 'What should I do when I feel stuck in life?',
    a: 'Identify what kind of stuck you\'re in, clear some mental clutter, take one very small action, and talk to someone supportive. If you also feel persistently low or hopeless, speak to a professional.'
  },
  {
    q: 'Do positive affirmations work?',
    a: 'They may help people who already feel fairly good about themselves. But research found that people with low self-esteem felt worse after repeating affirmations they didn\'t believe. Believable, realistic statements work better.'
  },
  {
    q: 'How do I increase self-confidence and self-esteem together?',
    a: 'Build confidence through action and evidence: small steps, a confidence log and learning from others. Build self-esteem through self-compassion, treating yourself with kindness when you make mistakes. Each supports the other.'
  },
  {
    q: 'How do I get unstuck in my career?',
    a: 'Start with small experiments rather than big decisions: conversations with people in roles that interest you, a short course, or a stretch project. Each experiment gives you information and confidence at the same time.'
  }
]

useHead({
  title: 'How to Build Self-Confidence When You Feel Stuck in Life — Narayan Presence',
  meta: [
    { name: 'description', content: 'Confidence follows action, not the other way around. Learn the 6-step Evidence Loop based on Bandura\'s self-efficacy research to rebuild confidence when you feel stuck.' },
    { name: 'keywords', content: 'how to build self confidence, feeling stuck in life, evidence loop, self efficacy, bandura, languishing, self confidence at work, 7 day reset, self compassion, confidence log' },
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
    { name: 'author', content: 'Ranu Patel' },
    { property: 'og:title', content: 'How to Build Self-Confidence When You Feel Stuck in Life' },
    { property: 'og:description', content: 'Confidence follows action, not the other way around. Learn the 6-step Evidence Loop to rebuild self-confidence when you feel stuck.' },
    { property: 'og:image', content: 'https://narayanpresence.com/images/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life.jpg' },
    { property: 'og:url', content: 'https://narayanpresence.com/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life' },
    { property: 'og:type', content: 'article' },
    { property: 'og:site_name', content: 'The Narayan Presence' },
    { property: 'article:published_time', content: '2026-12-03T00:00:00+05:30' },
    { property: 'article:modified_time', content: '2026-12-03T19:15:00+05:30' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'How to Build Self-Confidence When You Feel Stuck in Life' },
    { name: 'twitter:description', content: 'The 6-step Evidence Loop and 7-day reset to rebuild self-confidence when you feel stuck.' },
    { name: 'twitter:image', content: 'https://narayanpresence.com/images/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life.jpg' }
  ],
  link: [
    { rel: 'canonical', href: 'https://narayanpresence.com/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life' },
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
            '@id': 'https://narayanpresence.com/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life#article',
            'headline': 'How to Build Self-Confidence When You Feel Stuck in Life',
            'description': 'Confidence follows action, not the other way around. Learn the 6-step Evidence Loop based on Bandura\'s self-efficacy research to rebuild confidence when you feel stuck.',
            'image': 'https://narayanpresence.com/images/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life.jpg',
            'datePublished': '2026-12-03T00:00:00+05:30',
            'dateModified': '2026-12-03T19:15:00+05:30',
            'articleSection': 'Mindfulness & Clarity',
            'keywords': ['how to build self confidence', 'feeling stuck in life', 'evidence loop', 'self efficacy', 'self compassion'],
            'mainEntityOfPage': 'https://narayanpresence.com/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life',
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
                'name': 'How to Build Self-Confidence When You Feel Stuck',
                'item': 'https://narayanpresence.com/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life'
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
  padding: 24px 26px;
  border-radius: 18px;
  background: linear-gradient(150deg, #181D52 0%, #10143C 100%);
  border: 1.5px solid rgba(217, 170, 85, 0.45);
  box-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(248, 215, 139, 0.15);
}

.brand-caveat {
  font-size: 15px !important;
  color: #EDE8DF !important;
  padding: 20px 22px;
  border-radius: 14px;
  background: linear-gradient(150deg, #131742 0%, #0D1030 100%);
  border: 1px solid rgba(217, 170, 85, 0.35);
  border-left: 4px solid #D9AA55;
  margin: 16px 0 !important;
  line-height: 1.7;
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
