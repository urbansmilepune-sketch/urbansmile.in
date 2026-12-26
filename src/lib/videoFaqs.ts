// FAQs for a video watch page, built from the video's own facts and the clinic's data files,
// so prices and contact details never disagree with the rest of the site.
import { SITE } from '../data/site';
import { PRICES, formatINR } from '../data/prices';
import type { ClinicVideo } from '../data/videos';

export function videoFaqs(v: ClinicVideo): { q: string; a: string }[] {
  const faqs: { q: string; a: string }[] = [];
  const who = v.age ? `the ${v.age}-year-old patient in this video` : 'the patient in this video';
  if (v.days && v.treatment.startsWith('/dental-implants')) {
    faqs.push({
      q: `How long did ${who} take to get fixed teeth?`,
      a: `${v.days} days, as the video says. Most patients in our videos get fixed teeth in 3 to 5 days. Your own timeline depends on your bone, your general health and what the CBCT scan shows, so ${SITE.doctor.name} confirms it at your consultation.`,
    });
  }
  if (v.age && v.treatment.startsWith('/dental-implants')) {
    faqs.push({
      q: `Can someone aged ${v.age} get dental implants?`,
      a: `Age alone does not rule out dental implants. What matters is your general health, your bone and conditions such as diabetes or blood thinners, which are checked before treatment. Many of our patients are in their 60s and 70s.`,
    });
  }
  if (v.from) {
    const place = v.from.split(' (')[0];
    faqs.push({
      q: `Can I come from ${place} or another city for treatment?`,
      a: `Yes. The patient in this video travelled from ${v.from}. ${SITE.name} has one clinic, in Wakad, Pune. Call or WhatsApp ${SITE.phone} before you travel so the team can plan your visit dates.`,
    });
  }
  if (v.treatment === '/root-canal') {
    faqs.push({
      q: 'How much does root canal treatment cost at Urban Smile?',
      a: `Root canal treatment starts at ${formatINR(PRICES.rootCanal)}. The exact cost depends on the tooth and whether you need a crown, and is given after the check-up.`,
    });
  } else if (v.treatment === '/orthodontics') {
    faqs.push({
      q: 'How much do braces cost at Urban Smile?',
      a: `Metal braces start at ${formatINR(PRICES.metalBraces)} and ceramic braces at ${formatINR(PRICES.ceramicBraces)}. The exact cost and treatment time are given after the orthodontic check-up.`,
    });
  } else if (v.treatment === '/dental-implants/full-mouth' || v.treatment === '/dental-implants/3-day-implants' || v.treatment === '/dental-implants/basal-implants') {
    faqs.push({
      q: 'How much do full mouth dental implants cost at Urban Smile?',
      a: `Full mouth fixed teeth on implants for both jaws cost ${formatINR(PRICES.fullMouth)}, all-inclusive. One jaw costs ${formatINR(PRICES.singleJaw)}. Your exact plan and cost are given after the consultation and CBCT scan.`,
    });
  } else {
    faqs.push({
      q: 'How much does a dental implant cost at Urban Smile?',
      a: `A single implant starts at ${formatINR(PRICES.implantOnly)} (implant only; the crown is extra). Full mouth fixed teeth for both jaws cost ${formatINR(PRICES.fullMouth)}, all-inclusive. Your exact cost is given after the consultation.`,
    });
  }
  if (v.language) {
    faqs.push({
      q: 'What language is this video in?',
      a: `The video is in ${LANGUAGE_NAMES[v.language]}. This page gives a short English summary of what it covers.`,
    });
  }
  faqs.push(localFaq(v.treatment.startsWith('/dental-implants')));
  return faqs;
}

// Local question for people searching for a dentist or implants "near me" in Pune or PCMC.
export function localFaq(implants = true): { q: string; a: string } {
  return implants
    ? {
        q: 'Where can I get dental implants near me in Pune or Pimpri-Chinchwad?',
        a: `${SITE.name} is at ${SITE.address.full}. Wakad is in Pimpri-Chinchwad, about 5 minutes from Hinjewadi, 8 from Pimple Saudagar and 10 from Baner. Consultation, CBCT scan, implant surgery and fixed teeth are all done here by ${SITE.doctor.name}. Book at ${SITE.url}/book or call ${SITE.phone}.`,
      }
    : {
        q: 'Where is the clinic and how do I book?',
        a: `${SITE.name} is at ${SITE.address.full}, close to Hinjewadi, Pimple Saudagar, Baner and the rest of Pimpri-Chinchwad. It is open ${SITE.hours.label}. Book online at ${SITE.url}/book or call ${SITE.phone}.`,
      };
}

export const TREATMENT_NAMES: Record<string, string> = {
  '/dental-implants': 'Dental implants in Pune',
  '/dental-implants/full-mouth': 'Full mouth dental implants',
  '/dental-implants/basal-implants': 'Basal implants',
  '/dental-implants/3-day-implants': 'Teeth in 3 days',
  '/dental-implants/single-tooth': 'Single tooth implant',
  '/root-canal': 'Root canal treatment',
  '/orthodontics': 'Braces and aligners',
};

export const LANGUAGE_NAMES: Record<string, string> = { mr: 'Marathi', hi: 'Hindi', en: 'English' };
