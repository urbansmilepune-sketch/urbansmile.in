// Clinic YouTube videos that get their own watch page at /videos/<slug>.
// Facts here come only from each video's YouTube title and description. Do not add a patient's
// name, city, age or story unless the video itself says it and the patient agreed to share it.
//
// To make a page stronger later, paste a checked English summary of what is said in the video into
// `transcript` (one paragraph per string). Leave it out until Dr. Dighade has read it.

export interface ClinicVideo {
  id: string; // YouTube video ID
  slug: string;
  title: string; // English page title (H1)
  seoTitle: string; // <title>, under ~60 characters
  youtubeTitle: string; // the video's title on YouTube (Marathi), shown so people recognise it
  uploaded: string; // YouTube publish time (ISO)
  duration: string; // ISO 8601, e.g. PT8M57S
  language: 'mr' | 'hi' | 'en';
  age?: number;
  from?: string; // where the patient travelled from, only when the video says so
  days?: number; // days to fixed teeth, as the video title says
  treatment: '/dental-implants/full-mouth' | '/dental-implants' | '/dental-implants/3-day-implants' | '/dental-implants/basal-implants';
  summary: string; // 2–3 sentences, only what the title and description say
  points: string[]; // what the video covers, from its description
  transcript?: string[];
}

export const VIDEOS: ClinicVideo[] = [
  {
    id: 'mahz4prxLlk',
    seoTitle: 'New Teeth in 3 Days at 59: Patient Video | Urban Smile',
    slug: 'new-teeth-in-3-days-59-year-old-patient',
    title: 'Could Not Eat, New Teeth in 3 Days: A 59-Year-Old Patient’s Story',
    youtubeTitle: 'खाणं होत नव्हतं ३ दिवसांत नवे दात! ५9 वर्षांच्या रुग्णाची कमाल कहाणी',
    uploaded: '2025-10-11T06:48:34Z',
    duration: 'PT8M57S',
    language: 'mr',
    age: 59,
    days: 3,
    treatment: '/dental-implants/3-day-implants',
    summary:
      'A 59-year-old patient who could no longer eat properly talks, in Marathi, about getting new fixed teeth on dental implants in 3 days at Urban Smile, Wakad.',
    points: ['Why eating had become difficult', 'Getting fixed teeth on implants in 3 days', 'Life after the new teeth'],
  },
  {
    id: 'FE3o753KZ6E',
    seoTitle: 'New Teeth in 5 Days at 70: Implant Video | Urban Smile',
    slug: 'new-teeth-in-5-days-at-70',
    title: 'New Teeth in 5 Days at Age 70: Dental Implant Patient in Pune',
    youtubeTitle: '७० व्या वर्षी फक्त ५ दिवसांत नवीन दात | हसणे आता सोपे | Dental Implant Pune',
    uploaded: '2025-04-01T14:32:36Z',
    duration: 'PT8M36S',
    language: 'mr',
    age: 70,
    days: 5,
    treatment: '/dental-implants',
    summary:
      'A 70-year-old patient talks, in Marathi, about getting new teeth on dental implants in 5 days at Urban Smile, Wakad, and how much easier it now is to smile.',
    points: ['Dental implants at 70', 'New teeth in 5 days', 'Smiling with confidence again'],
  },
  {
    id: 'Kq2LgFDJufs',
    seoTitle: 'Dhule to Pune: Full Mouth Implants in 3 Days | Urban Smile',
    slug: 'dhule-to-pune-full-mouth-implants-3-days',
    title: 'From Dhule to Pune: Full Mouth Dental Implants in 3 Days',
    youtubeTitle: 'धुळेहून पुण्यात ३ दिवसांत संपूर्ण Dental Implants',
    uploaded: '2025-06-21T05:00:22Z',
    duration: 'PT9M31S',
    language: 'mr',
    from: 'Dhule',
    days: 3,
    treatment: '/dental-implants/full-mouth',
    summary:
      'A patient who travelled from Dhule to Pune talks, in Marathi, about getting full mouth dental implants with fixed teeth in 3 days at Urban Smile, Wakad.',
    points: ['Travelling from Dhule for treatment', 'Full mouth implants in 3 days', 'The result after treatment'],
  },
  {
    id: 'HCXoyefF4U4',
    seoTitle: 'Solapur Patient: Fixed Teeth in 3 Days | Urban Smile',
    slug: 'solapur-patient-full-mouth-implants-3-days',
    title: 'Solapur Patient Gets Permanent Fixed Teeth in 3 Days',
    youtubeTitle: 'फक्त ३ दिवसांत नवे कायमचे दात | सोलापूरच्या रुग्णाची यशोगाथा | Full Mouth Dental Implant',
    uploaded: '2026-08-05T13:12:59Z',
    duration: 'PT10M25S',
    language: 'mr',
    from: 'Solapur',
    days: 3,
    treatment: '/dental-implants/full-mouth',
    summary:
      'A patient from Solapur talks, in Marathi, about getting permanent fixed teeth with full mouth dental implants in 3 days at Urban Smile, Wakad. Treatment was planned after a consultation and CBCT scan.',
    points: ['Missing teeth and loose dentures', 'Consultation and CBCT scan before treatment', 'Fixed teeth with immediate loading in 3 days'],
  },
  {
    id: 'nJVAIJZE7cI',
    seoTitle: 'Full Mouth Implants at 67 in 4 Days | Urban Smile',
    slug: 'full-mouth-implants-at-67-in-4-days',
    title: 'A Beautiful Smile Again at 67: Full Mouth Implants in 4 Days',
    youtubeTitle: 'वयाच्या 67 व्या वर्षी पुन्हा सुंदर हास्य! फक्त 4 दिवसांत संपूर्ण दात Full Mouth Dental Implant',
    uploaded: '2026-12-07T12:30:27Z',
    duration: 'PT10M15S',
    language: 'mr',
    age: 67,
    days: 4,
    treatment: '/dental-implants/full-mouth',
    summary:
      'A 67-year-old patient talks, in Marathi, about getting a complete set of fixed teeth with full mouth dental implants in 4 days at Urban Smile, Wakad.',
    points: ['Full mouth implants at 67', 'A complete set of teeth in 4 days', 'Smiling again after treatment'],
  },
  {
    id: 'AY4GLphtE94',
    seoTitle: 'Kolhapur to Pune: Fixed Teeth in 4 Days | Urban Smile',
    slug: 'kolhapur-to-pune-full-mouth-implants-4-days',
    title: 'From Kolhapur to Pune: Permanent Teeth in 4 Days With Full Mouth Implants',
    youtubeTitle: 'कोल्हापूर ते पुणे | ४ दिवसांत कायमस्वरूपी दात मिळवले | Full Mouth Dental Implants',
    uploaded: '2025-07-07T05:56:26Z',
    duration: 'PT5M52S',
    language: 'mr',
    age: 60,
    from: 'Kolhapur',
    days: 4,
    treatment: '/dental-implants/full-mouth',
    summary:
      'A 60-year-old man who travelled from Kolhapur talks, in Marathi, about getting permanent fixed teeth with full mouth dental implants in 4 days at Urban Smile, Wakad, without a sinus lift or bone graft.',
    points: ['Travelling from Kolhapur for treatment', 'Immediate loading: fixed teeth in 4 days', 'No sinus lift and no bone graft in his case'],
  },
  {
    id: '8t7NnzGoGjg',
    seoTitle: 'Full Mouth Implants at 72 in 4 Days | Urban Smile',
    slug: 'full-mouth-implants-at-72-in-4-days',
    title: 'Smile Back at 72: Full Mouth Dental Implants in 4 Days',
    youtubeTitle: '72 वय आणि फक्त 4 दिवसांत Smile Back | Full Mouth Dental Implant',
    uploaded: '2025-04-25T06:15:00Z',
    duration: 'PT4M37S',
    language: 'mr',
    age: 72,
    days: 4,
    treatment: '/dental-implants/full-mouth',
    summary:
      'A 72-year-old patient talks, in Marathi, about getting fixed teeth with full mouth dental implants in 4 days at Urban Smile, Wakad.',
    points: ['Full mouth implants at 72', 'Fixed teeth in 4 days', 'Getting a confident smile back'],
  },
  {
    id: 'XMLYuP0xYXE',
    seoTitle: '60-Year-Old Patient and Wife on 3-Day Implants | Urban Smile',
    slug: 'full-mouth-implants-60-year-old-and-wife',
    title: 'New Teeth in 3 Days: A 60-Year-Old Patient and His Wife Share Their Experience',
    youtubeTitle: '3 दिवसांत नवीन दात! Full Mouth Dental Implants',
    uploaded: '2026-10-21T12:30:12Z',
    duration: 'PT14M2S',
    language: 'mr',
    age: 60,
    days: 3,
    treatment: '/dental-implants/full-mouth',
    summary:
      'A 60-year-old patient and his wife talk, in Marathi, about his full mouth dental implant treatment at Urban Smile, Wakad, where he got new fixed teeth in 3 days.',
    points: ['Trouble eating with missing teeth', 'What full mouth dental implants are', 'The check-ups and planning before treatment', 'Chewing with the new teeth'],
  },
  {
    id: 'IcQBKPXBmFI',
    seoTitle: '65-Year-Old Woman Eats Again After 3-Day Implants | Urban Smile',
    slug: '65-year-old-woman-eats-again-after-3-day-implants',
    title: 'Teeth Fixed in 3 Days: A 65-Year-Old Woman Enjoys Her Food Again',
    youtubeTitle: '६५ वर्षीय महिलेला ३ दिवसांत बसवले दात आणि सुरू केला जेवणाचा आनंद! | Dental Implants Pune',
    uploaded: '2026-08-11T12:43:47Z',
    duration: 'PT7M6S',
    language: 'mr',
    age: 65,
    days: 3,
    treatment: '/dental-implants/3-day-implants',
    summary:
      'A 65-year-old woman who found eating hard because of missing teeth got her teeth on dental implants in 3 days at Urban Smile, Wakad. The video shows her before treatment, eating after treatment and her smile before and after.',
    points: ['Before treatment', 'The dental implant treatment', 'Teeth placed in 3 days', 'Eating again after treatment', 'Smile before and after'],
  },
  {
    id: 'Nu8_fn0nRYg',
    seoTitle: 'Gulbarga to Pune: Full Mouth Implants in 3 Days | Urban Smile',
    slug: 'gulbarga-to-pune-full-mouth-implants-3-days',
    title: 'A Mother Travels From Gulbarga to Pune for Full Mouth Implants in 3 Days',
    youtubeTitle: 'गुलबर्गाहून पुण्यात आली आई | फक्त 3 दिवसांत मिळाले नवीन दात! | Full Mouth Dental Implants',
    uploaded: '2026-09-14T11:41:20Z',
    duration: 'PT14M34S',
    language: 'mr',
    from: 'Gulbarga (Kalaburagi)',
    days: 3,
    treatment: '/dental-implants/full-mouth',
    summary:
      'After years of dental problems, a mother travelled with her son from Gulbarga (Kalaburagi) in Karnataka to Urban Smile in Wakad, Pune, and got full mouth dental implants with fixed teeth in 3 days. They talk about it in Marathi.',
    points: ['Years of trouble with her teeth', 'Travelling from Gulbarga with her son', 'Full mouth implants with fixed teeth in 3 days'],
  },
];

// Upload date and length of the videos shown on patient story pages, for their VideoObject markup.
export const STORY_VIDEO_META: Record<string, { uploaded: string; duration: string }> = {
  jwDLv2tTZig: { uploaded: '2025-12-02T09:17:21Z', duration: 'PT11M29S' },
  v20HY4eHEBE: { uploaded: '2025-12-22T09:02:10Z', duration: 'PT10M10S' },
  '25H61KQwceM': { uploaded: '2026-01-06T07:30:01Z', duration: 'PT12M35S' },
  '5L8lPgJaGuM': { uploaded: '2026-02-23T12:29:36Z', duration: 'PT13M47S' },
  AShvw68Ieas: { uploaded: '2024-12-27T11:15:53Z', duration: 'PT6M9S' },
  '1sdbSFn3XG0': { uploaded: '2025-11-14T08:29:09Z', duration: 'PT11M33S' },
  wd4ncRCOUKI: { uploaded: '2026-04-04T09:46:42Z', duration: 'PT17M54S' },
  cLhMdo2d8HQ: { uploaded: '2025-04-29T05:00:37Z', duration: 'PT9M58S' },
  VNPltLGeG0A: { uploaded: '2025-11-24T06:25:21Z', duration: 'PT12M39S' },
  L29_Dxq4Qb8: { uploaded: '2025-05-08T07:16:37Z', duration: 'PT2M48S' },
  W_reDoVbyUg: { uploaded: '2025-07-14T06:00:08Z', duration: 'PT9M45S' },
  '-dtNw6KLaL4': { uploaded: '2025-06-06T05:00:00Z', duration: 'PT7M33S' },
  '7tuasirlPYE': { uploaded: '2025-09-18T08:35:12Z', duration: 'PT11M15S' },
  uftkRXFa8Vs: { uploaded: '2025-10-05T07:54:47Z', duration: 'PT18M18S' },
  '1sli52k50MY': { uploaded: '2025-05-29T05:00:03Z', duration: 'PT4M36S' },
};

/** "PT8M57S" → "8:57" */
export function durationLabel(iso: string): string {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  if (!m) return '';
  const h = Number(m[1] ?? 0), min = Number(m[2] ?? 0), s = Number(m[3] ?? 0);
  const total = h * 60 + min;
  return `${total}:${String(s).padStart(2, '0')}`;
}

/** Length in whole seconds, for the video sitemap. */
export function durationSeconds(iso: string): number {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}
