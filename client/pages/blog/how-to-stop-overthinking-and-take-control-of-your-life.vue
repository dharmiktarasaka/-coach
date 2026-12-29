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
          <NuxtLink to="/">Home</NuxtLink> / <NuxtLink to="/blog">Blog</NuxtLink> / Why Do I Overthink So Much?
        </p>

        <div class="flex items-center gap-2.5 flex-wrap">
          <span class="brand-category-pill">
            Mental Clarity &bull; Rumination &amp; Worry
          </span>
          <span class="text-xs text-[#EAE2D4]/75 flex items-center gap-1 font-medium">
            <svg class="w-3.5 h-3.5 text-[#D9AA55]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            9 min read
          </span>
          <span class="text-xs text-[#EAE2D4]/40">&bull;</span>
          <span class="text-xs text-[#D9AA55] font-semibold tracking-wide">Updated 10 December 2026</span>
        </div>

        <h1 class="hero-article-title">
          Why Do I Overthink So Much? <em>How to Take Back Control of Your Life</em>
        </h1>

        <p class="lead hero-in">
          Why your mind keeps looping, how to tell overthinking from helpful thinking, and the research-backed Distance, Defer, Do method to stop overthinking and take back control.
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
        { label: 'Why Do I Overthink So Much?' }
      ]"
      :prev="{ label: 'All Articles', to: '/blog' }"
      :next="{ label: 'Emotional Intelligence vs IQ', to: '/blog/emotional-intelligence-vs-iq-which-matters-more-for-success' }"
    />

    <!-- Main Article Body -->
    <section class="sec article-content-sec">
      <div class="wrap">
        <!-- Featured Image (Full Container Width) -->
        <div class="article-cover-wrapper mb-12">
          <div class="article-cover-box">
            <img
              src="/images/blog/how-to-stop-overthinking-and-take-control-of-your-life.jpg"
              alt="Person writing in a notebook to stop overthinking and take back control of their life"
              class="article-cover-img"
            />
          </div>
          <div class="article-cover-caption">
            <span class="caption-badge">Mental Clarity &amp; Self-Control</span>
            <span class="caption-divider">&bull;</span>
            <span class="caption-text">Research-Backed Distance, Defer, Do Method by Ranu Patel</span>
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
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Rumination Research Finding
                  </span>
                  <span class="warning-study-tag">PMC Review</span>
                </div>
                <blockquote class="warning-quote-text">
                  <span class="quote-symbol" aria-hidden="true">“</span>People who ruminate often believe it will lead to new insight, yet repetitive thinking consistently worsens mood and leaves the problem untouched.<span class="quote-symbol-close" aria-hidden="true">”</span>
                </blockquote>
                <div class="warning-citation">
                  &mdash; Research Review on Rumination (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3773498" target="_blank" rel="noopener noreferrer" class="link-inline">via PMC</a>)
                </div>
              </div>

              <div class="intro-narrative mt-10">
                <p class="intro-lead-text">
                  You've thought about it from every angle. You've replayed the conversation, imagined the worst outcome, and argued both sides of the decision. Ten times.
                </p>
                <p>
                  And still, nothing has moved.
                </p>
                <p>
                  That's the strange thing about overthinking. It feels like work. It feels responsible, even necessary. But at the end of an hour of thinking, you often have more worry, less energy, and exactly the same problem.
                </p>
                <p>
                  If you've ever asked yourself <em>"Why do I overthink so much?"</em>, this article is for you. Instead of another list of quick tips, it explains why your mind gets caught in these loops, how to tell useful thinking from unhelpful thinking, and a simple three-step method—<strong>Distance, Defer, Do</strong>—for getting out of your head and back in charge of your life.
                </p>
              </div>
            </div>

            <!-- The Short Answer Box -->
            <div class="brand-executive-box">
              <div class="brand-executive-pill">The Short Answer</div>
              <h2 class="text-xl sm:text-2xl font-bold font-serif mb-4 brand-gold-heading">
                Why Do I Overthink <em>So Much?</em>
              </h2>
              <p class="text-sm sm:text-base text-primary-contrast mb-3">
                Most people overthink because their mind mistakes repetitive thinking for problem-solving. Uncertainty feels uncomfortable, so the mind keeps replaying the situation in search of certainty or control. But repetition rarely produces new answers. It usually produces more worry and less action.
              </p>
              <p class="text-sm sm:text-base text-primary-contrast mb-0">
                Research on rumination (repetitive thinking about problems, causes and feelings) supports this: people who ruminate often believe it will lead to new insight, yet rumination consistently worsens mood (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3773498" target="_blank" rel="noopener noreferrer" class="link-inline">research review, via PMC</a>).
              </p>
            </div>

            <!-- Six reasons you overthink everything -->
            <div class="section-block" id="six-reasons">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-6">
                Six Reasons You <em>Overthink Everything</em>
              </h2>

              <div class="space-y-6">
                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">01</span>
                    <div class="flex-1">
                      <span class="phase-tag">Reason One</span>
                      <h3 class="phase-title">Your mind thinks it's solving the problem</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      Overthinking disguises itself as productivity. Psychologist Susan Nolen-Hoeksema, who spent decades studying rumination, found that ruminators often express low confidence in their solutions and fail to act on them (<a href="https://www.apa.org/monitor/nov05/cycle" target="_blank" rel="noopener noreferrer" class="link-inline">American Psychological Association</a>). The thinking goes round and round. The action never comes.
                    </p>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">02</span>
                    <div class="flex-1">
                      <span class="phase-tag">Reason Two</span>
                      <h3 class="phase-title">Uncertainty feels unsafe</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      Many overthinkers find not knowing harder to bear than knowing bad news. So the mind tries to reach certainty by running every scenario. But most life decisions can't be made certain in advance, so the search never ends.
                    </p>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">03</span>
                    <div class="flex-1">
                      <span class="phase-tag">Reason Three</span>
                      <h3 class="phase-title">You're afraid of making a mistake or being judged</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      If a wrong choice feels like proof that you're not good enough, every decision becomes high-stakes. Perfectionism and fear of disapproval keep thoughts circling long after a reasonable decision could have been made.
                    </p>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">04</span>
                    <div class="flex-1">
                      <span class="phase-tag">Reason Four</span>
                      <h3 class="phase-title">Your mind has no room to breathe</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      Constant notifications, unfinished tasks and back-to-back obligations leave no space to process anything properly during the day. So thoughts wait for the first quiet moment, which is often when you lie down at night.
                    </p>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">05</span>
                    <div class="flex-1">
                      <span class="phase-tag">Reason Five</span>
                      <h3 class="phase-title">You're physically tired or stressed</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      A tired, stressed body reads small problems as big threats. Thoughts that feel manageable at 11 am can feel catastrophic at 1 am.
                    </p>
                  </div>
                </div>

                <div class="brand-phase-box">
                  <div class="phase-header">
                    <span class="phase-num">06</span>
                    <div class="flex-1">
                      <span class="phase-tag">Reason Six</span>
                      <h3 class="phase-title">Overthinking has become a habit</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p class="m-0">
                      The more often your mind loops, the more automatic the loop becomes. Certain places, times and triggers, such as your bed, a particular person's name or an email notification, start to switch it on almost by themselves.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Why do I overthink at night? -->
            <div class="section-block" id="overthink-at-night">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Why Do I Overthink <em>at Night?</em>
              </h2>
              <p>
                At night, distractions disappear and your mind finally has space for everything you pushed aside during the day. You're tired, which makes worries feel bigger. And because you can't act on anything in bed, the mind keeps turning problems over without resolving them.
              </p>
              <p class="text-sm text-muted-contrast">
                If night-time replay is your biggest struggle, explore our <NuxtLink to="/programmes" class="link-inline font-semibold">1 AM Reset Blueprint intensive</NuxtLink>, and read the sleep-lab technique in Step 2 below.
              </p>
            </div>

            <!-- Overthinking vs helpful thinking -->
            <div class="section-block" id="helpful-vs-overthinking">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Overthinking vs Helpful Thinking: <em>How to Tell the Difference</em>
              </h2>
              <p>
                Not all thinking about problems is bad. The question is whether it moves you forward. Use this quick test:
              </p>

              <div class="brand-table-wrap my-6">
                <table class="brand-plan-table">
                  <thead>
                    <tr>
                      <th>Question</th>
                      <th>Helpful thinking</th>
                      <th>Overthinking</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Is it focused on what I can do?</strong></td>
                      <td>Yes: options and next steps</td>
                      <td>No: causes, blame and 'what ifs'</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Is it producing anything new?</strong></td>
                      <td>New information or a decision</td>
                      <td>The same thoughts, repeated</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">How do I feel afterwards?</strong></td>
                      <td>Clearer, even if still concerned</td>
                      <td>More anxious, tired or stuck</td>
                    </tr>
                    <tr>
                      <td><strong class="text-[#F8D78B]">Does it end in an action?</strong></td>
                      <td>Usually within a day or two</td>
                      <td>Rarely, or it's postponed again</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="myth-insight-box">
                <strong>A useful rule:</strong> If you've thought about something three times and nothing new has appeared, you're no longer thinking. <strong>You're looping.</strong>
              </div>
            </div>

            <!-- How to stop overthinking: the Distance, Defer, Do method -->
            <div class="section-block" id="distance-defer-do">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                How to Stop Overthinking: <em>The Distance, Defer, Do Method</em>
              </h2>
              <p class="mb-6">
                Telling yourself to "just stop thinking" rarely works. Instead, this method gives your mind three things it can actually do:
              </p>

              <div class="space-y-6">

                <!-- Step 1: Distance -->
                <div class="brand-phase-box" id="step-distance">
                  <div class="phase-header">
                    <span class="phase-num">01</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 1 &bull; Distanced Self-Talk</span>
                      <h3 class="phase-title">Distance: Step Back From the Thought</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      When you're caught in a loop, you're inside the thought. The first step is to see it from a little further away.
                    </p>
                    <p>
                      One simple, research-backed way: <strong>talk to yourself using your own name.</strong> Instead of <em>"Why can't I stop thinking about this?"</em>, try <em>"Anita, why is this bothering you so much?"</em> Psychologist Ethan Kross and colleagues found that using your own name and non-first-person pronouns when reflecting creates psychological distance and helps people regulate stress (<a href="https://rascl.berkeley.edu/assets/files/self-talk_as_a_regulatory_mechanism_how_you_do_it_matters.pdf" target="_blank" rel="noopener noreferrer" class="link-inline">Kross et al., 2014</a>). Later experiments found that this "distanced self-talk" reduced emotional reactivity across negative experiences of different intensity (<a href="https://journals.sagepub.com/doi/abs/10.1177/2167702620951539" target="_blank" rel="noopener noreferrer" class="link-inline">Orvell et al., 2020</a>).
                    </p>
                    <p class="font-semibold text-[#F8D78B] mb-2">Other ways to create distance:</p>
                    <ul class="space-y-2 list-none pl-0 text-sm sm:text-base text-primary-contrast m-0">
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span><strong>Write the thought down.</strong> On paper, it becomes something you're looking at, rather than something you're inside.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Ask: <em>"What would I tell a friend who was thinking this?"</em></span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span>Label it: <em>"I'm having the thought that this will go badly."</em></span>
                      </li>
                    </ul>
                  </div>
                </div>

                <!-- Step 2: Defer -->
                <div class="brand-phase-box" id="step-defer">
                  <div class="phase-header">
                    <span class="phase-num">02</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 2 &bull; Worry Postponement</span>
                      <h3 class="phase-title">Defer: Give Worry a Time and Place</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Trying to suppress a worry usually makes it louder. A better approach is to postpone it.
                    </p>
                    <p>
                      This technique, called <strong>worry postponement</strong> or stimulus control, was developed in the 1980s. You set aside one fixed time and place each day for worrying, and when a worry appears at any other time, you note it and save it for later.
                    </p>
                    <p>
                      In one trial, people with high levels of worry who practised a daily 30-minute worry period for two weeks showed more clinically significant improvement in worry and anxiety than a comparison group (<a href="https://eld.bl.uk/catalog/100170937688_0x000001" target="_blank" rel="noopener noreferrer" class="link-inline">McGowan &amp; Behar, 2013</a>). A 2024 meta-analysis of seven randomised trials found smaller but real effects on daily worry duration (<a href="https://scholarlypublications.universiteitleiden.nl/access/item%3A4105123/download" target="_blank" rel="noopener noreferrer" class="link-inline">Dippel et al.</a>). So it's a helpful tool, not a magic switch.
                    </p>

                    <div class="brand-example-callout my-4">
                      <strong class="block text-[#F8D78B] mb-2">How to do it:</strong>
                      <ol class="space-y-1.5 list-decimal pl-5 m-0">
                        <li>Choose a 15–20-minute "worry window" each day: same time, same chair, not in bed and not right before sleep.</li>
                        <li>When a worry appears outside that window, jot it down in a note and tell yourself, <em>"Not now. At 6 pm."</em></li>
                        <li>During the window, go through the list. For each worry, either write one next step or let it go.</li>
                        <li>When the time is up, stop, even if you haven't finished.</li>
                      </ol>
                      <p class="mt-2 mb-0 text-xs opacity-90">Many people find that by the time the window arrives, half the worries no longer matter.</p>
                    </div>

                    <p class="m-0">
                      <strong>At night:</strong> Spend five minutes before bed writing a specific to-do list for the next few days. In a sleep-lab study, people who did this fell asleep about <strong>nine minutes faster</strong> than those who wrote about tasks they had already completed (<a href="https://pubmed.ncbi.nlm.nih.gov/29058942/" target="_blank" rel="noopener noreferrer" class="link-inline">Scullin et al., 2018</a>; <a href="https://www.psychologytoday.com/us/blog/brain-waves/201801/the-connection-between-writing-and-sleep" target="_blank" rel="noopener noreferrer" class="link-inline">Psychology Today</a>). Writing it down tells your mind it doesn't need to keep holding on.
                    </p>
                  </div>
                </div>

                <!-- Step 3: Do -->
                <div class="brand-phase-box" id="step-do">
                  <div class="phase-header">
                    <span class="phase-num">03</span>
                    <div class="flex-1">
                      <span class="phase-tag">Step 3 &bull; 24-Hour Action</span>
                      <h3 class="phase-title">Do: Turn One Thought Into One Action</h3>
                    </div>
                  </div>
                  <div class="phase-body">
                    <p>
                      Overthinking thrives on inaction. Every loop you end with a small action teaches your mind that thinking can lead somewhere.
                    </p>
                    <p class="font-semibold text-[#F8D78B] mb-2">Ask: "What is one thing I can do about this in the next 24 hours?" Make it small enough to finish:</p>
                    <ul class="space-y-2 list-none pl-0 text-sm sm:text-base text-primary-contrast m-0">
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span><strong>Worried about a conversation?</strong> Send one message to clarify.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span><strong>Stuck on a decision?</strong> Set a deadline and choose the option that seems most reasonable by then.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span><strong>Anxious about money?</strong> Check one number, not your entire financial future.</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-[#D9AA55] font-bold">&bull;</span>
                        <span><strong>Nothing you can do?</strong> Then the action is to let it go and do something absorbing instead.</span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>

            <!-- Daily Life Tips -->
            <div class="section-block" id="daily-tips">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Tips to Stop Overthinking and <em>Negative Thoughts in Daily Life</em>
              </h2>
              <ul class="space-y-3 list-none pl-0 my-4 text-primary-contrast text-sm sm:text-base">
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Limit your inputs:</strong> Fewer notifications and less late-night scrolling mean fewer triggers.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Move your body:</strong> A short walk changes your physical state, which often changes your thoughts.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Use a two-minute pause:</strong> Several slow breaths with longer exhales can calm the stress response enough to think clearly.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Set decision deadlines:</strong> Small decisions get 10 minutes; medium ones get a day.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Talk it through once:</strong> Speaking to a trusted person can break a loop, but repeated reassurance-seeking can feed it.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-[#D9AA55] font-bold">&bull;</span>
                  <span><strong>Notice your triggers:</strong> Write down when overthinking starts. Patterns appear quickly.</span>
                </li>
              </ul>
            </div>

            <!-- How to take control of your life -->
            <div class="section-block" id="take-control">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                How to Take Control of Your Life <em>When Overthinking Runs It</em>
              </h2>
              <p>
                Overthinking often hides a deeper feeling: that life is happening to you. Taking back control doesn't mean controlling everything. It means putting your energy where it actually makes a difference.
              </p>

              <h3 class="text-xl font-serif font-bold text-primary-contrast mt-6 mb-3">
                1. Do a Control Audit
              </h3>
              <p>
                Take one problem that's on your mind and sort it into three columns:
              </p>

              <div class="brand-table-wrap my-6">
                <table class="brand-plan-table">
                  <thead>
                    <tr>
                      <th>I control</th>
                      <th>I can influence</th>
                      <th>I can't control</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>My actions, words, effort, routines and boundaries</td>
                      <td>Other people's views, outcomes at work, timelines</td>
                      <td>The past, other people's choices, the economy, the weather</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="mb-6">
                Spend your energy on the first column, some on the second, and practise acceptance for the third. Most overthinking lives in the third column.
              </p>

              <div class="space-y-4">
                <div class="brand-phase-box p-5">
                  <h4 class="text-lg font-serif font-bold text-[#F8D78B] mb-1">2. Decide, then review</h4>
                  <p class="text-sm sm:text-base m-0">Instead of waiting for certainty, make a decision with the information you have, and set a date to review it. Knowing you can adjust later makes deciding now much easier.</p>
                </div>
                <div class="brand-phase-box p-5">
                  <h4 class="text-lg font-serif font-bold text-[#F8D78B] mb-1">3. Build a few anchor routines</h4>
                  <p class="text-sm sm:text-base m-0">A consistent morning start, a daily worry window and a calm evening wind-down give your mind predictable structure. Predictability reduces the urge to mentally control everything.</p>
                </div>
                <div class="brand-phase-box p-5">
                  <h4 class="text-lg font-serif font-bold text-[#F8D78B] mb-1">4. Set boundaries</h4>
                  <p class="text-sm sm:text-base m-0">A lot of mental noise comes from saying yes to too much. Each boundary, such as not answering work messages after 9 pm or declining one commitment you don't have time for, gives your mind more room to rest.</p>
                </div>
                <div class="brand-phase-box p-5">
                  <h4 class="text-lg font-serif font-bold text-[#F8D78B] mb-1">5. Take back control of your life one week at a time</h4>
                  <p class="text-sm sm:text-base m-0">You don't need to fix everything at once. Each Sunday, choose one area (sleep, work, money, relationships or health) and one action for the week. Small, steady progress builds a sense of control that endless thinking never can.</p>
                </div>
              </div>

              <p class="text-sm text-muted-contrast mt-6">
                If feeling stuck has also knocked your confidence, our guide on <NuxtLink to="/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life" class="link-inline font-semibold">how to build self-confidence when you feel stuck in life</NuxtLink> explains how to rebuild it step by step.
              </p>
            </div>

            <!-- Can you stop overthinking forever? -->
            <div class="section-block" id="stop-forever">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                Can You Stop Overthinking <em>Forever?</em>
              </h2>
              <p>
                Honestly, no, and that's not the goal. Thinking about the future and learning from the past are useful human abilities. Everyone overthinks sometimes.
              </p>
              <p>
                The realistic goal is to notice loops sooner and step out of them faster. Someone who used to lose a whole evening to worry and now catches it in ten minutes has made enormous progress, even if the thoughts still come.
              </p>
            </div>

            <!-- When overthinking needs professional support -->
            <div class="section-block" id="when-to-get-support">
              <h2 class="text-2xl sm:text-3xl font-serif font-bold brand-gold-heading mb-4">
                When Overthinking Needs <em>Professional Support</em>
              </h2>
              <div class="brand-caveat">
                <p class="mb-3">
                  Research links persistent rumination to a higher risk of depression and anxiety (<a href="https://www.apa.org/monitor/nov05/cycle" target="_blank" rel="noopener noreferrer" class="link-inline">American Psychological Association</a>). Please speak to a doctor or qualified mental health professional if overthinking:
                </p>
                <ul class="space-y-1.5 list-disc pl-5 mb-3">
                  <li>Takes up hours of most days</li>
                  <li>Seriously disrupts your sleep, work or relationships</li>
                  <li>Comes with persistent sadness, hopelessness or panic</li>
                  <li>Includes thoughts of harming yourself</li>
                </ul>
                <p class="m-0">
                  In India, <strong>Tele-MANAS (14416)</strong> is a free, 24&times;7 government mental health helpline (<a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2022057" target="_blank" rel="noopener noreferrer" class="link-inline">PIB</a>). If you are in immediate danger, contact local emergency services.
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
                Conclusion: You, Not the Loop, <em>Are in Charge</em>
              </h2>
              <p>
                You don't overthink because something is wrong with you. You overthink because your mind is trying to protect you, using a strategy that doesn't work very well.
              </p>
              <p>
                The way out isn't to fight your thoughts. It's to step back from them (<strong>Distance</strong>), give them a time and place (<strong>Defer</strong>), and turn them into one small step (<strong>Do</strong>). Each time you do this, you teach your mind that you, not the loop, are in charge.
              </p>
              <p>
                Control doesn't come from thinking more. It comes from choosing where your attention goes, one decision and one day at a time.
              </p>
            </div>

            <!-- Clarity Reset CTA Banner -->
            <div class="brand-reset-box">
              <span class="brand-reset-pill">Free Clarity Reset Workshop</span>
              <h3 class="text-2xl sm:text-3xl font-serif font-bold text-[#F8F5EF] mb-3">
                Too Crowded to Begin? Start With Clarity
              </h3>
              <p class="text-sm sm:text-base text-[#EAE2D4] mb-6 max-w-xl leading-relaxed">
                If your mind feels too crowded to begin, start with clarity. Join our free Clarity Reset Workshop, a calm, guided session to step out of the mental noise and decide what truly matters next.
              </p>
              <div class="flex items-center gap-4 flex-wrap">
                <NuxtLink to="/programmes" class="btn-gold">
                  Reserve your free seat &rarr;
                </NuxtLink>
                <NuxtLink to="/programmes" class="btn-outline-gold">
                  Explore Presence Programmes &rarr;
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
                    <span class="nav-dot">&bull;</span> Why We Overthink
                  </a>
                  <a href="#six-reasons" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> 6 Reasons You Overthink
                  </a>
                  <a href="#overthink-at-night" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Overthinking at Night
                  </a>
                  <a href="#helpful-vs-overthinking" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Helpful vs. Overthinking
                  </a>
                  <a href="#step-distance" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Step 1: Distance
                  </a>
                  <a href="#step-defer" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Step 2: Defer
                  </a>
                  <a href="#step-do" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Step 3: Do
                  </a>
                  <a href="#daily-tips" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Daily Life Tips
                  </a>
                  <a href="#take-control" class="sidebar-nav-link">
                    <span class="nav-dot">&bull;</span> Control Audit &amp; Boundaries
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
                    <strong>3-Time Rule:</strong> If you've thought about something three times with nothing new, you're looping.
                  </li>
                  <li>
                    <strong>Distanced Self-Talk:</strong> Using your own name reduces emotional reactivity (Kross et al., 2014).
                  </li>
                  <li>
                    <strong>Bedtime To-Do List:</strong> Writing next-day tasks helped sleep-lab participants fall asleep 9 minutes faster.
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
                  Founder of The Narayan Presence. Helping overworked professionals quiet midnight mental loops and move forward with calm clarity.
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
                  Step out of the mental noise and decide what truly matters next.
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
                  <NuxtLink to="/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life" class="sidebar-related-item">
                    <span class="related-tag">Self-Mastery</span>
                    <span class="related-title">How to Build Self-Confidence When You Feel Stuck</span>
                  </NuxtLink>
                  <NuxtLink to="/blog/why-traditional-goal-setting-doesnt-work" class="sidebar-related-item">
                    <span class="related-tag">Systems &amp; Clarity</span>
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
  4: false
})

const toggleFaq = (idx: number) => {
  openFaqs.value[idx] = !openFaqs.value[idx]
}

const faqs = [
  {
    q: 'Why do I overthink every little thing?',
    a: 'Often because uncertainty feels uncomfortable, mistakes feel high-stakes, or overthinking has become a habit. Your mind treats small decisions as threats and tries to reach certainty by replaying them.'
  },
  {
    q: 'Is overthinking a mental illness?',
    a: 'Overthinking on its own isn\'t a diagnosis, and almost everyone does it sometimes. But persistent rumination and worry are linked to anxiety and depression. If it significantly affects daily life, speak to a professional.'
  },
  {
    q: 'How can I stop overthinking at night?',
    a: 'Spend five minutes before bed writing a specific to-do list, keep a notebook nearby for new worries, and use a daily worry window earlier in the evening so your mind doesn\'t save everything for bedtime.'
  },
  {
    q: 'How do I control overthinking and stress together?',
    a: 'Calm the body first with slow breathing, movement or a short break, then use the Distance, Defer, Do method. A calmer body makes it much easier to step back from anxious thoughts.'
  },
  {
    q: 'How do I take control of my life and be happy?',
    a: 'Focus on what you can control: your actions, routines and boundaries. Make decisions without waiting for certainty, and take one small step each week in the area that matters most to you.'
  }
]

useHead({
  title: 'Why Do I Overthink So Much? (And How to Take Control) — Narayan Presence',
  meta: [
    { name: 'description', content: 'Why your mind keeps looping, how to tell overthinking from helpful thinking, and a 3-step method to stop overthinking and take back control.' },
    { name: 'keywords', content: 'why do i overthink so much, why do i overthink everything, why do i overthink every little thing, why do i overthink at night, how to take control of your life, how to control overthinking, tips to stop overthinking, distance defer do' },
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
    { name: 'googlebot', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    { name: 'author', content: 'Ranu Patel' },
    { property: 'og:title', content: 'Why Do I Overthink So Much? (And How to Take Control)' },
    { property: 'og:description', content: 'Why your mind keeps looping, how to tell overthinking from helpful thinking, and a 3-step method to stop overthinking and take back control.' },
    { property: 'og:image', content: 'https://narayanpresence.com/images/blog/how-to-stop-overthinking-and-take-control-of-your-life.jpg' },
    { property: 'og:url', content: 'https://narayanpresence.com/blog/how-to-stop-overthinking-and-take-control-of-your-life' },
    { property: 'og:type', content: 'article' },
    { property: 'og:site_name', content: 'The Narayan Presence' },
    { property: 'article:published_time', content: '2026-12-10T00:00:00+05:30' },
    { property: 'article:modified_time', content: '2026-12-10T16:48:00+05:30' },
    { property: 'article:section', content: 'Mental Clarity' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Why Do I Overthink So Much? (And How to Take Control)' },
    { name: 'twitter:description', content: 'The Distance, Defer, Do method and Control Audit to stop overthinking and take back control of your life.' },
    { name: 'twitter:image', content: 'https://narayanpresence.com/images/blog/how-to-stop-overthinking-and-take-control-of-your-life.jpg' }
  ],
  link: [
    { rel: 'canonical', href: 'https://narayanpresence.com/blog/how-to-stop-overthinking-and-take-control-of-your-life' },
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
            '@id': 'https://narayanpresence.com/blog/how-to-stop-overthinking-and-take-control-of-your-life#article',
            'headline': 'Why Do I Overthink So Much? How to Take Back Control of Your Life',
            'description': 'Why your mind keeps looping, how to tell overthinking from helpful thinking, and a 3-step method to stop overthinking and take back control.',
            'image': 'https://narayanpresence.com/images/blog/how-to-stop-overthinking-and-take-control-of-your-life.jpg',
            'datePublished': '2026-12-10T00:00:00+05:30',
            'dateModified': '2026-12-10T16:48:00+05:30',
            'articleSection': 'Mental Clarity',
            'keywords': ['why do i overthink so much', 'how to take control of your life', 'rumination', 'worry postponement', 'distanced self talk'],
            'mainEntityOfPage': 'https://narayanpresence.com/blog/how-to-stop-overthinking-and-take-control-of-your-life',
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
                'name': 'Why Do I Overthink So Much?',
                'item': 'https://narayanpresence.com/blog/how-to-stop-overthinking-and-take-control-of-your-life'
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
