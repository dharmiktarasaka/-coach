<template>
  <div class="narayan-subpage article-detail-page">
    <section class="subpage-hero">
      <div class="container">
        <UiPageBreadcrumb
          :items="[
            { label: 'Home', to: '/' },
            { label: 'Blog & Insights', to: '/blog' },
            { label: 'How to Find Mental Clarity' }
          ]"
        />
        <span class="badge-pill" style="color: #D9AA55; border-color: rgba(217, 170, 85, 0.45); background: rgba(217, 170, 85, 0.14);">
          MENTAL CLARITY • MENTAL OVERLOAD &amp; FOCUS
        </span>
        <h1 class="subpage-title">
          How to Find <span class="text-gold">Mental Clarity</span> When Your Mind Feels Overwhelmed
        </h1>
        <p class="subpage-subtitle">
          Why your brain feels overloaded, a 5-minute reset for overwhelm, and the research-backed Offload, Plan, Return method to get mental clarity back.
        </p>

        <div class="article-meta-bar">
          <div class="author-chip">
            <img src="/ranu.webp" alt="Ranu Patel" class="author-avatar" />
            <div>
              <strong>By Ranu Patel, The Narayan Presence</strong>
              <span>Life Transformation Coach &amp; Healer</span>
            </div>
          </div>
          <div class="meta-stats">
            <span>Updated 31 December 2026</span>
            <span>•</span>
            <span>9 min read</span>
          </div>
        </div>
      </div>
    </section>

    <section class="subpage-body">
      <div class="container article-layout-grid">
        <!-- Main Content -->
        <article class="article-main">
          <!-- Featured Cover Image -->
          <div class="article-hero-image-wrap">
            <img
              src="/images/blog/how-to-find-mental-clarity-when-your-mind-feels-overwhelmed.jpg"
              alt="Brain-dump list sorted into clear next steps to find mental clarity when overwhelmed"
              class="article-hero-image"
            />
          </div>

          <h2 id="introduction" style="margin-top: 0;">Introduction</h2>
          <p class="lead-paragraph">
            Some days your mind feels like a browser with forty tabs open. A work deadline, a bill to pay, a message you haven&rsquo;t replied to, a family function to plan, a worry you can&rsquo;t name. None of it is huge on its own. Together, it&rsquo;s too much.
          </p>
          <p>
            When your mind feels overwhelmed, the usual advice is to relax or &ldquo;just clear your head&rdquo;. But overwhelm isn&rsquo;t only an emotional problem. It&rsquo;s also a capacity problem: you&rsquo;re asking your mind to hold more than it was built to hold at once.
          </p>
          <p>
            This guide explains why your brain feels overloaded, what to do in the moment, and a simple, research-informed method to get mental clarity back and keep it.
          </p>

          <h2 id="why-overwhelmed">Why Does My Mind Feel Overwhelmed?</h2>
          <p>
            Your mind feels overwhelmed when the number of things it&rsquo;s trying to track, decide and worry about exceeds what it can comfortably hold, especially when many of them are unfinished. Three things usually drive it:
          </p>

          <h3>1. Your working memory is smaller than you think</h3>
          <p>
            Working memory is the mental space you use to hold and juggle things right now. You may have heard it holds &ldquo;seven things&rdquo;. Psychologist Nelson Cowan reviewed the evidence and argued the more precise limit is only three to five chunks (<a href="https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496" target="_blank" rel="noopener noreferrer" class="int-link">Cowan, Behavioral and Brain Sciences</a>). Researchers still debate the exact number, but the point is clear: the space is small, and it fills quickly.
          </p>

          <h3>2. Unfinished tasks keep tapping you on the shoulder</h3>
          <p>
            Unfulfilled goals tend to stay active in the mind. In a series of studies, unfinished goals caused intrusive thoughts and worse performance on unrelated tasks (<a href="https://pubmed.ncbi.nlm.nih.gov/21688924/" target="_blank" rel="noopener noreferrer" class="int-link">Masicampo &amp; Baumeister, 2011</a>). Every &ldquo;I must remember to&hellip;&rdquo; quietly uses some of your limited space.
          </p>

          <h3>3. Fighting your thoughts adds to the load</h3>
          <p>
            Trying hard not to think about something can backfire. In Daniel Wegner&rsquo;s classic &ldquo;white bear&rdquo; study, people told not to think of a white bear later thought about it more than people who were allowed to (<a href="https://www.apa.org/monitor/2011/10/unwanted-thoughts" target="_blank" rel="noopener noreferrer" class="int-link">APA Monitor</a>). Even when suppression doesn&rsquo;t backfire, it adds its own mental load (<a href="https://dash.harvard.edu/bitstreams/7312037c-bc4b-6bd4-e053-0100007fdf3b/download" target="_blank" rel="noopener noreferrer" class="int-link">Najmi &amp; Wegner</a>).
          </p>
          <p>
            To be fair, the science here is still debated: a 2025 review argues that in healthy people suppression can sometimes work, and paradoxical effects haven&rsquo;t been convincingly shown (<a href="https://link.springer.com/article/10.3758/s13423-025-02763-w" target="_blank" rel="noopener noreferrer" class="int-link">Psychonomic Bulletin &amp; Review</a>). The practical takeaway still holds: forcing thoughts away is tiring, and there are easier options.
          </p>
          <p>
            Overwhelm isn&rsquo;t a sign you&rsquo;re weak or disorganised. It&rsquo;s a sign your mind is carrying too many open loops in too small a space.
          </p>

          <h2 id="signs-overloaded">Signs Your Mind Is Overloaded</h2>
          <div class="brand-table-wrap">
            <table class="brand-plan-table">
              <thead>
                <tr>
                  <th>What you notice</th>
                  <th>What&rsquo;s often happening underneath</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Small tasks feel heavy</strong></td>
                  <td>Your mental space is already full</td>
                </tr>
                <tr>
                  <td><strong>You walk into a room and forget why</strong></td>
                  <td>Working memory is overloaded</td>
                </tr>
                <tr>
                  <td><strong>You can&rsquo;t decide simple things</strong></td>
                  <td>Decision fatigue from too many open choices</td>
                </tr>
                <tr>
                  <td><strong>Your mind races at night</strong></td>
                  <td>Unfinished tasks surfacing when distractions stop</td>
                </tr>
                <tr>
                  <td><strong>You feel irritable or numb</strong></td>
                  <td>Your mind is trying to protect itself from more input</td>
                </tr>
                <tr>
                  <td><strong>You keep busy but nothing gets done</strong></td>
                  <td>Switching between tasks instead of finishing any</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="five-minute-reset">What to Do When Your Brain Feels Overwhelmed: A 5-Minute Reset</h2>
          <p>When overwhelm hits, you don&rsquo;t need a long routine. You need to lower the load enough to think again.</p>
          <div class="brand-phase-box">
            <h3>5-Minute Overwhelm Reset</h3>
            <ol class="brand-numbered-list" style="margin-bottom: 0;">
              <li><strong>Stop and breathe out slowly.</strong> Make the exhale longer than the inhale, five times. It signals to your body that you&rsquo;re not in danger.</li>
              <li><strong>Name it:</strong> &ldquo;My mind is overloaded right now.&rdquo; Naming the state makes it something you&rsquo;re noticing, rather than something you are.</li>
              <li><strong>Write down everything that&rsquo;s on your mind,</strong> as a fast, messy list. Don&rsquo;t organise it yet.</li>
              <li><strong>Circle one thing</strong> you can do in the next 30 minutes.</li>
              <li><strong>Do only that,</strong> then come back to the list.</li>
            </ol>
          </div>
          <p>
            If overthinking loops are driving the overload, see our guide on <NuxtLink to="/blog/how-to-stop-overthinking-and-take-control-of-your-life" class="int-link">how to stop overthinking and take control of your life</NuxtLink>.
          </p>

          <h2 id="offload-plan-return">How to Get Mental Clarity: The Offload, Plan, Return Method</h2>
          <p>Here&rsquo;s a simple way to turn the research above into a habit. Each step targets one cause of overwhelm.</p>

          <h3>Step 1: Offload. Get it out of your head</h3>
          <p>
            Your mind is for thinking, not storage. Move everything you&rsquo;re trying to remember onto paper or one trusted app: tasks, worries, ideas, decisions, conversations you need to have.
          </p>
          <p><strong>Why it works:</strong> it frees space in your small working memory.</p>

          <h3>Step 2: Plan. Give every open loop a next step</h3>
          <p>
            This is the step most people skip. Go through your list and, for each item, write a specific next step and when you&rsquo;ll do it. &ldquo;Call the electrician&rdquo; becomes &ldquo;Call the electrician, Tuesday 10 am.&rdquo;
          </p>
          <p>
            <strong>Why it works:</strong> in Masicampo and Baumeister&rsquo;s studies, letting people make specific plans for their unfinished goals eliminated the intrusive thoughts and interference those goals caused (<a href="https://pubmed.ncbi.nlm.nih.gov/21688924/" target="_blank" rel="noopener noreferrer" class="int-link">Masicampo &amp; Baumeister, 2011</a>). You don&rsquo;t have to finish everything to feel clearer. You just need a plan your mind can trust.
          </p>
          <p>Sort what&rsquo;s left into three groups:</p>
          <div class="brand-table-wrap">
            <table class="brand-plan-table">
              <thead>
                <tr>
                  <th>Group</th>
                  <th>What to do</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Act</strong></td>
                  <td>Has a next step and a time. Put it in your calendar or list.</td>
                </tr>
                <tr>
                  <td><strong>Decide</strong></td>
                  <td>Needs a decision. Set a date to decide, and what information you need first.</td>
                </tr>
                <tr>
                  <td><strong>Release</strong></td>
                  <td>Outside your control, or no longer important. Cross it out consciously.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Step 3: Return. Bring your attention back, gently, again and again</h3>
          <p>
            Once your list is planned, your job is simply to come back to the present task whenever your mind wanders, without fighting the thought. Notice it, tell yourself &ldquo;that&rsquo;s on the list&rdquo;, and return.
          </p>
          <p>
            <strong>Why it works:</strong> it avoids the strain of pushing thoughts away. Reviews suggest mindfulness-based and cognitive-behavioural approaches may reduce worry and rumination (<a href="https://openresearch.surrey.ac.uk/permalink/44SUR_INST/15d8lgh/alma99514551502346" target="_blank" rel="noopener noreferrer" class="int-link">University of Surrey</a>).
          </p>

          <h2 id="clear-and-focus">How to Clear Your Mind and Focus</h2>
          <ul class="brand-list">
            <li><strong>One task, one screen.</strong> Close other tabs and silence notifications while you work.</li>
            <li><strong>Work in focused blocks</strong> of 25 to 50 minutes, then take a real break away from screens.</li>
            <li><strong>Put the hardest thinking where your energy is highest,</strong> often early in the day.</li>
            <li><strong>Reduce small decisions.</strong> Repeat meals, set routines and default choices save mental space for what matters.</li>
            <li><strong>Finish before you start.</strong> Completing one small task often clears more space than starting three.</li>
          </ul>

          <h2 id="unwanted-thoughts">How to Clear Your Mind of Unwanted Thoughts and Overthinking</h2>
          <ul class="brand-list">
            <li><strong>Don&rsquo;t argue, redirect.</strong> Instead of &ldquo;stop thinking about it&rdquo;, give your mind something specific to do, such as the next line of work or counting your breaths.</li>
            <li><strong>Give recurring thoughts a time.</strong> Write the thought down and choose when you&rsquo;ll think about it properly.</li>
            <li><strong>Ask &ldquo;what&rsquo;s the next step?&rdquo;</strong> If there is one, plan it. If there isn&rsquo;t, it may belong in the Release group.</li>
            <li><strong>Move.</strong> A short walk often breaks a loop faster than reasoning with it.</li>
          </ul>
          <p>
            If overthinking is your main struggle, our guide <NuxtLink to="/blog/how-to-stop-overthinking-and-take-control-of-your-life" class="int-link">&ldquo;Why Do I Overthink So Much?&rdquo;</NuxtLink> goes deeper.
          </p>

          <h2 id="after-hard-season">How to Get Mental Clarity Back After a Hard Season</h2>
          <p>
            Sometimes the fog isn&rsquo;t one busy week. It&rsquo;s months of stress, caring for someone, a career change or burnout. In that case, clarity comes back more slowly. Be patient:
          </p>
          <ul class="brand-list">
            <li><strong>Protect sleep first.</strong> A tired mind can&rsquo;t sort or decide well.</li>
            <li><strong>Lower the bar for a while.</strong> Fewer commitments, simpler routines.</li>
            <li><strong>Add one quiet block each day:</strong> a walk, a cup of tea without your phone, a few minutes of stillness.</li>
            <li><strong>Do a weekly Offload and Plan every Sunday,</strong> so loops don&rsquo;t pile up again.</li>
          </ul>
          <p>
            If feeling overwhelmed comes with persistent low mood, panic, exhaustion that doesn&rsquo;t lift, or thoughts of harming yourself, please talk to a doctor or mental health professional. In India, <strong>Tele-MANAS (14416)</strong> is a free, 24×7 government mental health helpline (<a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2022057" target="_blank" rel="noopener noreferrer" class="int-link">PIB</a>).
          </p>

          <h2 id="common-mistakes">Common Mistakes When Trying to Find Mental Clarity</h2>
          <div class="brand-table-wrap">
            <table class="brand-plan-table">
              <thead>
                <tr>
                  <th>Mistake</th>
                  <th>Why it backfires</th>
                  <th>Try instead</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Making a to-do list with no next steps</strong></td>
                  <td>Items stay vague, so your mind keeps holding them</td>
                  <td>Add a next step and a time to each item</td>
                </tr>
                <tr>
                  <td><strong>Trying to clear everything in one day</strong></td>
                  <td>Creates a new kind of pressure</td>
                  <td>Clear one area at a time</td>
                </tr>
                <tr>
                  <td><strong>Escaping into your phone</strong></td>
                  <td>Adds more input to an already full mind</td>
                  <td>Take a screen-free break</td>
                </tr>
                <tr>
                  <td><strong>Waiting to feel clear before acting</strong></td>
                  <td>Clarity often follows action</td>
                  <td>Do one small next step first</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Frequently Asked Questions</h2>
          <div class="brand-faq-list">
            <div v-for="(item, idx) in faqs" :key="idx" class="brand-faq-item">
              <button class="brand-faq-q" @click="toggleFaq(idx)">
                <span>{{ item.q }}</span>
                <span class="faq-icon">{{ openFaq === idx ? '−' : '+' }}</span>
              </button>
              <div v-if="openFaq === idx" class="brand-faq-a">
                <p>{{ item.a }}</p>
              </div>
            </div>
          </div>

          <h2 id="conclusion">Conclusion</h2>
          <p>
            Mental clarity isn&rsquo;t something you find by trying harder to think clearly. It&rsquo;s what&rsquo;s left when you stop carrying everything in your head.
          </p>
          <p>
            Offload it. Give each open loop a plan. Then return, gently and repeatedly, to the one thing in front of you. Your mind will feel lighter not because life became simpler, but because you stopped asking it to hold everything at once.
          </p>

          <div class="brand-reset-box">
            <h3>Ready to Clear Mental Clutter?</h3>
            <p>
              If you&rsquo;d like guided support, join our free Clarity Reset Workshop for a calm, structured way to clear mental clutter.
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 1.25rem;">
              <NuxtLink to="/#reset" class="cta-btn">Reserve your free seat →</NuxtLink>
              <NuxtLink to="/programmes/clear-mind-life-clarity" class="cta-btn-outline">Explore Mental Clarity Coaching</NuxtLink>
            </div>
          </div>

          <p class="editorial-disclaimer">
            The Narayan Presence offers coaching and reflective practice. It is not a substitute for therapy or medical care.
          </p>
        </article>

        <!-- Sidebar -->
        <aside class="article-sidebar">
          <div class="sidebar-card">
            <h4>In This Guide</h4>
            <ul class="toc-list">
              <li><a href="#introduction">1. Introduction</a></li>
              <li><a href="#why-overwhelmed">2. Why Your Mind Feels Overwhelmed</a></li>
              <li><a href="#signs-overloaded">3. Signs of Mental Overload</a></li>
              <li><a href="#five-minute-reset">4. The 5-Minute Reset</a></li>
              <li><a href="#offload-plan-return">5. Offload, Plan, Return Method</a></li>
              <li><a href="#clear-and-focus">6. Clear Your Mind &amp; Focus</a></li>
              <li><a href="#unwanted-thoughts">7. Unwanted Thoughts &amp; Overthinking</a></li>
              <li><a href="#after-hard-season">8. Clarity After a Hard Season</a></li>
              <li><a href="#common-mistakes">9. Common Mistakes</a></li>
              <li><a href="#faq">10. Frequently Asked Questions</a></li>
              <li><a href="#conclusion">11. Conclusion</a></li>
            </ul>
          </div>

          <div class="sidebar-card sidebar-cta">
            <span class="sidebar-badge">GUIDED SUPPORT</span>
            <h4>Clear Mind &amp; Life Clarity</h4>
            <p>A structured programme for people whose minds will not switch off and whose decisions stay pending.</p>
            <NuxtLink to="/programmes/clear-mind-life-clarity" class="cta-btn full-w">View Programme →</NuxtLink>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const openFaq = ref<number | null>(0)
const toggleFaq = (idx: number) => {
  openFaq.value = openFaq.value === idx ? null : idx
}

const faqs = [
  {
    q: 'How do I find mental clarity quickly?',
    a: 'Write down everything on your mind, pick one thing you can do in the next 30 minutes, and do only that. Lowering the load quickly makes space to think.'
  },
  {
    q: 'Why does my brain feel overwhelmed?',
    a: 'Usually because it’s holding too many unfinished tasks, decisions and worries at once. Working memory has a small capacity, and open loops keep using it.'
  },
  {
    q: 'How do you deal with mental overload?',
    a: 'Offload everything onto paper, give each item a specific next step and time, and release what you can’t control. Then focus on one task at a time.'
  },
  {
    q: 'How can I clear my mind of unwanted thoughts?',
    a: 'Rather than forcing thoughts away, note them, schedule a time to think about them if needed, and gently bring your attention back to what you’re doing.'
  },
  {
    q: 'How do I get mental clarity and focus at work?',
    a: 'Work on one task at a time in focused blocks, silence notifications, and plan your day’s priorities before opening email.'
  },
  {
    q: 'Is feeling mentally overwhelmed a sign of a mental health problem?',
    a: 'Occasional overwhelm is a normal response to too much on your plate. If it’s constant, or comes with low mood, anxiety or sleep problems, speak to a mental health professional.'
  }
]

const siteUrl = 'https://digitalcoach.narayanpresence.com'
const pageUrl = `${siteUrl}/blog/how-to-find-mental-clarity-when-your-mind-feels-overwhelmed`

useSeoMeta({
  title: 'How to Find Mental Clarity When Your Mind Feels Overwhelmed',
  description: 'Why your brain feels overloaded, a 5-minute reset for overwhelm, and the research-backed Offload, Plan, Return method to get mental clarity back.',
  ogTitle: 'How to Find Mental Clarity When Your Mind Feels Overwhelmed',
  ogDescription: 'Why your brain feels overloaded, a 5-minute reset for overwhelm, and the research-backed Offload, Plan, Return method to get mental clarity back.',
  ogType: 'article',
  ogUrl: pageUrl,
  twitterCard: 'summary_large_image'
})

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: 'How to Find Mental Clarity When Your Mind Feels Overwhelmed',
        description: 'Why your brain feels overloaded, a 5-minute reset for overwhelm, and the research-backed Offload, Plan, Return method to get mental clarity back.',
        author: {
          '@type': 'Person',
          name: 'Ranu Patel',
          url: `${siteUrl}/about`
        },
        publisher: {
          '@type': 'Organization',
          name: 'The Narayan Presence',
          url: siteUrl
        },
        datePublished: '2026-12-31',
        dateModified: '2026-12-31',
        keywords: 'how to find mental clarity, how to get mental clarity, mental overload, overwhelm, focus, overthinking, mindfulness',
        articleSection: 'Mental Clarity',
        mainEntityOfPage: pageUrl
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog & Insights', item: `${siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: 'How to Find Mental Clarity When Your Mind Feels Overwhelmed', item: pageUrl }
        ]
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })
    }
  ]
})
</script>

<style scoped>
.narayan-subpage {
  background: #0F1233;
  color: #EAE2D4;
  min-height: 100vh;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 32px);
}
.subpage-hero {
  padding: 8rem 0 3.5rem;
  background: linear-gradient(180deg, #171B48 0%, #0F1233 100%);
  border-bottom: 1px solid rgba(217, 170, 85, 0.16);
}
.badge-pill {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  border: 1px solid;
  margin: 1rem 0 1.25rem;
}
.subpage-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2rem, 4.2vw, 3.35rem);
  line-height: 1.15;
  color: #FFFFFF;
  max-width: 22ch;
  margin: 0 0 1.2rem;
}
.text-gold {
  color: #F8D78B;
}
.subpage-subtitle {
  font-size: clamp(1.05rem, 1.6vw, 1.22rem);
  line-height: 1.65;
  color: rgba(234, 226, 212, 0.88);
  max-width: 65ch;
  margin: 0 0 2rem;
}
.article-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(217, 170, 85, 0.18);
}
.author-chip {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}
.author-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #D9AA55;
}
.author-chip strong {
  display: block;
  color: #FFFFFF;
  font-size: 0.98rem;
}
.author-chip span {
  font-size: 0.85rem;
  color: rgba(234, 226, 212, 0.72);
}
.meta-stats {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.92rem;
  color: #D9AA55;
}
.subpage-body {
  padding: 3.5rem 0 5rem;
}
.article-layout-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 3rem;
  align-items: start;
}
.article-main {
  font-size: 1.08rem;
  line-height: 1.8;
  color: rgba(234, 226, 212, 0.92);
}
.article-hero-image-wrap {
  margin-bottom: 2.25rem;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(217, 170, 85, 0.35);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.4);
}
.article-hero-image {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}
.lead-paragraph {
  font-size: 1.2rem;
  line-height: 1.75;
  color: #FFFFFF;
  margin-bottom: 1.5rem;
}
.article-main h2 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(1.55rem, 2.5vw, 2.05rem);
  color: #F8D78B;
  margin: 2.75rem 0 1.15rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(217, 170, 85, 0.2);
}
.article-main h3 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.32rem;
  color: #FFFFFF;
  margin: 2rem 0 0.85rem;
}
.article-main p {
  margin-bottom: 1.3rem;
}
.int-link {
  color: #F8D78B;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.brand-list,
.brand-numbered-list {
  margin: 0.75rem 0 1.65rem;
  padding-left: 1.4rem;
}
.brand-list li,
.brand-numbered-list li {
  margin-bottom: 0.75rem;
}
.brand-table-wrap {
  overflow-x: auto;
  margin: 1.5rem 0 2rem;
  border-radius: 14px;
  border: 1px solid rgba(217, 170, 85, 0.28);
  background: #171B48;
}
.brand-plan-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.96rem;
}
.brand-plan-table th {
  background: rgba(217, 170, 85, 0.14);
  color: #F8D78B;
  font-weight: 700;
  padding: 0.95rem 1.1rem;
  border-bottom: 1px solid rgba(217, 170, 85, 0.25);
}
.brand-plan-table td {
  padding: 0.95rem 1.1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  vertical-align: top;
}
.brand-plan-table tr:last-child td {
  border-bottom: none;
}
.brand-phase-box {
  background: linear-gradient(145deg, #171B48 0%, #12163D 100%);
  border: 1px solid rgba(217, 170, 85, 0.3);
  border-radius: 16px;
  padding: 1.75rem 1.85rem;
  margin: 2rem 0;
}
.brand-phase-box h3 {
  margin-top: 0;
  color: #F8D78B;
}
.brand-faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin: 1.5rem 0 2.5rem;
}
.brand-faq-item {
  background: #171B48;
  border: 1px solid rgba(217, 170, 85, 0.22);
  border-radius: 12px;
  overflow: hidden;
}
.brand-faq-q {
  width: 100%;
  background: transparent;
  border: none;
  color: #FFFFFF;
  font-size: 1.04rem;
  font-weight: 600;
  text-align: left;
  padding: 1.1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  cursor: pointer;
}
.faq-icon {
  color: #F8D78B;
  font-size: 1.35rem;
  line-height: 1;
}
.brand-faq-a {
  padding: 0 1.25rem 1.15rem;
  color: rgba(234, 226, 212, 0.88);
  font-size: 0.98rem;
  line-height: 1.7;
}
.brand-faq-a p {
  margin: 0;
}
.brand-reset-box {
  background: linear-gradient(145deg, #1B2056 0%, #141842 100%);
  border: 1px solid rgba(217, 170, 85, 0.45);
  border-radius: 18px;
  padding: 2.2rem;
  margin: 2.5rem 0 1.75rem;
}
.brand-reset-box h3 {
  margin-top: 0;
  color: #F8D78B;
  font-size: 1.5rem;
}
.cta-btn {
  display: inline-block;
  background: linear-gradient(135deg, #F8D78B 0%, #D9AA55 100%);
  color: #0F1233;
  font-weight: 700;
  font-size: 0.96rem;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  text-decoration: none;
}
.cta-btn.full-w {
  display: block;
  text-align: center;
  width: 100%;
}
.cta-btn-outline {
  display: inline-block;
  border: 1px solid rgba(248, 215, 139, 0.55);
  color: #F8D78B;
  font-weight: 600;
  font-size: 0.96rem;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  text-decoration: none;
}
.editorial-disclaimer {
  font-size: 0.9rem;
  color: rgba(234, 226, 212, 0.68);
  font-style: italic;
  border-top: 1px solid rgba(217, 170, 85, 0.16);
  padding-top: 1.25rem;
  margin-top: 2rem;
}
.article-sidebar {
  position: sticky;
  top: 6rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.sidebar-card {
  background: #171B48;
  border: 1px solid rgba(217, 170, 85, 0.22);
  border-radius: 16px;
  padding: 1.5rem;
}
.sidebar-card h4 {
  font-family: 'Playfair Display', Georgia, serif;
  color: #F8D78B;
  font-size: 1.15rem;
  margin: 0 0 1rem;
}
.toc-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.toc-list a {
  color: rgba(234, 226, 212, 0.85);
  text-decoration: none;
  font-size: 0.93rem;
}
.toc-list a:hover {
  color: #F8D78B;
}
.sidebar-cta {
  background: linear-gradient(155deg, #1B2056 0%, #131740 100%);
  border-color: rgba(217, 170, 85, 0.4);
}
.sidebar-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #D9AA55;
  margin-bottom: 0.5rem;
}
.sidebar-cta p {
  font-size: 0.94rem;
  line-height: 1.6;
  color: rgba(234, 226, 212, 0.85);
  margin: 0 0 1.25rem;
}
</style>
