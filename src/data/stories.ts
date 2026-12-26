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
    name: 'Sujan Shirodkar', age: 67, gender: 'Male', city: 'Pune', treatment: 'Upper Arch Implants', days: 4, video: 'jwDLv2tTZig',
    headline: 'Implants Instead of a 6-Month Wait: Sujan Shirodkar, 67, Chewing Again in 4 Days',
    problem: 'His upper teeth deteriorated over two to three months, after earlier trouble on one side of his lower jaw. His family dentist suggested extractions and about six months of waiting before replacement teeth.',
    treatmentDone: 'Upper arch dental implants with immediate loading and a fixed bridge. Two stuck, angled teeth were removed carefully during surgery. The OPG X-ray shows the implants well spread across the upper arch for long-term support.',
    outcome: 'Four days later he chews comfortably and is testing harder foods. One piece that felt slightly off was remade straight away to his satisfaction.',
    quote: 'Eating was difficult with missing upper teeth. Now I feel comfortable, and the whole process was quick and smooth.',
    doctor: 'Even a single-arch case can get good function and appearance in a short time when the implants are loaded immediately.',
    quickAnswer:
      'You may not need to wait six months for new teeth. Sujan Shirodkar, 67, from Pune, was told to expect a six-month wait after extractions. He chose upper arch implants with immediate loading at Urban Smile, and four days later he was chewing comfortably, with only minor bleeding and a mild headache that passed within hours.',
    transcript: [
      'Sujan Waman Shirodkar, 67, and his wife share their four-day dental implant experience with Dr. Manish Dighade at Urban Smile in Pune.',
      'His upper teeth deteriorated over two to three months. Before that, he had trouble with one side of his lower teeth for about one and a half to two years.',
      'His family dentist suggested removing the teeth and waiting around six months for replacements. Sujan searched online for a faster option and decided on implants.',
      'He says the doctor took time to explain the process and skilfully removed two stuck, angled teeth. Afterwards he had only minor bleeding and a mild headache, which eased within a few hours.',
      'Four days later he can chew comfortably and is trying harder foods. One piece that felt slightly off the day before was remade promptly, and he is happy with the result.',
      'Sujan and his wife describe a friendly, attentive atmosphere where the doctor listened and answered their concerns. He also appreciated not being pushed to pay everything up front.',
    ],
    chapters: [
      { start: 0, name: 'Why the payment approach stood out' },
      { start: 36, name: 'Meet Sujan Shirodkar, 67' },
      { start: 89, name: 'Lower teeth trouble, then the upper teeth' },
      { start: 250, name: 'Told to wait six months, so he searched online' },
      { start: 342, name: 'Chewing comfortably on day four' },
      { start: 397, name: 'Remaking a piece that felt off' },
      { start: 416, name: 'Removing two stuck, angled teeth' },
      { start: 474, name: 'Minor bleeding and a mild headache' },
      { start: 586, name: 'Trying harder foods' },
      { start: 621, name: 'A friendly, attentive team' },
      { start: 656, name: 'Paying comfortably' },
    ],
    faqs: [
      {
        q: 'Do I have to wait six months after extraction for new teeth?',
        a: 'Not always. Sujan Shirodkar’s family dentist suggested a six-month wait. With immediate loading at Urban Smile he was chewing comfortably on his new upper teeth four days later. Whether immediate loading suits you depends on your bone and health.',
      },
      {
        q: 'Can difficult or angled teeth be removed during implant surgery?',
        a: 'Yes. Sujan had two stuck, angled teeth that were removed during his implant surgery. Afterwards he had only minor bleeding and a mild headache that eased within hours.',
      },
      {
        q: 'What if my new teeth do not feel right?',
        a: 'Tell us. One piece of Sujan’s new teeth felt slightly off, and it was remade promptly until he was happy with the fit.',
      },
    ],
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
    name: 'Ashwini Sawant', age: 57, gender: 'Female', city: 'Sindhudurg', treatment: 'Full Mouth Implants', days: 3, video: '1sdbSFn3XG0',
    headline: 'From a Loose Denture to Fixed Teeth: Ashwini Sawant, 57, Travels from Sindhudurg to Pune',
    problem: 'Her teeth were extracted over about 12 years. She then wore a denture for about a year that never fitted well, especially the lower one, so eating and speaking were uncomfortable. She skipped foods like peanuts and bhel and avoided going out.',
    treatmentDone: 'Full mouth implant rehabilitation with immediate fixed teeth and bite and smile correction.',
    outcome: 'After some early mouth sores and soreness, which settled with a soothing lotion and support from the team, she went home with fixed teeth, looking forward to puran poli and vatana usal.',
    doctor: 'Immediate loading helps patients regain function and confidence quickly, even when many teeth are missing.',
    quickAnswer:
      'If your denture never fits, fixed implant teeth can change daily life. Ashwini Sawant, 57, from Sindhudurg, struggled for a year with a loose lower denture after losing her teeth over 12 years. Her son found Urban Smile in Pune online, and she went home with full mouth implants, ready to enjoy puran poli again.',
    transcript: [
      'Ashwini Ganpat Sawant, 57, from Sindhudurg, came to Urban Smile in Pune with her son for full mouth dental implants with Dr. Manish Dighade.',
      'Her teeth were extracted over roughly 12 years. For about a year she wore a denture that did not fit properly, especially the lower one, which made eating and speaking uncomfortable.',
      'Without teeth she skipped foods like peanuts and bhel, felt self-conscious around other people and avoided social outings.',
      'Her son works a hybrid schedule in Pune. Spending more time with her, he noticed her lowered confidence, changes in mood and trouble sleeping. He researched clinics online and showed her positive reviews and patient videos to reassure her.',
      'After surgery she had some mouth sores and a poking feeling at first, which made her anxious. A soothing lotion and support from the clinic staff helped her through those first days.',
      'Going home, she is looking forward to eating puran poli and vatana usal without picking out the peas, and to telling her seven-year-old grandson about her new teeth.',
    ],
    chapters: [
      { start: 0, name: 'Missing out on favourite foods' },
      { start: 54, name: 'Meet Ashwini Sawant from Sindhudurg' },
      { start: 99, name: '12 years of extractions and a loose denture' },
      { start: 233, name: 'Her son notices the change' },
      { start: 373, name: 'Feeling self-conscious without teeth' },
      { start: 442, name: 'Travelling to Pune with her son' },
      { start: 461, name: 'Early sores after surgery' },
      { start: 504, name: 'Puran poli and vatana usal at home' },
      { start: 529, name: 'How her son chose the clinic' },
      { start: 606, name: 'Telling her grandson' },
      { start: 632, name: 'Support from the clinic staff' },
    ],
    faqs: [
      {
        q: 'What can I do if my lower denture does not fit?',
        a: 'A loose lower denture is very common. Ashwini Sawant wore one for about a year and found eating and speaking uncomfortable. She chose full mouth implants at Urban Smile, which hold fixed teeth that do not move.',
      },
      {
        q: 'Is it normal to have mouth sores after full mouth implants?',
        a: 'Some soreness can happen in the first days. Ashwini had mouth sores and a poking feeling at first. A soothing lotion and the clinic team’s support helped her through it. Tell your doctor about any discomfort so it can be checked.',
      },
      {
        q: 'How can family help someone decide on dental implants?',
        a: 'Ashwini’s son noticed her low confidence, mood changes and poor sleep. He researched clinics online and shared reviews and patient videos with her, then travelled with her from Sindhudurg to Pune for treatment.',
      },
    ],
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
    name: 'Ravindra Rajput', age: 60, gender: 'Male', city: 'Latur', treatment: 'Full Mouth Implants', days: 4, video: 'VNPltLGeG0A',
    headline: 'From Doubts to Confidence: Ravindra Rajput, 60, Travels from Latur for Implants in 4 Days',
    problem: 'Missing teeth and tooth pain affected his eating, sleep, digestion and confidence. He had also heard frightening stories about major implant surgery and was unsure at first.',
    treatmentDone: 'Full mouth implant surgery in the upper and lower jaw with immediate fixed teeth, completed over four days in Pune.',
    outcome: 'Four days later his confidence is back, he can drink cold water again and he eats more comfortably.',
    doctor: 'Full mouth implant surgery is a predictable option for people missing many teeth.',
    quickAnswer:
      'Yes, you can travel to Pune for full mouth implants and go home with fixed teeth in days. Ravindra Rajput, 60, a former principal from Latur, had doubts after hearing scary stories about the surgery. After four days at Urban Smile his confidence was back, he could drink cold water again and he was eating more comfortably.',
    transcript: [
      'Ravindra Singh Rajput, 60, from Latur, talks with Dr. Manish Dighade at Urban Smile in Pune together with his wife, Kalavati Rajput, and their son Ashutosh, after completing his dental implant treatment in four days.',
      'Ravindra admits he had doubts at first. He had heard frightening stories about major implant surgery, but watching the clinic’s patient videos online gave him the trust to travel from Latur to Pune.',
      'Before treatment, missing teeth and pain affected his eating, his sleep, his digestion and his confidence. Ashutosh adds that tooth pain and swelling had troubled both of his parents for a long time.',
      'Four days later, Ravindra says his confidence has returned. He can drink cold water again and eat far more comfortably.',
      'Kalavati says that in a new city they felt welcomed like family rather than like strangers.',
      'Asked, as a former principal and teacher, what the clinic could improve, Ravindra says the treatment and care felt complete, and he wishes the clinic continued growth.',
    ],
    chapters: [
      { start: 0, name: 'Doubts before the surgery' },
      { start: 37, name: 'Meet the Rajput family from Latur' },
      { start: 82, name: 'Trusting the clinic after watching videos' },
      { start: 128, name: 'Life with missing teeth and pain' },
      { start: 316, name: 'Implants completed in four days' },
      { start: 346, name: 'Travelling from Latur to Pune' },
      { start: 372, name: 'Confidence back, cold water again' },
      { start: 420, name: 'Welcomed like family' },
      { start: 440, name: 'Tooth pain and swelling in the family' },
      { start: 505, name: 'The son’s view' },
      { start: 632, name: 'Feedback from a former principal' },
      { start: 661, name: 'Treatment and care that felt complete' },
      { start: 695, name: 'Best wishes for the clinic' },
    ],
    faqs: [
      {
        q: 'Is it worth travelling from Latur to Pune for dental implants?',
        a: 'Ravindra Rajput, 60, travelled from Latur to Urban Smile in Wakad, Pune, and completed his implant treatment in four days. He chose the clinic after watching patient videos online and says the treatment and care felt complete.',
      },
      {
        q: 'Is full mouth implant surgery as scary as people say?',
        a: 'Ravindra had heard frightening stories and had doubts before treatment. Four days later he said his confidence was back and he was eating comfortably. Your treatment is planned after a scan and a consultation, where the doctor explains each step first.',
      },
      {
        q: 'Can I drink cold water after getting dental implants?',
        a: 'Missing teeth and pain had made cold drinks hard for Ravindra. After his full mouth implants he said he could drink cold water again and eat more comfortably.',
      },
    ],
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
    name: 'Yogita Salvi', age: 44, gender: 'Female', city: 'Dombivli', treatment: 'Full Mouth Implants', days: 3, video: '7tuasirlPYE',
    headline: '20 Years of Dental Trouble, Fixed Teeth in Days: Yogita Salvi, 44, from Dombivli',
    problem: 'Dental problems for about 20 years, starting in her early twenties, made worse by a fall from a loft that pushed her front teeth inward. Missing teeth made chapati hard to chew; she slept badly, lost weight and hesitated to smile or speak in company.',
    treatmentDone: 'Full mouth implants in both jaws with immediate loading and a fixed full-arch bridge.',
    outcome: 'New teeth within a few days. She can chew cashews on both sides, which she found emotional after so many years.',
    quote: 'I got my teeth fixed in just 3 days.',
    doctor: 'Full mouth implants also help younger patients with serious dental problems.',
    quickAnswer:
      'Yes, full mouth implants can help in your forties after years of dental trouble. Yogita Salvi, 44, from Dombivli, struggled for about 20 years and could no longer chew chapati. After visiting clinics near home, she found Urban Smile in Pune online and, within a few days, was chewing cashews on both sides.',
    transcript: [
      'Yogita Yashwant Salvi, 44, from Dombivli, travelled to Urban Smile Dental Clinic in Pune for full mouth dental implants with Dr. Manish Dighade.',
      'Her dental problems began in her early twenties and went on for about 20 years. She had a cap on a tooth as a child, and a fall from a loft pushed her front teeth inward. Over the last few years the trouble became severe.',
      'With missing teeth she found it hard to chew everyday food like chapati. She slept badly, worried a lot, lost weight and hesitated to smile or speak in company.',
      'She visited clinics around Dombivli, Panvel and Thane and paused for a while because of the cost. Then she found Urban Smile online and, with support and reassurance from the team, decided to go ahead.',
      'A few days later, with her new teeth, she tries cashews. Chewing on both sides again after so many years feels emotional and surprising to her.',
      'A relative who came with her from the first day says the timeline seemed impossible until they met the team. Both praise Dr. Manish and the clinic for regular follow-ups and encouragement.',
    ],
    chapters: [
      { start: 0, name: 'Introduction' },
      { start: 31, name: 'Meet Yogita Salvi, 44, from Dombivli' },
      { start: 40, name: 'Visiting clinics near home' },
      { start: 54, name: 'About 20 years of dental problems' },
      { start: 123, name: 'Finding Urban Smile online' },
      { start: 170, name: 'A fall that pushed her front teeth in' },
      { start: 197, name: 'Hard to chew chapati, poor sleep, weight loss' },
      { start: 317, name: 'Trying cashews with new teeth' },
      { start: 374, name: 'A relative’s view' },
      { start: 446, name: 'Chewing on both sides again' },
      { start: 517, name: 'Smiling and speaking with confidence' },
      { start: 608, name: 'Follow-ups and encouragement from the team' },
    ],
    faqs: [
      {
        q: 'Can I get full mouth implants in my forties?',
        a: 'Yes. Yogita Salvi got full mouth implants at 44 after about 20 years of dental problems. Implants suit many younger adults with failing teeth; a check-up and scan show whether they suit you.',
      },
      {
        q: 'Is it worth travelling from Dombivli or Thane to Pune for implants?',
        a: 'Yogita visited clinics around Dombivli, Panvel and Thane before choosing Urban Smile in Pune. She received her new teeth within a few days and was chewing cashews on both sides.',
      },
      {
        q: 'Can old injuries to the front teeth be fixed with implants?',
        a: 'A fall from a loft had pushed Yogita’s front teeth inward years earlier. Full mouth implants replaced her damaged teeth with a fixed set. The doctor assesses old injuries and bone on a scan before planning.',
      },
    ],
  },
  {
    slug: 'full-mouth-dental-implants-pune-75-year-patient',
    name: 'Pradeep Vakil', age: 75, gender: 'Male', city: 'Ravet, Pune', treatment: 'Full Mouth Implants', days: 3, video: 'uftkRXFa8Vs',
    headline: 'After 3.5 Years of Dental Setbacks, Fixed Teeth at 75: Pradeep Vakil from Ravet',
    problem: 'A bridge he got in 1994 lasted about 30 years. After it failed he spent three and a half years on repeated root canals, extractions and replacements that broke, at considerable cost, and still could not chew properly. He worried about the effect on his overall health.',
    treatmentDone: 'Implants in both jaws with immediate loading and a fixed full-arch bridge, placed and fitted over a few days.',
    outcome: 'Fixed teeth in a few days. He feels fresher, can eat again and is looking forward to a regular home meal.',
    quote: 'I got my teeth fixed in just 3 days.',
    doctor: 'Older patients benefit a lot from immediate-loading implants: function and appearance return without a long treatment period.',
    quickAnswer:
      'Yes, fixed teeth are possible at 75, even after years of failed dental work. Pradeep Vakil, a retired art teacher from Ravet, Pune, spent three and a half years on root canals, extractions and broken replacements. He chose full mouth implants at Urban Smile, Wakad, and after a few days of treatment he can eat again and feels fresher.',
    transcript: [
      'Pradeep Vitthal Vakil, 75, a retired art teacher from Ravet in Pune, shares how he got fixed teeth at Urban Smile in Wakad with Dr. Manish Dighade, after three and a half years of difficult dental treatment.',
      'A bridge he received in 1994 served him for around 30 years. When it gave way, he went through repeated root canals, extractions and replacement teeth that broke. The costs kept adding up, he still could not chew properly, and he began to worry about his overall health.',
      'He looked at clinics in other areas and watched videos online, then chose Urban Smile because the team was approachable and the treatment was planned over a few days.',
      'A family member who came with him describes what those years were like for him.',
      'Pradeep describes the implant surgery and the fitting of his new teeth over several days. He says he feels fresher, can eat again, and is looking forward to a regular meal at home.',
    ],
    chapters: [
      { start: 0, name: 'Introduction' },
      { start: 10, name: 'Meet Pradeep Vakil, 75, from Ravet' },
      { start: 26, name: 'A bridge that lasted 30 years' },
      { start: 120, name: 'Root canals, extractions and broken replacements' },
      { start: 284, name: 'Looking for a better option' },
      { start: 334, name: 'Treatment over a few days' },
      { start: 363, name: 'The cost and the worry about his health' },
      { start: 623, name: 'A retired art teacher' },
      { start: 686, name: 'Why he chose Urban Smile' },
      { start: 791, name: 'Implants and fitting the new teeth' },
      { start: 930, name: 'Feeling fresher and eating again' },
    ],
    faqs: [
      {
        q: 'Can I get dental implants at 75?',
        a: 'Yes, age alone is not a barrier. Pradeep Vakil got full mouth implants at 75 at Urban Smile, Wakad. A check-up and scan show whether your bone and general health suit implants.',
      },
      {
        q: 'What can I do when root canals and bridges keep failing?',
        a: 'Pradeep spent three and a half years on repeated root canals, extractions and replacements that broke. Full mouth implants gave him a fixed set of teeth so he could eat properly again. The doctor will tell you whether saving teeth or implants makes more sense for you.',
      },
      {
        q: 'How long does full mouth implant treatment take at Urban Smile?',
        a: 'Pradeep’s implants were placed and his new teeth fitted over a few days at the clinic in Wakad, Pune. Your schedule is planned at the consultation.',
      },
    ],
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
