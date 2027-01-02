# Blog plan: dental implants in Pune

Used by the daily blog task. Each run takes the next unchecked topics from the queue, writes them
as `src/content/blog/<slug>.md`, ticks them here, and opens one pull request for ASHISH to approve.
Nothing is merged without ASHISH's go-ahead.

## Rules for every post

- Follow the existing posts: frontmatter `title`, `description`, `date`, `summary` (40–70 word direct
  answer), `treatment`, `faqs` (3–5), and `videos` (1–2 clinic YouTube videos that fit the topic).
- Plain, warm English for Pune patients. No hype, no "In today's fast-paced world" openings.
- Never invent facts: no ratings, implant counts, success percentages, warranties, implant brands,
  patient names or stories, or equipment beyond what is confirmed (in-house lab, CBCT,
  photogrammetry, intraoral scanner, 3D printer).
- Prices only from `src/data/prices.ts`, and preferably link to the price pages instead of
  repeating them. Never say a price went up.
- One branch only: Wakad, Pune. Other cities are travel info, never a branch.
- Each post must answer a question no existing post answers. Check `src/content/blog/` first;
  if a queued topic now overlaps, skip it and note why.
- Link to 2–4 related posts and the matching treatment page, and end with a link to `/book`.
- Run `npm run build` and `npm run check` before opening the pull request.

## Queue

- [x] dental-implant-healing-time-osseointegration — How long implants take to heal and why (conventional)
- [x] sinus-lift-explained — What a sinus lift is, when it is needed, recovery
- [x] bone-loss-after-tooth-extraction-socket-preservation — Keeping bone after extraction
- [x] dental-implants-for-teeth-grinding-bruxism — Grinding, night guards and implants
- [x] mri-airport-scanners-and-dental-implants — Do implants affect MRI, CT, airport security
- [x] titanium-vs-zirconia-implants — Metal-free implants: what they are, pros and cons
- [x] mini-dental-implants — When mini implants are used and their limits
- [~] implant-supported-overdenture-lower-jaw — skipped: already covered by basal-implants-vs-implant-supported-dentures
- [x] dental-implants-after-accident-young-adults — Losing teeth in an accident in your 20s
- [x] how-to-choose-implant-dentist-pune — What to check when choosing a clinic (no competitor names)
- [~] dental-implant-anaesthesia-what-you-feel — skipped: covered by do-basal-implants-hurt
- [~] smoking-after-dental-implants-conventional — skipped: covered by basal-implants-for-smokers
- [x] alcohol-and-dental-implants — Alcohol before and after surgery
- [~] dental-implants-and-gum-disease-before-treatment — skipped: covered by basal-implants-for-gum-disease-loose-teeth
- [x] implant-abutment-explained — What an abutment is and the types
- [~] gaps-under-fixed-teeth-food-trapping — skipped: covered by basal-implant-aftercare-cleaning
- [~] dental-implant-maintenance-check-up-schedule — skipped: covered by basal-implant-aftercare-cleaning and peri-implantitis post
- [x] replacing-old-bridge-with-implants — When an old bridge fails
- [x] dental-implants-for-thyroid-patients — Thyroid conditions and implants
- [x] dental-implants-kidney-liver-conditions — Planning with chronic illness (general, refer to physician)
- [~] implant-after-wisdom-tooth-or-molar-extraction — skipped: covered by missing-back-teeth-molar-implants and immediate-vs-delayed post
- [x] what-to-do-night-before-implant-surgery — Practical checklist
- [~] dental-implant-surgery-day-what-happens — skipped: covered by dental-implant-procedure-step-by-step and night-before checklist
- [x] speaking-with-new-implant-teeth — Speech changes and adjustment
- [x] temporary-teeth-during-implant-treatment — Options for temporaries
- [x] implant-vs-partial-denture-for-few-missing-teeth — Comparison
- [x] dental-implants-for-cancer-survivors-radiation — Head and neck radiation and implants (general)
- [~] child-or-teenager-missing-tooth — skipped: covered by accident and congenitally-missing posts
- [x] congenitally-missing-teeth-implants — Teeth that never grew
- [x] dental-implant-insurance-and-reimbursement-india — How insurance usually treats implants (general, no promises)
- [ ] emi-for-dental-implants — Paying in instalments (check current EMI facts with clinic first)
- [x] dental-implant-myths — Common myths, answered plainly
- [ ] marathi-patients-faq-implants — Top questions asked at the clinic (needs ASHISH's input)
- [x] dental-implants-pregnancy-breastfeeding — Timing implants around pregnancy and breastfeeding (general; refer to doctor)
- [x] dental-implants-autoimmune-conditions — Rheumatoid arthritis, lupus, Sjogren's and implants (general; refer to physician)
- [x] dry-mouth-and-dental-implants — Medicines that dry the mouth, effect on implants and comfort
- [x] implant-crown-came-off-what-to-do — Loose or fallen crown or bridge: what to do, what not to do
- [~] how-many-visits-for-dental-implants — skipped: answered in the dental-implant-procedure-step-by-step FAQ and full-mouth journey post
- [~] can-dental-implants-get-cavities — skipped: answered in dental-implant-myths and peri-implantitis posts
- [~] pink-gum-on-full-arch-implant-teeth — skipped: covered by fixed-teeth-on-basal-implants-materials
- [x] second-opinion-on-implant-treatment-plan — How to get a useful second opinion; what to bring
- [x] strong-gag-reflex-and-dental-implants — Scans, impressions and surgery for people who gag easily
- [x] bad-breath-with-implants-or-fixed-teeth — Causes of bad breath around implant teeth and how to fix it
- [x] bite-feels-off-after-new-implant-teeth — High spots, jaw tiredness and bite adjustments after new teeth
- [x] dental-implants-parkinsons-epilepsy — Planning implants with Parkinson's or epilepsy (general; refer to neurologist)
- [x] black-triangle-gap-next-to-implant-crown — Dark gaps between an implant crown and the next tooth: why and what helps
- [x] lower-front-teeth-implants-narrow-space — Replacing lower front teeth where space and bone are narrow
- [~] flying-and-travel-after-implant-surgery — skipped: covered by mri-airport-scanners, basal-implants-in-pune-from-another-city and night-before posts
- [x] keeping-your-dental-implant-records — Which records to keep (implant system, X-rays) and why they matter later
- [x] braces-before-dental-implants — When teeth need straightening or space opening before an implant
- [~] implant-after-infected-tooth-or-abscess — skipped: covered by immediate-vs-delayed-implant-after-extraction
- [~] implant-on-upper-vs-lower-jaw-differences — skipped: covered by healing-time post and many upper/lower jaw mentions
- [x] sleep-apnoea-snoring-and-dental-implants — CPAP masks, mouth breathing and night-time care with implant teeth (general; refer to sleep doctor)
- [x] getting-your-mouth-ready-before-implants — Cleaning, fillings and gum treatment that may come before implant surgery
- [x] dental-implants-for-people-who-fear-the-dentist — Practical ways to manage dental fear across the implant journey (no sedation claims unless confirmed)
- [x] whitening-teeth-with-implant-crowns — Implant crowns don't whiten: order of whitening and crowns, matching later
- [x] vitamin-d-calcium-and-implant-healing — What is known about vitamin D, calcium and bone healing (general; no supplement promises)
- [x] tooth-extraction-before-implants-what-to-expect — Having a tooth removed before an implant: the day, aftercare, what's next
- [x] dental-implants-hepatitis-hiv — Implants with hepatitis B/C or HIV: what matters, confidentiality, planning with your doctor
- [~] what-happens-at-implant-check-ups — skipped: covered by basal-implant-aftercare-cleaning (check-ups section) and peri-implantitis post
- [x] dental-implants-for-musicians-and-speakers — Wind instruments, singing and public speaking with implant teeth
- [x] joint-replacement-heart-valve-and-dental-implants — Knee/hip replacements, heart valves and antibiotic cover (general; refer to surgeon/cardiologist)
- [x] do-implant-teeth-feel-hot-and-cold — Sensation in implant teeth vs natural teeth; what sensitivity near an implant means
- [x] choosing-toothpaste-mouthwash-for-implants — What to use and avoid for implant teeth (no brand names)
- [x] sports-mouthguards-and-dental-implants — Cricket, kabaddi, gym and contact sports with implants; mouthguards and what to do after a knock
- [x] anaemia-and-dental-implant-surgery — Low haemoglobin before surgery: why it matters, which report to bring, planning with your doctor
- [x] dental-implants-after-a-stroke — Implants after a stroke: blood thinners, hand weakness and cleaning, timing (refer to neurologist)
- [x] fasting-and-dental-implant-surgery — Upvas, Ramzan or other fasts around surgery: medicines, eating and timing
- [x] acidity-reflux-and-dental-implants — Acidity/GERD: effect on natural teeth vs implant teeth, medicines, comfort after surgery
- [x] asthma-inhalers-and-dental-implants — Asthma and inhalers around implant surgery: what to bring, dry mouth, rinsing after inhaler use
- [x] helping-an-elderly-parent-look-after-implant-teeth — For sons/daughters: daily cleaning help, food, warning signs, check-up visits
- [x] jaw-joint-tmj-pain-and-dental-implants — Jaw joint pain, clicking or limited opening: how it affects implant planning and long appointments
- [~] implants-as-you-get-older-planning-ahead — skipped: covered by dental-implants-for-seniors and helping-an-elderly-parent-look-after-implant-teeth
- [x] implant-teeth-small-mouth-or-limited-opening — Small mouth or stiff jaw (e.g. after oral submucous fibrosis): what is possible and how visits are adapted
- [x] chronic-sinusitis-and-upper-jaw-implants — Sinus problems and allergies: does it matter for upper implants, what CBCT shows, when to see an ENT
- [x] antidepressants-anxiety-medicines-and-dental-implants — Depression or anxiety medicines and implants: dry mouth, healing, never stopping medicines (general)
- [x] dental-implants-after-bariatric-weight-loss-surgery — After weight-loss surgery: vitamins, small meals, healing and timing (refer to surgeon)
- [x] bp-medicines-swollen-gums-and-implants — BP and other medicines that make gums swell (e.g. amlodipine): effect around implants, cleaning, talking to your doctor
- [x] cold-fever-or-cough-before-implant-surgery — Feeling unwell before surgery day: when to postpone, what to tell the clinic, covid/flu-type illness
- [x] what-to-ask-your-physician-before-implants — Questions to take to your family doctor or specialist, and what information the implant dentist needs from them
- [x] pacemakers-heart-devices-and-dental-implants — Pacemakers/ICDs and dental equipment, blood thinners, planning with the cardiologist (general)
- [x] cholesterol-statins-and-dental-implants — Cholesterol medicines and implant healing: what is known, never stop them (general)
- [x] tuberculosis-treatment-and-dental-implants — During or after TB treatment: timing, medicine interactions, infection control (refer to chest physician)
- [x] thalassaemia-sickle-cell-and-dental-implants — Thalassaemia major and sickle cell disease: bone, infection, blood counts, planning with haematologist
- [x] oral-lichen-planus-mouth-ulcers-and-implants — Lichen planus and frequent mouth ulcers: sore gums, cleaning, check-ups, planning with a specialist (general)
- [x] bleeding-disorders-haemophilia-low-platelets-and-implants — Haemophilia, von Willebrand disease, low platelets (ITP): reports needed, planning with haematologist
- [x] migraine-headaches-and-long-dental-appointments — Migraine and implant visits: triggers, medicines to mention, breaks, aftercare
- [x] gout-uric-acid-medicines-and-dental-implants — Gout and uric acid medicines: painkillers, kidney function, flare-ups around surgery (general)
- [x] cleft-lip-palate-adults-and-dental-implants — Adults born with cleft lip or palate: missing teeth in the cleft area, bone, planning with the cleft team (general)
- [x] medicine-allergies-local-anaesthetic-penicillin-and-implant-surgery — Allergies to penicillin, painkillers or local anaesthetic: what to tell us, how alternatives are chosen
- [x] chronic-pain-long-term-painkillers-and-dental-implants — Daily painkillers (tramadol, gabapentin, regular NSAIDs) for back or nerve pain: kidneys, pain control after surgery (general)
- [x] isotretinoin-acne-medicine-and-dental-implants — Young adults on isotretinoin: dry lips and mouth, healing, timing of surgery (refer to dermatologist)
- [x] birth-control-pills-and-dental-implant-surgery — Hormonal contraceptives around extraction and implant surgery: dry socket, medicines that interact (general)
- [x] copd-breathing-problems-and-implant-surgery — COPD, chronic bronchitis or home oxygen: lying back, breathlessness, inhalers, timing (refer to chest physician)
- [ ] hearing-loss-poor-eyesight-and-implant-visits — Hard of hearing or low vision: hearing aids during treatment, written instructions, bringing a family member, aftercare you can follow
- [ ] recent-hospital-stay-or-surgery-before-implants — How long to wait after other surgery, a hospital stay or a serious illness before planned implant surgery (general)
- [ ] higher-body-weight-and-dental-implant-surgery — Higher body weight: chair comfort, sleep apnoea and breathing, diabetes and BP checks, healing (respectful, general)
- [ ] multiple-sclerosis-and-dental-implants — MS: fatigue, hand weakness and cleaning, steroid and disease-modifying medicines, timing around relapses (refer to neurologist)
- [ ] myasthenia-gravis-and-dental-implant-surgery — Myasthenia gravis: short morning visits, medicines and antibiotics that can worsen weakness, planning with the neurologist
- [ ] heart-failure-and-dental-implants — Heart failure: breathlessness lying back, water tablets and kidneys, timing when stable (refer to cardiologist)
- [ ] g6pd-deficiency-and-dental-implant-medicines — G6PD deficiency: medicines to avoid, safe painkillers and antibiotics, what to tell us (general)
- [ ] lithium-bipolar-medicines-and-implant-surgery — Lithium and other mood stabilisers: painkiller and antibiotic interactions, dry mouth, never stopping medicines (general)

## Done

- 2026-12-08: missing-front-tooth-implant, immediate-vs-delayed-implant-after-extraction,
  implant-crown-zirconia-vs-ceramic-vs-metal, implant-bridge-for-several-missing-teeth,
  what-happens-if-missing-tooth-not-replaced, dental-implant-or-root-canal,
  first-dental-implant-consultation, missing-back-teeth-molar-implants,
  dental-implants-osteoporosis-bone-medicines, peri-implantitis-signs-of-implant-problems
- 2026-12-09: dental-implant-healing-time-osseointegration, sinus-lift-explained,
  bone-loss-after-tooth-extraction-socket-preservation
- 2026-12-10: dental-implants-for-teeth-grinding-bruxism, mri-airport-scanners-and-dental-implants,
  titanium-vs-zirconia-implants
- 2026-12-11: mini-dental-implants, dental-implants-after-accident-young-adults,
  how-to-choose-implant-dentist-pune
- 2026-12-12: alcohol-and-dental-implants, implant-abutment-explained,
  replacing-old-bridge-with-implants
- 2026-12-13: dental-implants-for-thyroid-patients, what-to-do-night-before-implant-surgery,
  implant-vs-partial-denture-for-few-missing-teeth
- 2026-12-14: speaking-with-new-implant-teeth, congenitally-missing-teeth-implants,
  dental-implant-myths; added 9 new topics to the queue
- 2026-12-15: dental-implants-kidney-liver-conditions, temporary-teeth-during-implant-treatment,
  dental-implants-for-cancer-survivors-radiation
- 2026-12-16: dental-implant-insurance-and-reimbursement-india, dental-implants-pregnancy-breastfeeding,
  dental-implants-autoimmune-conditions; added 5 new topics to the queue (emi and marathi FAQ still wait for clinic input)
- 2026-12-17: dry-mouth-and-dental-implants, implant-crown-came-off-what-to-do,
  second-opinion-on-implant-treatment-plan; skipped 3 overlapping topics, added 2 new topics
- 2026-12-18: strong-gag-reflex-and-dental-implants, bad-breath-with-implants-or-fixed-teeth,
  bite-feels-off-after-new-implant-teeth (added to open PR 15); added 3 new topics
- 2026-12-19: dental-implants-parkinsons-epilepsy, black-triangle-gap-next-to-implant-crown,
  lower-front-teeth-implants-narrow-space; added 3 new topics
- 2026-12-20: braces-before-dental-implants, keeping-your-dental-implant-records,
  sleep-apnoea-snoring-and-dental-implants; skipped 3 overlapping topics, added 6 new topics
- 2026-12-21: getting-your-mouth-ready-before-implants, dental-implants-for-people-who-fear-the-dentist,
  whitening-teeth-with-implant-crowns; added 3 new topics
- 2026-12-22: vitamin-d-calcium-and-implant-healing, tooth-extraction-before-implants-what-to-expect, dental-implants-hepatitis-hiv; added 4 topics
- 2026-12-23: dental-implants-for-musicians-and-speakers, joint-replacement-heart-valve-and-dental-implants, do-implant-teeth-feel-hot-and-cold; skipped what-happens-at-implant-check-ups (overlap), added 3 topics
- 2026-12-24: choosing-toothpaste-mouthwash-for-implants, sports-mouthguards-and-dental-implants, anaemia-and-dental-implant-surgery; added 3 topics
- 2026-12-25: dental-implants-after-a-stroke, fasting-and-dental-implant-surgery, acidity-reflux-and-dental-implants; added 3 topics
- 2026-12-26: asthma-inhalers-and-dental-implants, helping-an-elderly-parent-look-after-implant-teeth, jaw-joint-tmj-pain-and-dental-implants; added 3 topics
- 2026-12-27: implant-teeth-small-mouth-or-limited-opening, chronic-sinusitis-and-upper-jaw-implants, antidepressants-anxiety-medicines-and-dental-implants; skipped implants-as-you-get-older-planning-ahead (overlap), added 4 topics
- 2026-12-28: dental-implants-after-bariatric-weight-loss-surgery, bp-medicines-swollen-gums-and-implants, cold-fever-or-cough-before-implant-surgery; added 3 topics
- 2026-12-29: what-to-ask-your-physician-before-implants, pacemakers-heart-devices-and-dental-implants, cholesterol-statins-and-dental-implants; added 3 topics
- 2026-12-30: tuberculosis-treatment-and-dental-implants, thalassaemia-sickle-cell-and-dental-implants, oral-lichen-planus-mouth-ulcers-and-implants; added 3 topics
- 2026-12-31: bleeding-disorders-haemophilia-low-platelets-and-implants, migraine-headaches-and-long-dental-appointments, gout-uric-acid-medicines-and-dental-implants; added 3 topics
- 2027-01-01: cleft-lip-palate-adults-and-dental-implants, medicine-allergies-local-anaesthetic-penicillin-and-implant-surgery, chronic-pain-long-term-painkillers-and-dental-implants; added 3 topics
- 2027-01-02: isotretinoin-acne-medicine-and-dental-implants, birth-control-pills-and-dental-implant-surgery, copd-breathing-problems-and-implant-surgery; added 3 topics
