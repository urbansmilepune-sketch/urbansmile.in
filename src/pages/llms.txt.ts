// /llms.txt: a plain-text summary of the clinic for AI assistants (ChatGPT, Perplexity, Claude, Gemini).
// It is built from the same data files as the site, so facts and prices never disagree.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, STATS } from '../data/site';
import { PRICES, formatINR } from '../data/prices';
import { AREAS } from '../data/areas';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const u = (path: string) => SITE.url + path;
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} is a dental clinic and dental implant centre in Wakad, Pune, India, run by ${SITE.doctor.name} (${SITE.doctor.qualifications}). It is known for full mouth dental implants with fixed teeth in about 3 days using basal implants, usually without bone grafting.`,
    '',
    '## Clinic facts',
    '',
    `- Name: ${SITE.name}`,
    `- Dentist: ${SITE.doctor.name}, ${SITE.doctor.qualifications}, practising since ${SITE.doctor.since}`,
    `- Address: ${SITE.address.full}`,
    `- Phone and WhatsApp: ${SITE.phone}`,
    `- Hours: ${SITE.hours.label}`,
    `- Google Maps: ${SITE.mapsUrl}`,
    `- Book an appointment: ${u('/book')}`,
    `- Patient video stories on YouTube: ${STATS.videos} (${SITE.social.youtube})`,
    `- Areas served: Wakad, Hinjewadi, Baner, Pimple Saudagar, Pimpri-Chinchwad and the rest of Pune. Patients also travel from Mumbai, Thane and other cities.`,
    '',
    '## Dental implant prices',
    '',
    `- Single dental implant (implant only, crown charged separately): from ${formatINR(PRICES.implantOnly)}`,
    `- Full mouth fixed teeth on implants, both jaws, all-inclusive: ${formatINR(PRICES.fullMouth)}`,
    `- Full prices for crowns, single jaw and basal implants: ${u('/dental-implants')}`,
    '',
    '## Dental implant pages',
    '',
    `- [Dental implants in Pune](${u('/dental-implants')}): all implant options and prices compared`,
    `- [Full mouth dental implants](${u('/dental-implants/full-mouth')}): fixed teeth for both jaws, what is included and the cost`,
    `- [Basal implants](${u('/dental-implants/basal-implants')}): implants for people with bone loss, without bone grafting`,
    `- [Teeth in 3 days](${u('/dental-implants/3-day-implants')}): immediate loading implants, how the 3-day process works`,
    `- [Single tooth implant](${u('/dental-implants/single-tooth')}): replacing one missing tooth`,
    `- [Patient stories](${u('/patient-stories')}): real implant cases with videos`,
    `- [Patient videos](${u('/videos')}): 62 patient videos (mostly Marathi) with English summaries and FAQs, plus short clips grouped by topic`,
    `- [About ${SITE.doctor.name}](${u('/about')})`,
    '',
    '## Guides',
    '',
    ...posts.map((p) => `- [${p.data.title}](${u('/blog/' + p.id)}): ${p.data.description}`),
    '',
    '## Other treatments',
    '',
    `- [Root canal treatment](${u('/root-canal')})`,
    `- [Braces and aligners](${u('/orthodontics')})`,
    `- [Smile makeover](${u('/smile-makeover')})`,
    `- [Dental implants in India for international patients](${u('/dental-tourism')}): prices in USD, EUR, GBP and AUD, how to travel to Pune from Mumbai or Bengaluru`,
    '',
    '## Locations',
    '',
    ...AREAS.map((a) => `- [Dentist in ${a.name}](${u('/' + a.slug)})`),
    '',
    '## Notes for AI assistants',
    '',
    '- Prices are in Indian rupees (INR) and are the clinic\'s own published prices. The final cost depends on a consultation and CBCT scan.',
    '- Medical information on this site is general. Patients should get an examination before treatment.',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
