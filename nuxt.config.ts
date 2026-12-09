const rawBase = process.env.NUXT_APP_BASE_URL || '/'
const baseURL = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
const basePath = baseURL.replace(/\/+$/, '') // '' at the domain root, '/portfolio' on project pages
// Set NUXT_PUBLIC_SITE_URL to the deployed origin (e.g. https://hossammahoud5511.github.io/portfolio)
// to make og:image absolute. WhatsApp and LinkedIn need an absolute URL to build a preview card.
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '')

const asset = (file: string) => `${basePath}/${file}`
const absolute = (file: string) =>
  !siteUrl ? asset(file) : basePath && siteUrl.endsWith(basePath) ? `${siteUrl}/${file}` : `${siteUrl}${asset(file)}`

const title = 'Hossam Mahmoud — Frontend Developer (Vue & Nuxt)'
const description =
  'Frontend developer with 5+ years of JavaScript and 3+ years building Vue and Nuxt applications for banking, e-commerce and medical companies. Based in Egypt.'
const ogImage = absolute('og-image.png')

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  app: {
    baseURL,
    head: {
      title,
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: ogImage },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: ogImage }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: asset('favicon.svg') },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: asset('favicon-32.png') },
        { rel: 'apple-touch-icon', sizes: '180x180', href: asset('apple-touch-icon.png') },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400&display=swap' }
      ]
    }
  }
})
