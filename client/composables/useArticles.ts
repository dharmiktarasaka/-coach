import { computed } from 'vue'

export interface ArticleSection {
  heading?: string
  content: string
}

export interface Article {
  slug: string
  url?: string
  cat: string
  tag: string
  title: string
  desc: string
  readTime: string
  image: string
  color: string
  bg: string
  border: string
  publishedAt?: string
  author?: {
    name: string
    role: string
    avatar: string
  }
  content?: string
  sections?: ArticleSection[]
  keyTakeaways?: string[]
}

export const initialArticles: Article[] = [
  {
    slug: 'can-ai-replace-human-coaches-in-2026',
    url: '/blog/can-ai-replace-human-coaches-in-2026',
    cat: 'COACHING & AI',
    tag: 'coaching',
    title: 'Can AI Replace Human Coaches in 2026? The Truth About the Future of Coaching',
    desc: 'An in-depth perspective on the real impact of artificial intelligence on coaching, what algorithms cannot replicate, and why deep human presence matters more than ever.',
    readTime: '5 min read',
    image: '/images/blog/can-ai-replace-human-coaches-2026.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-11-24',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why AI accelerates information delivery, intake synthesis, and structure, but cannot replicate intuitive human holding.',
      'The difference between transactional problem-solving and transformative presence.',
      'How coaches who anchor in emotional safety and authentic connection will command unprecedented trust in 2026.'
    ],
    sections: [
      {
        heading: '1. The Rapid Rise of AI in the Coaching Landscape',
        content: ''
      },
      {
        heading: '2. What AI Does Exceptionally Well',
        content: ''
      },
      {
        heading: '3. What Algorithms Can Never Replace: Human Presence & Somatic Safety',
        content: ''
      },
      {
        heading: '4. The Truth About the Future: How Modern Coaches Thrive in 2026',
        content: ''
      }
    ]
  },
  {
    slug: '10-skills-you-need-to-succeed-in-an-ai-driven-world',
    url: '/blog/10-skills-you-need-to-succeed-in-an-ai-driven-world',
    cat: 'FUTURE & MASTERY',
    tag: 'mind',
    title: '10 Skills You Need to Succeed in an AI-Driven World',
    desc: 'The skills AI can\'t replace, backed by WEF, PwC and MIT research, with a weekly practice for each. Build future-proof human and cognitive skills for the AI era.',
    readTime: '8 min read',
    image: '/images/blog/10-skills-you-need-to-succeed-in-an-ai-driven-world.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-11-25',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'The shifting value from answers to question framing in an automated landscape.',
      'Somatic awareness, emotional resonance, and contextual judgment as irreplaceable human anchors.',
      'How to build cognitive sovereignty and deep focus amid continuous algorithmic noise.'
    ]
  },
  {
    slug: 'how-to-reinvent-yourself-in-2027',
    url: '/blog/how-to-reinvent-yourself-in-2027',
    cat: 'PERSONAL GROWTH',
    tag: 'mind',
    title: 'How to Reinvent Yourself in 2027: A Complete Personal Growth Guide',
    desc: 'A comprehensive, step-by-step roadmap to reset your habits, clarify your sovereign identity, and build unshakeable momentum for 2027 and beyond.',
    readTime: '9 min read',
    image: '/images/blog/how-to-reinvent-yourself-in-2027.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-11-26',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why true reinvention begins with somatic honesty and unlearning old subconscious scripts.',
      'The 5-stage transformation framework to bridge who you were with who you choose to become.',
      'How daily cadence and intentional pauses protect your growth from burnout.'
    ]
  },
  {
    slug: 'why-traditional-goal-setting-doesnt-work',
    url: '/blog/why-traditional-goal-setting-doesnt-work',
    cat: 'MINDFULNESS & CLARITY',
    tag: 'mind',
    title: "Why Traditional Goal Setting Doesn't Work (And What to Do Instead)",
    desc: 'Why rigid SMART goals create psychological friction and burnout, and how intuitive, somatic identity architecture transforms your intentions into sustainable execution.',
    readTime: '7 min read',
    image: '/images/blog/why-traditional-goal-setting-doesnt-work.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-11-30',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'The neurological flaw of traditional outcome-based goal setting and why willpower depletes.',
      'How somatic alignment bridges the divide between intellectual ambition and nervous system safety.',
      'The 4-step Sovereign Rhythm Framework to replace rigid targets with fluid, compounding daily momentum.'
    ]
  },
  {
    slug: 'the-future-of-life-coaching-7-trends-changing-personal-development',
    url: '/blog/the-future-of-life-coaching-7-trends-changing-personal-development',
    cat: 'COACHING & FUTURE',
    tag: 'coaching',
    title: 'The Future of Life Coaching: 7 Trends Changing Personal Development',
    desc: 'Coaching hit $5.34bn and 80% still want it human-led. 7 trends shaping life coaching worldwide and in India, and what they mean for you.',
    readTime: '9 min read',
    image: '/images/blog/the-future-of-life-coaching-7-trends-changing-personal-development.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-01',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why AI is replacing generic advice-giving while elevating human presence and somatic safety.',
      'How nervous system regulation and agile 2-to-6 week sprints are replacing rigid 12-month resolutions.',
      'The convergence of contemplative wisdom, behavioral science, and ethics-first coaching standards.'
    ]
  },
  {
    slug: 'how-to-build-self-confidence-when-you-feel-stuck-in-life',
    url: '/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life',
    cat: 'MINDFULNESS & CLARITY',
    tag: 'mind',
    title: 'How to Build Self-Confidence When You Feel Stuck in Life',
    desc: 'Confidence follows action, not the other way around. Learn the 6-step Evidence Loop based on Bandura\'s self-efficacy research to rebuild confidence when you feel stuck.',
    readTime: '9 min read',
    image: '/images/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-03',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why positive affirmations and power posing fall short, and how Bandura\'s self-efficacy research works instead.',
      'The 5 kinds of stuck (overload, uncertainty, fear, languishing, and low-mood) and how to name yours.',
      'The 6-step Evidence Loop and 7-day reset to build real confidence through small, kept promises.'
    ]
  },
  {
    slug: 'emotional-intelligence-vs-iq-which-matters-more-for-success',
    url: '/blog/emotional-intelligence-vs-iq-which-matters-more-for-success',
    cat: 'EMOTIONAL MASTERY',
    tag: 'mind',
    title: 'Emotional Intelligence vs IQ: Which Matters More for Success?',
    desc: 'Emotional intelligence vs IQ: discover which matters more for career growth, leadership, and personal fulfilment, plus 5 daily habits to build EQ.',
    readTime: '8 min read',
    image: '/images/blog/emotional-intelligence-vs-iq-which-matters-more-for-success.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-07',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why IQ acts as a threshold baseline while EQ becomes the key differentiator for leadership and resilience.',
      'The 4 pillars of Emotional Intelligence: self-awareness, self-regulation, empathy, and relationship management.',
      '5 daily practices to train EQ at any age—especially in an AI-accelerated workplace.'
    ]
  },
  {
    slug: 'how-to-stop-overthinking-and-take-control-of-your-life',
    url: '/blog/how-to-stop-overthinking-and-take-control-of-your-life',
    cat: 'MINDFULNESS & CLARITY',
    tag: 'mind',
    title: 'Why Do I Overthink So Much? How to Take Back Control of Your Life',
    desc: 'Why your mind keeps looping, how to tell overthinking from helpful thinking, and the 3-step Distance, Defer, Do method to stop overthinking and take back control.',
    readTime: '9 min read',
    image: '/images/blog/how-to-stop-overthinking-and-take-control-of-your-life.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-10',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why rumination disguises itself as problem-solving and the 3-time rule to spot mental loops.',
      'How Ethan Kross\'s distanced self-talk and worry postponement quiet anxious thoughts.',
      'The Distance, Defer, Do method plus a 3-column Control Audit to take back control.'
    ]
  },
  {
    slug: 'how-to-find-the-right-life-coach-in-2027',
    url: '/blog/how-to-find-the-right-life-coach-in-2027',
    cat: 'COACHING INSIGHTS',
    tag: 'coaching',
    title: 'How to Find the Right Life Coach in 2027',
    desc: 'How to find and choose a good life coach: coach vs therapist, credentials, fees in India, free options and the questions to ask before you commit.',
    readTime: '10 min read',
    image: '/images/blog/how-to-find-the-right-life-coach-in-2027.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-16',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'The Fit–Proof–Process–Boundaries check for evaluating any life coach in an unregulated field.',
      'How to decide between a life coach and an RCI-registered clinical psychologist or therapist.',
      'ICF ACC/PCC/MCC credential benchmarks, India fee ranges, red flags, and 12 discovery call questions.'
    ]
  },
  {
    slug: 'certified-life-coach-what-it-means-and-how-to-become-one-in-gota-ahmedabad-india',
    url: '/blog/certified-life-coach-what-it-means-and-how-to-become-one-in-gota-ahmedabad-india',
    cat: 'COACHING INSIGHTS',
    tag: 'coaching',
    title: 'Certified Life Coach: What It Means and How to Become One in Ahmedabad, Gujarat',
    desc: "What 'certified life coach' really means, the ICF path, certification costs in India, free starting points and how to choose a course in Ahmedabad (including Gota).",
    readTime: '10 min read',
    image: '/images/blog/certified-life-coach-what-it-means-and-how-to-become-one-in-gota-ahmedabad-india.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-17',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why India has no government licence for life coaches and the difference between a training certificate and an ICF credential.',
      'The 6-step ICF ACC path, realistic certification costs in India (₹70,000–₹2,50,000+), and free ways to start.',
      'How to evaluate accredited programmes and build a coaching practice from Gota, Ahmedabad or anywhere in Gujarat.'
    ]
  },
  {
    slug: 'why-accountability-is-the-missing-link-between-goals-and-success',
    url: '/blog/why-accountability-is-the-missing-link-between-goals-and-success',
    cat: 'PERSONAL GROWTH',
    tag: 'goals',
    title: 'Why Accountability Is the Missing Link Between Goals and Success',
    desc: 'What accountability really means, what research shows, and how to use an accountability partner, coach or self-accountability to reach your goals.',
    readTime: '11 min read',
    image: '/images/blog/why-accountability-is-the-missing-link-between-goals-and-success.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-18',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why responsibility looks forward, accountability looks back to move forward better, and blame only looks back.',
      'What research (Gail Matthews, Harkin et al. 2016, Gollwitzer 2009) shows about tracking, reporting progress, and avoiding premature goal announcements.',
      'How to use an accountability partner, coach, app, or weekly self-accountability practice without shame.'
    ]
  },
  {
    slug: 'overthinking-coach-in-indore-how-to-stop-overthinking-and-regain-mental-clarity',
    url: '/blog/overthinking-coach-in-indore-how-to-stop-overthinking-and-regain-mental-clarity',
    cat: 'MENTAL CLARITY',
    tag: 'overthinking',
    title: 'Overthinking Coach in Indore: How to Stop Overthinking and Regain Mental Clarity',
    desc: 'Online overthinking coaching for Indore in Hindi or English. 10 practical ways to stop overthinking and a simple weekly reset to get mental clarity back.',
    readTime: '11 min read',
    image: '/images/blog/overthinking-coach-in-indore-how-to-stop-overthinking-and-regain-mental-clarity.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-23',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why overthinking is repetitive negative thinking (worry + rumination) and the 3 shifts that break the loop.',
      '10 practical ways to stop overthinking, including night-time routines and a 5-step weekly mental clarity reset.',
      'How online overthinking coaching in Hindi or English supports clients in Indore, plus when to choose therapy.'
    ]
  },
  {
    slug: 'how-to-find-mental-clarity-when-your-mind-feels-overwhelmed',
    url: '/blog/how-to-find-mental-clarity-when-your-mind-feels-overwhelmed',
    cat: 'MENTAL CLARITY',
    tag: 'clarity',
    title: 'How to Find Mental Clarity When Your Mind Feels Overwhelmed',
    desc: 'Why your brain feels overloaded, a 5-minute reset for overwhelm, and the research-backed Offload, Plan, Return method to get mental clarity back.',
    readTime: '9 min read',
    image: '/images/blog/how-to-find-mental-clarity-when-your-mind-feels-overwhelmed.jpg',
    color: '#D9AA55',
    bg: 'rgba(217, 170, 85, 0.16)',
    border: 'rgba(217, 170, 85, 0.4)',
    publishedAt: '2026-12-31',
    author: {
      name: 'Ranu Patel',
      role: 'Life Transformation Coach & Healer',
      avatar: '/ranu.webp'
    },
    keyTakeaways: [
      'Why working memory limits, unfinished tasks, and thought suppression drive mental overwhelm.',
      'A practical 5-minute reset to lower mental load quickly.',
      'The research-backed Offload, Plan, Return method and Act/Decide/Release sorting table.'
    ]
  }
]

export const useArticles = () => {
  // Use Nuxt SSR-safe useState with initial articles
  const articlesState = useState<Article[]>('global_articles_list', () => [...initialArticles])

  const getArticle = (slug: string) => {
    if (!articlesState.value || !Array.isArray(articlesState.value)) return undefined
    return articlesState.value.find(a => a && a.slug === slug)
  }

  const setArticles = (newArticles: Article[]) => {
    articlesState.value = Array.isArray(newArticles) ? newArticles : []
  }

  const addArticle = (article: Article) => {
    if (!article || !article.slug) return
    if (!Array.isArray(articlesState.value)) {
      articlesState.value = []
    }
    const existingIndex = articlesState.value.findIndex(a => a && a.slug === article.slug)
    if (existingIndex >= 0) {
      articlesState.value[existingIndex] = article
    } else {
      articlesState.value.push(article)
    }
  }

  return {
    articles: computed(() => articlesState.value || []),
    getArticle,
    setArticles,
    addArticle
  }
}
