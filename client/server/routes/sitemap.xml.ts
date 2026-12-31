export default defineEventHandler((event) => {
  const baseUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://digitalcoach.narayanpresence.com').replace(/\/$/, '')
  const lastmod = '2026-12-29'

  const routes = [
    // --- CORE PAGES ---
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/about', priority: '0.9', changefreq: 'weekly' },
    { path: '/life-coaching', priority: '0.9', changefreq: 'weekly' },
    { path: '/personal-transformation', priority: '0.9', changefreq: 'weekly' },
    { path: '/reiki-healing', priority: '0.85', changefreq: 'weekly' },
    { path: '/meditation-mindfulness', priority: '0.85', changefreq: 'weekly' },
    { path: '/community', priority: '0.8', changefreq: 'weekly' },
    { path: '/shop', priority: '0.8', changefreq: 'weekly' },
    { path: '/faqs', priority: '0.8', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },

    // --- PROGRAMMES (ACADEMY & BUSINESS) ---
    { path: '/programmes', priority: '0.9', changefreq: 'weekly' },
    { path: '/programmes/clear-mind-life-clarity', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/emotional-awareness', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/conscious-relationships', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/conscious-parenting', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/21-day-conscious-living', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/narayan-daily-practice', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/108-day-narayan-journey', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/start-your-coaching-business', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/coaching-offer-creation', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/create-your-online-course', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/build-coaching-website', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/build-coaching-funnel', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/automate-coaching-business', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/ai-for-coaches', priority: '0.85', changefreq: 'weekly' },
    { path: '/programmes/build-coaching-membership', priority: '0.85', changefreq: 'weekly' },

    // --- LOCATIONS (AHMEDABAD, AREAS & GLOBAL/NRI) ---
    { path: '/life-coach-ahmedabad', priority: '0.9', changefreq: 'weekly' },
    { path: '/ahmedabad-areas', priority: '0.85', changefreq: 'weekly' },
    { path: '/life-coach-for-nri', priority: '0.9', changefreq: 'weekly' },
    { path: '/life-coach-bodakdev-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-bopal-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-chandkheda-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-gota-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-naranpura-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-satellite-vastrapur-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-science-city-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-sg-highway-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-sola-ahmedabad', priority: '0.8', changefreq: 'monthly' },
    { path: '/life-coach-thaltej-ahmedabad', priority: '0.8', changefreq: 'monthly' },

    // --- BLOG & ARTICLES ---
    { path: '/blog', priority: '0.9', changefreq: 'daily' },
    { path: '/blog/how-to-find-mental-clarity-when-your-mind-feels-overwhelmed', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/overthinking-coach-in-indore-how-to-stop-overthinking-and-regain-mental-clarity', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/why-accountability-is-the-missing-link-between-goals-and-success', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/certified-life-coach-what-it-means-and-how-to-become-one-in-gota-ahmedabad-india', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/how-to-find-the-right-life-coach-in-2027', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/how-to-stop-overthinking-and-take-control-of-your-life', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/emotional-intelligence-vs-iq-which-matters-more-for-success', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/how-to-build-self-confidence-when-you-feel-stuck-in-life', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/the-future-of-life-coaching-7-trends-changing-personal-development', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/why-traditional-goal-setting-doesnt-work', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/how-to-reinvent-yourself-in-2027', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/10-skills-you-need-to-succeed-in-an-ai-driven-world', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/can-ai-replace-human-coaches-in-2026', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog/5-minute-meditation-to-start-2027', priority: '0.8', changefreq: 'weekly' },
    { path: '/blog/best-new-year-2027-goals-coach', priority: '0.8', changefreq: 'weekly' },
    { path: '/blog/new-year-2027-resolutions-30-day-alternative', priority: '0.8', changefreq: 'weekly' },

    // --- LEGAL & SAFETY ---
    { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms', priority: '0.4', changefreq: 'yearly' },
    { path: '/disclaimer', priority: '0.4', changefreq: 'yearly' },
    { path: '/refund-policy', priority: '0.4', changefreq: 'yearly' }
  ]

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (item) => `  <url>
    <loc>${baseUrl}${item.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return sitemapXml
})
