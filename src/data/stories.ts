// Patient cases. Slugs match the old site's URLs so existing Google links keep working.
// Two duplicate cases from the old site (Gokhale, Pardesi) are merged here and their extra URLs redirect.

export interface Story {
  slug: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  city: string;
  treatment: 'Full Mouth Implants' | 'Upper Arch Implants' | 'Basal Implants';
  days: number;
  video?: string; // YouTube ID
  headline: string;
  problem: string;
  treatmentDone: string;
  outcome: string;
  quote?: string;
  doctor: string;
  // Optional video write-up, built from the clinic's notes on the patient video.
  quickAnswer?: string;
  transcript?: string[];
  chapters?: { start: number; name: string }[]; // start in seconds, ascending
  faqs?: { q: string; a: string }[];
}

export const STORIES: Story[] = [
  {
    slug: 'teeth-in-3-days-65-sujan-shirodkar-pune',
    name: 'Sujan Shirodkar', age: 65, gender: 'Male', city: 'Pune', treatment: 'Upper Arch Implants', days: 3, video: 'jwDLv2tTZig',
    headline: 'Upper Teeth Fixed in 3 Days for a 65-Year-Old Pune Patient',
    problem: 'Missing teeth in the upper jaw made chewing hard and eating uncomfortable, and he had lost confidence in his smile.',
    treatmentDone: 'Upper arch dental implants with immediate loading and a fixed bridge. The OPG X-ray shows the implants well spread across the upper arch for long-term support.',
    outcome: 'Fixed upper teeth in 3 days, comfortable chewing and his confidence back.',
    quote: 'Eating was difficult with missing upper teeth. Now I feel comfortable, and the whole process was quick and smooth.',
    doctor: 'Even a single-arch case can get good function and appearance in a short time when the implants are loaded immediately.',
  },
  {
    slug: 'full-mouth-dental-implants-70-deepak-nagwekar-mumb',
    name: 'Deepak Nagwekar', age: 70, gender: 'Male', city: 'Mumbai', treatment: 'Full Mouth Implants', days: 3, video: 'v20HY4eHEBE',
    headline: '70-Year-Old Mumbai Patient Gets Fixed Teeth in 3 Days',
    problem: 'Several missing teeth made chewing difficult and eating uncomfortable.',
    treatmentDone: 'Full mouth implants with immediate loading, a fixed bridge and bite correction.',
    outcome: 'Fixed teeth in 3 days. He now eats comfortably and smiles with confidence.',
    doctor: 'Full mouth implants work well for elderly patients too. With careful planning and immediate loading, function returns within days.',
  },
  {
    slug: 'full-mouth-dental-implants-55-anita-shelar-pune',
    name: 'Anita Shelar', age: 56, gender: 'Female', city: 'Kothrud, Pune', treatment: 'Full Mouth Implants', days: 3, video: '25H61KQwceM',
    headline: 'Fixed Teeth in 3 Days After 16 Years Without Back Teeth: Anita Shelar, Kothrud',
    problem: 'She had no back molars for 15 to 16 years. Childhood cavities went untreated because she was afraid of extractions, so she chewed carefully and avoided social gatherings and photos.',
    treatmentDone: 'Full mouth dental implants with immediate loading, bite correction and smile restoration.',
    outcome: 'Fixed teeth in 3 days, on her son’s birthday during Dussehra. She eats foods like biscuits with confidence and smiles freely again.',
    doctor: 'Immediate loading lets patients get back to normal life quickly, without a long waiting period.',
    quickAnswer:
      'Yes, you can get fixed teeth in 3 days even after years without back teeth. Anita Shelar, 56, from Kothrud, Pune, lived without back molars for 15 to 16 years. She had dental implants at Urban Smile and received her new teeth on day three, on her son’s birthday during Dussehra.',
    transcript: [
      'Anita Shelar, 56, from Kothrud in Pune, shares her three-day dental implant treatment at Urban Smile, which began on 30 September 2025.',
      'She had been without back molars for 15 to 16 years. Cavities in childhood went untreated because she was afraid of extractions. She had to chew carefully and avoided social gatherings and photos.',
      'After watching the clinic’s videos and talking it over with her son, she decided to go ahead with implants.',
      'On the first night after surgery she had more bleeding than she expected, which worried her family. It stopped once she used ice.',
      'She received her new teeth on her son’s birthday, during Dussehra. Now she eats foods like biscuits with confidence and smiles again.',
    ],
    chapters: [
      { start: 0, name: 'Introduction' },
      { start: 36, name: '15 to 16 years without back teeth' },
      { start: 120, name: 'Avoiding gatherings and photos' },
      { start: 170, name: 'Deciding with her son after watching the videos' },
      { start: 260, name: 'Bleeding on the first night, and how ice helped' },
      { start: 280, name: 'The three days of treatment' },
      { start: 482, name: 'Eating biscuits and smiling again' },
      { start: 582, name: 'New teeth on her son’s birthday at Dussehra' },
    ],
    faqs: [
      {
        q: 'Can I get implants after many years without back teeth?',
        a: 'Often, yes. Anita Shelar lived without back molars for 15 to 16 years and still got fixed teeth on implants in 3 days. A CBCT scan shows how much bone is available before your plan is made.',
      },
      {
        q: 'Is bleeding normal after dental implant surgery?',
        a: 'Some bleeding on the first night is common. Anita had more than she expected, and it stopped with ice. If bleeding is heavy or does not settle, call the clinic straight away.',
      },
      {
        q: 'I am scared of dental treatment. Can I still get implants?',
        a: 'Anita avoided extractions for years out of fear. After watching patient videos and talking with her son, she went ahead and had her new teeth in 3 days. Tell us about your fears at the consultation so we can explain each step.',
      },
    ],
  },
  {
    slug: 'full-mouth-implant-deepak-gokhale-thane',
    name: 'Deepak Gokhale', age: 64, gender: 'Male', city: 'Thane', treatment: 'Full Mouth Implants', days: 3, video: '5L8lPgJaGuM',
    headline: 'From Thane to Pune: Full Mouth Implants in 3 Days',
    problem: 'Several missing teeth and root stumps in the lower jaw made eating hard and affected his speech. After he lost a front tooth while eating a date, he and his family decided it was time to act.',
    treatmentDone: 'Root stumps removed, basal cortical implants placed in both jaws and loaded immediately with a fixed bridge. No bone graft was needed.',
    outcome: 'Fixed teeth in 3 days, full chewing restored and a fuller face and smile. He went home to Thane with mild swelling, testing his chewing on dry fruits and planning to get back to his morning walks.',
    quote: 'Now I can eat everything comfortably and smile confidently.',
    doctor: 'His tooth loss needed careful planning. We chose immediate loading so he would not have to travel from Thane again and again.',
    quickAnswer:
      'Yes, patients from Thane can get full mouth implants in Pune in one short stay. Deepak Gokhale, 64, watched Urban Smile videos for months and decided after losing a front tooth. His daughter in Australia called about eight former patients before the family committed. He went home to Thane with fixed teeth.',
    transcript: [
      'Deepak Gokhale and his family travelled from Thane to Pune for full mouth dental implants at Urban Smile.',
      'Deepak had been retired for about four years. He already had root canal treatments and missing teeth. He had watched the clinic’s videos for seven to eight months, and finally decided to act about six weeks earlier, when he lost a front tooth while eating a date.',
      'After his first X-ray and consultation, he told his daughter in Australia. She spoke with the doctor herself and phoned around eight former patients at random, talking to each for 15 to 20 minutes. All of them were positive, so the family went ahead.',
      'His wife says Deepak rarely complains, but losing his teeth made eating hard and he worried about losing more. For both of them, being able to chew and having teeth that last mattered as much as how they look.',
      'Relatives living nearby and a helpful clinic team made the stay in Pune easy. Deepak received his new teeth and shared his feedback before heading back to Thane.',
      'He and his wife mention mild swelling and medicines for a few days while he tests his chewing with dry fruits. Deepak plans to get back to his daily routine, including his morning walks.',
    ],
    chapters: [
      { start: 0, name: 'From Thane to Pune with his family' },
      { start: 86, name: 'Retirement, root canals and missing teeth' },
      { start: 105, name: 'Losing a front tooth while eating a date' },
      { start: 128, name: 'The daughter in Australia calls eight former patients' },
      { start: 214, name: 'His wife on eating and the worry of losing more teeth' },
      { start: 430, name: 'Chewing and long life matter as much as looks' },
      { start: 476, name: 'A short stay in Pune' },
      { start: 567, name: 'Mild swelling and medicines' },
      { start: 655, name: 'Testing his chewing with dry fruits' },
      { start: 732, name: 'Heading home to Thane' },
      { start: 756, name: 'Back to morning walks' },
    ],
    faqs: [
      {
        q: 'Can patients from Thane or Mumbai get full mouth implants in Pune?',
        a: 'Yes. Deepak Gokhale travelled from Thane and received fixed teeth on full mouth implants in 3 days at Urban Smile, Wakad. Relatives nearby helped during the short stay.',
      },
      {
        q: 'Can I speak to former patients before deciding on implants?',
        a: 'Deepak’s daughter in Australia phoned around eight former patients before the family decided, and all were positive. You can also watch many patient videos on our YouTube channel and ask us your questions.',
      },
      {
        q: 'Is there swelling after full mouth implants?',
        a: 'Some swelling is common for a few days. Deepak had mild swelling and took medicines for a few days while he tested his chewing on dry fruits.',
      },
    ],
  },
  {
    slug: 'full-mouth-implant-madanlal-pardesi-pune',
    name: 'Madanlal Pardesi', age: 66, gender: 'Male', city: 'Pune', treatment: 'Full Mouth Implants', days: 3, video: 'AShvw68Ieas',
    headline: 'Complete Smile Transformation in 3 Days for Madanlal Pardesi',
    problem: 'Severe decay and several missing teeth made chewing and speaking difficult.',
    treatmentDone: 'Damaged teeth removed and a full-arch implant bridge placed in the upper jaw. In the lower jaw his healthy natural teeth were kept and extra implants added, all with immediate loading.',
    outcome: 'Fixed teeth in 3 days, comfortable chewing and a natural-looking smile.',
    quote: 'Now I can eat comfortably and smile confidently.',
    doctor: 'A full-arch bridge above with natural teeth kept below gives very good stability. This combined plan suits patients who still have some healthy teeth.',
  },
  {
    slug: 'full-mouth-dental-implants-55-mrs-ashwini-sawant-s',
    name: 'Ashwini Sawant', age: 55, gender: 'Female', city: 'Sindhudurg', treatment: 'Full Mouth Implants', days: 3, video: '1sdbSFn3XG0',
    headline: 'Fixed Teeth in 3 Days for a 55-Year-Old Patient from Sindhudurg',
    problem: 'Several missing teeth, trouble chewing and discomfort while eating.',
    treatmentDone: 'Full mouth implant rehabilitation with immediate fixed teeth and bite and smile correction.',
    outcome: 'Fixed teeth in 3 days, better chewing and her confidence back.',
    doctor: 'Immediate loading helps patients regain function and confidence quickly, even when many teeth are missing.',
  },
  {
    slug: 'full-mouth-dental-implants-65-mr-anil-pandharka-pu',
    name: 'Anil Pandharkar', age: 65, gender: 'Male', city: 'Pune', treatment: 'Basal Implants', days: 4, video: 'wd4ncRCOUKI',
    headline: 'Full Mouth Implants at 65: Anil Pandharkar and His Family on 4 Days at Urban Smile',
    problem: 'After a dental bridge was removed, he could not chew properly and needed his food blended. A denture irritated him. His wife and daughter say that after he retired and lost his teeth he lost weight, slept badly and stopped going out.',
    treatmentDone: 'Full mouth rehabilitation with basal implants, immediate loading, a fixed bridge and bite correction, planned by Dr. Manish Dighade after a detailed consultation and a clear discussion of the budget.',
    outcome: 'Four days into treatment he reports almost no pain during surgery or recovery, sleeps comfortably and plans to go back to the gym and his social life. His wife says his new smile looks natural and suits his face.',
    doctor: 'Basal implants work very well for older patients with many missing teeth, and immediate loading brings function back quickly.',
    quickAnswer:
      'Yes, full mouth implants are possible at 65 with little pain. Anil Pandharkar from Pune struggled after a bridge was removed and could not wear a denture comfortably. After full mouth implants with Dr. Manish Dighade at Urban Smile, Wakad, he reports almost no pain four days in, sleeps well and plans to return to the gym.',
    transcript: [
      'Anil Pandharkar, 65, from Pune, speaks with his wife and daughter about his full mouth dental implants with Dr. Manish Dighade at Urban Smile in Wakad.',
      'A few months earlier his dental bridge had been removed. After that he could not chew properly and needed his food blended. He tried a denture but found it irritating.',
      'His wife and daughter say that after he retired and lost his teeth, he lost weight, had trouble sleeping and withdrew from social life.',
      'The family researched options and compared quotes. They chose Dr. Dighade for his thorough consultations, his transparent discussion of the budget and the hygiene of the clinic.',
      'Four days into treatment, Anil says he felt almost no pain during surgery or recovery. He sleeps comfortably and plans to go back to the gym and to his social activities.',
      'His wife says his new smile and face look natural and suit him well.',
    ],
    chapters: [
      { start: 0, name: 'Life after his bridge was removed' },
      { start: 44, name: 'Why the family chose Dr. Dighade' },
      { start: 124, name: 'Blended food and an irritating denture' },
      { start: 166, name: 'Weight loss, poor sleep and staying in after retirement' },
      { start: 481, name: 'Almost no pain, four days in' },
      { start: 610, name: 'His wife on his natural new smile' },
      { start: 687, name: 'Back to the gym and social life' },
      { start: 767, name: 'His daughter on the change' },
      { start: 866, name: 'Consultation, budget and hygiene' },
    ],
    faqs: [
      {
        q: 'Are full mouth implants painful at 65?',
        a: 'Anil Pandharkar, 65, says he felt almost no pain during surgery or recovery, and four days in he was sleeping comfortably. Healing differs from person to person, so follow the aftercare plan you are given.',
      },
      {
        q: 'What can I do if I cannot get used to a denture?',
        a: 'Anil found his denture irritating and needed blended food after his bridge was removed. Full mouth implants gave him fixed teeth that do not move. A check-up and CBCT scan show whether implants suit you.',
      },
      {
        q: 'Can missing teeth affect weight and sleep?',
        a: 'Anil’s wife and daughter say he lost weight, slept badly and withdrew from social life after losing his teeth. With fixed teeth he sleeps comfortably and plans to return to the gym.',
      },
    ],
  },
  {
    slug: 'basal-implants-62-kalpana-mahadik-pune',
    name: 'Kalpana Mahadik', age: 62, gender: 'Female', city: 'Pune', treatment: 'Basal Implants', days: 3, video: 'cLhMdo2d8HQ',
    headline: '62-Year-Old Patient Gets Fixed Teeth in Just 3 Days',
    problem: 'Several missing and weak teeth, difficulty eating and low confidence in her smile.',
    treatmentDone: 'Implants placed in both jaws and loaded immediately with a fixed bridge.',
    outcome: 'Fixed teeth in 3 days with better chewing, clearer speech and a natural smile.',
    quote: 'I have fixed teeth in just 3 days and I feel very happy.',
    doctor: 'Full mouth implants are a predictable long-term answer for many missing teeth, and immediate loading restores confidence quickly.',
  },
  {
    slug: 'teeth-in-3-days-60-ravindra-rajput-latur',
    name: 'Ravindra Rajput', age: 60, gender: 'Male', city: 'Latur', treatment: 'Full Mouth Implants', days: 3, video: 'VNPltLGeG0A',
    headline: 'Full Mouth Dental Implants in 3 Days for a Patient from Latur',
    problem: 'Several missing teeth and poor oral health made eating difficult.',
    treatmentDone: 'Full mouth implant surgery in the upper and lower jaw with immediate fixed teeth.',
    outcome: 'Fixed teeth in 3 days, better chewing and speech, and a stable result.',
    doctor: 'Full mouth implant surgery is a predictable option for people missing many teeth.',
  },
  {
    slug: '3-day-implants-69-arun-wasu-wardha',
    name: 'Arun Wasu', age: 69, gender: 'Male', city: 'Wardha', treatment: 'Full Mouth Implants', days: 3, video: 'L29_Dxq4Qb8',
    headline: '69-Year-Old Patient from Wardha Gets Fixed Teeth in 3 Days',
    problem: 'Several missing and weak teeth, and worry about whether implants were safe at his age.',
    treatmentDone: 'Full mouth implants in both jaws, loaded immediately with a fixed bridge.',
    outcome: 'Fixed teeth in 3 days, better chewing and a natural-looking smile.',
    quote: 'I was worried because of my age, but I got fixed teeth in just 3 days.',
    doctor: 'Age is not a limit for dental implants when planning is done properly.',
  },
  {
    slug: 'full-mouth-dental-implants-55-nabha-mahabaleshwark',
    name: 'Nabha Mahabaleshwarkar', age: 55, gender: 'Female', city: 'Pune', treatment: 'Full Mouth Implants', days: 3, video: 'W_reDoVbyUg',
    headline: 'Full Mouth Dental Implants in 3 Days for Nabha Mahabaleshwarkar',
    problem: 'Several missing, loose and damaged teeth made chewing difficult.',
    treatmentDone: 'After CBCT and OPG planning, implants were placed in both jaws using her available bone and loaded immediately.',
    outcome: 'Fixed teeth in 3 days with better chewing, clearer speech and a natural smile.',
    doctor: 'Careful CBCT-based planning lets us do full mouth rehabilitation quickly and safely, even when teeth are badly damaged.',
  },
  {
    slug: '-55-year-old-pune',
    name: 'Sunita Patil', age: 55, gender: 'Female', city: 'Pune', treatment: 'Full Mouth Implants', days: 3, video: '-dtNw6KLaL4',
    headline: 'No Teeth to Fixed Teeth in 3 Days',
    problem: 'No natural teeth left, and loose, uncomfortable dentures that hurt her confidence.',
    treatmentDone: 'Full mouth implants in both jaws with an implant-supported fixed bridge that replaced her removable dentures.',
    outcome: 'Fixed teeth in 3 days, no more loose dentures, better chewing and speech.',
    doctor: 'People with no natural teeth can get fixed teeth quickly with modern implant methods.',
  },
  {
    slug: '-44-year-old-mumbai',
    name: 'Yogita Salvi', age: 44, gender: 'Female', city: 'Mumbai', treatment: 'Full Mouth Implants', days: 3, video: '7tuasirlPYE',
    headline: '44-Year-Old Mumbai Patient Gets Fixed Teeth in 3 Days',
    problem: 'Several missing teeth, trouble chewing and an unhappy smile.',
    treatmentDone: 'Full mouth implants in both jaws with immediate loading and a fixed full-arch bridge.',
    outcome: 'Fixed teeth in 3 days, better chewing and a natural smile.',
    quote: 'I got my teeth fixed in just 3 days.',
    doctor: 'Full mouth implants also help younger patients with serious dental problems.',
  },
  {
    slug: 'full-mouth-dental-implants-pune-75-year-patient',
    name: 'Pradeep Vakil', age: 75, gender: 'Male', city: 'Pune', treatment: 'Full Mouth Implants', days: 3, video: 'uftkRXFa8Vs',
    headline: 'Full Mouth Implants in 3 Days for a 75-Year-Old Pune Patient',
    problem: 'Trouble chewing, several missing or weak teeth and poor bite support.',
    treatmentDone: 'Implants in both jaws with immediate loading and a fixed full-arch bridge.',
    outcome: 'Fixed teeth in 3 days. He eats comfortably and feels more confident.',
    quote: 'I got my teeth fixed in just 3 days.',
    doctor: 'Older patients benefit a lot from immediate-loading implants: function and appearance return without a long treatment period.',
  },
  {
    slug: 'full-mouth-dental-implants-mumbai-72-year-patient',
    name: 'Ashok Gaba', age: 72, gender: 'Male', city: 'Mumbai', treatment: 'Basal Implants', days: 3, video: '1sli52k50MY',
    headline: 'Full Mouth Implants in 3 Days for a 72-Year-Old Mumbai Patient',
    problem: 'Trouble chewing and several missing and damaged teeth.',
    treatmentDone: 'Damaged teeth removed and basal implants placed in both jaws with immediate loading and a fixed bridge. No bone graft was needed.',
    outcome: 'Fixed teeth within 72 hours, full chewing restored and a natural smile.',
    doctor: 'Elderly patients with weak teeth still do well with immediate-loading basal implants, without bone grafting.',
  },
];
