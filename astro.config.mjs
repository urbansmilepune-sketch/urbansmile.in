// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://urbansmile.in',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Vercel passes the real host in x-forwarded-* headers. Astro only trusts them for these domains;
  // without this list the booking API sees an http:// URL and rejects the form POST as cross-site (403).
  security: {
    allowedDomains: [
      { hostname: 'urbansmile.in', protocol: 'https' },
      { hostname: 'www.urbansmile.in', protocol: 'https' },
      { hostname: '**.vercel.app', protocol: 'https' },
    ],
  },
  adapter: vercel({ webAnalytics: { enabled: false } }),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you') && !page.includes('/404'),
    }),
  ],
  // Old URLs that now point at one page each. These become permanent (301/308) redirects on Vercel,
  // so any Google ranking the old URL had passes to the new one.
  redirects: {
    '/basal-implants-pune': { status: 301, destination: '/dental-implants/basal-implants' },
    '/teeth-in-3-days': { status: 301, destination: '/dental-implants/3-day-implants' },
    '/blog/test-blog-post': { status: 301, destination: '/blog' },
    '/patient-stories/full-mouth-dental-implants-pune-63-year-patient-case': {
      status: 301,
      destination: '/patient-stories/full-mouth-implant-deepak-gokhale-thane',
    },
    '/patient-stories/full-mouth-dental-implants-pune-66-year-patient-case': {
      status: 301,
      destination: '/patient-stories/full-mouth-implant-madanlal-pardesi-pune',
    },
    '/book-appointment': { status: 301, destination: '/book' },
    '/appointment': { status: 301, destination: '/book' },
    // Old URLs from the previous site that Google still crawls (Search Console 404 report, Dec 2026).
    '/best-dental-clinic-in-wakad': { status: 301, destination: '/dentist-in-wakad-pune' },
    '/about-doctor': { status: 301, destination: '/about' },
    '/dental-implants/cost': { status: 301, destination: '/dental-implants' },
    '/senior-patient-implants': { status: 301, destination: '/blog/dental-implants-for-seniors' },
    '/blogs-2': { status: 301, destination: '/blog' },
    '/root-canal-treatment-in-hinjewadi': { status: 301, destination: '/root-canal' },
    '/blog/best-dentist-near-pune-pcmc-hinjewadi': { status: 301, destination: '/dentist-in-hinjewadi-pune' },
    '/patient-stories/female-patient-dental-implants': { status: 301, destination: '/patient-stories' },
    '/patient-stories/full-mouth-dental-implants-pune': { status: 301, destination: '/dental-implants/full-mouth' },
    '/patient-stories/no-teeth-dental-implants': { status: 301, destination: '/dental-implants/full-mouth' },
    '/patient-stories/teeth-in-3-days-pune': { status: 301, destination: '/dental-implants/3-day-implants' },
    '/patient-stories/senior-patient-dental-implants': { status: 301, destination: '/blog/dental-implants-for-seniors' },
  },
});
