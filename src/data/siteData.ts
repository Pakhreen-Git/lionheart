// Auto-extracted verbatim content from https://lionheart.nobrainer.co.nz
export interface ServiceCardItem {
  title: string;
  desc: string;
  href: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface DivisionData {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  summaryLine: string;
  icon: "shield" | "document" | "search" | "vehicle";
  h1: string;
  lead: string;
  heroBtn: string;
  marqueeWords: string[];
  image: string;
  services: ServiceCardItem[];
  whoFor: string[];
  faqs: FaqItem[];
  faqSub: string;
  ctaTitle: string;
  selectedService: string;
  otherDivisions: ServiceCardItem[];
}

export interface ServiceDetailData {
  slug: string;
  shortTitle: string;
  divisionSlug: string;
  divisionName: string;
  h1: string;
  lead: string;
  heroBtn: string;
  marqueeWords: string[];
  image: string;
  included: string[];
  whoWeWorkWith: string[];
  faqs: FaqItem[];
  faqHeading: string;
  faqSub: string;
  ctaTitle: string;
  selectedService: string;
  relatedServices: ServiceCardItem[];
}

export const DIVISIONS: DivisionData[] = [
  {
    "slug": "dunamis-protection",
    "number": "01",
    "name": "Dunamis Protection",
    "shortName": "Protection",
    "tagline": "Licensed guards for sites, events, venues and retail.",
    "summaryLine": "Static security guards · Event security · Hospitality & venue security · Retail security",
    "icon": "shield",
    "h1": "Your site, covered.",
    "lead": "Licensed security officers for construction sites, events, venues, retail and commercial property across Auckland. Static guards, mobile patrols and event crews, rostered to your hours.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Static security guards",
      "Event security",
      "Hospitality & venue security",
      "Retail security",
      "Mobile patrols",
      "Construction site security"
    ],
    "image": "/assets/lionheart/photos-event-team-hivis-684x1024.jpg",
    "services": [
      {
        "title": "Static security guards",
        "desc": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
        "href": "/static-security-guards/"
      },
      {
        "title": "Event security",
        "desc": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
        "href": "/event-security/"
      },
      {
        "title": "Hospitality & venue security",
        "desc": "Door staff who keep things calm, check IDs properly and protect your licence.",
        "href": "/hospitality-venue-security/"
      },
      {
        "title": "Retail security",
        "desc": "Loss-prevention officers who deter theft and keep your staff safe.",
        "href": "/retail-security/"
      },
      {
        "title": "Mobile patrols",
        "desc": "Patrol vehicles checking your property on a schedule, with alarm response.",
        "href": "/mobile-patrols/"
      },
      {
        "title": "Construction site security",
        "desc": "Guards and patrols that stop theft and trespass on building sites.",
        "href": "/construction-site-security/"
      }
    ],
    "whoFor": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqSub": "About Dunamis Protection.",
    "ctaTitle": "Get a protection quote.",
    "selectedService": "Protection",
    "otherDivisions": [
      {
        "title": "Dunamis Recovery",
        "desc": "Vehicle repossessions, asset recovery and field services.",
        "href": "/dunamis-recovery/"
      },
      {
        "title": "Dunamis Investigations",
        "desc": "Licensed private investigators. Confidential and discreet.",
        "href": "/dunamis-investigations/"
      },
      {
        "title": "Executive Protection & Transport",
        "desc": "Executive transport, VIP protection and secure transfers.",
        "href": "/executive-protection-transport/"
      }
    ]
  },
  {
    "slug": "dunamis-recovery",
    "number": "02",
    "name": "Dunamis Recovery",
    "shortName": "Recovery",
    "tagline": "Vehicle repossessions, asset recovery and field services.",
    "summaryLine": "Vehicle repossessions · Asset recovery · Field services · Debt recovery support",
    "icon": "document",
    "h1": "Assets back. Done right.",
    "lead": "Repossessions and asset recoveries for lenders, finance companies and dealers, carried out lawfully and respectfully, with clear reporting at every step.",
    "heroBtn": "Start a recovery",
    "marqueeWords": [
      "Vehicle repossessions",
      "Asset recovery",
      "Field services",
      "Debt recovery support"
    ],
    "image": "/assets/lionheart/photos-stock-debt-collection-letter-1024x684.jpg",
    "services": [
      {
        "title": "Vehicle repossessions",
        "desc": "Lawful recovery of vehicles under finance, carried out calmly and by the book.",
        "href": "/vehicle-repossessions/"
      },
      {
        "title": "Asset recovery",
        "desc": "Recovering equipment, machinery and goods owed to you.",
        "href": "/asset-recovery/"
      },
      {
        "title": "Field services",
        "desc": "Door-knocks, field calls and notices delivered in person.",
        "href": "/field-services/"
      },
      {
        "title": "Debt recovery support",
        "desc": "Field support for creditors and collection agencies.",
        "href": "/debt-recovery-support/"
      }
    ],
    "whoFor": [
      "Finance companies and lenders",
      "Car dealers and lease companies",
      "Law firms acting for creditors",
      "Businesses owed money or assets"
    ],
    "faqs": [
      {
        "q": "Is repossession legal?",
        "a": "Yes, when the finance agreement allows it and the right notices have been given. We check the paperwork before we act."
      },
      {
        "q": "How do fees work?",
        "a": "Fees depend on the job and location."
      },
      {
        "q": "Do you cover all of New Zealand?",
        "a": "We’re Auckland-based."
      },
      {
        "q": "I've been asked to return an asset. What should I do?",
        "a": "Call us. We’ll explain the next steps calmly and work out an arrangement where we can."
      }
    ],
    "faqSub": "About Dunamis Recovery.",
    "ctaTitle": "Start a recovery.",
    "selectedService": "Recovery",
    "otherDivisions": [
      {
        "title": "Dunamis Protection",
        "desc": "Licensed guards for sites, events, venues and retail.",
        "href": "/dunamis-protection/"
      },
      {
        "title": "Dunamis Investigations",
        "desc": "Licensed private investigators. Confidential and discreet.",
        "href": "/dunamis-investigations/"
      },
      {
        "title": "Executive Protection & Transport",
        "desc": "Executive transport, VIP protection and secure transfers.",
        "href": "/executive-protection-transport/"
      }
    ]
  },
  {
    "slug": "dunamis-investigations",
    "number": "03",
    "name": "Dunamis Investigations",
    "shortName": "Investigations",
    "tagline": "Licensed private investigators. Confidential and discreet.",
    "summaryLine": "Private investigations · Skip tracing · Surveillance · Process serving",
    "icon": "search",
    "h1": "Answers you can rely on.",
    "lead": "Licensed private investigators led by a former NZ Police officer. Surveillance, skip tracing, process serving and field enquiries, all handled in confidence.",
    "heroBtn": "Talk to an investigator",
    "marqueeWords": [
      "Private investigations",
      "Skip tracing",
      "Surveillance",
      "Process serving",
      "Field investigations"
    ],
    "image": "/assets/lionheart/photos-stock-investigator-camera-1024x684.jpg",
    "services": [
      {
        "title": "Private investigations",
        "desc": "Discreet, licensed investigations for personal and business matters.",
        "href": "/private-investigator-auckland/"
      },
      {
        "title": "Skip tracing",
        "desc": "Finding people who have moved on, for creditors, lawyers and families.",
        "href": "/skip-tracing/"
      },
      {
        "title": "Surveillance",
        "desc": "Lawful, discreet observation with clear evidence.",
        "href": "/surveillance/"
      },
      {
        "title": "Process serving",
        "desc": "Court documents served correctly, with an affidavit of service.",
        "href": "/process-serving/"
      },
      {
        "title": "Field investigations",
        "desc": "On-the-ground enquiries, interviews and statements.",
        "href": "/field-investigations/"
      }
    ],
    "whoFor": [
      "Lawyers and law firms",
      "Insurers and claims teams",
      "Employers and HR teams",
      "Private individuals"
    ],
    "faqs": [
      {
        "q": "Are you licensed?",
        "a": "Yes. Our investigators hold PSPLA private investigator licences. Details are in the footer."
      },
      {
        "q": "Is my enquiry confidential?",
        "a": "Yes. Everything you tell us stays between you and the investigator handling your case."
      },
      {
        "q": "How much does an investigation cost?",
        "a": "We quote after a free, confidential first conversation, so you know the cost before work starts."
      },
      {
        "q": "Will the evidence stand up in court?",
        "a": "We gather evidence lawfully and write reports ready for court and tribunal use."
      }
    ],
    "faqSub": "About Dunamis Investigations.",
    "ctaTitle": "Talk to an investigator.",
    "selectedService": "Investigations",
    "otherDivisions": [
      {
        "title": "Dunamis Protection",
        "desc": "Licensed guards for sites, events, venues and retail.",
        "href": "/dunamis-protection/"
      },
      {
        "title": "Dunamis Recovery",
        "desc": "Vehicle repossessions, asset recovery and field services.",
        "href": "/dunamis-recovery/"
      },
      {
        "title": "Executive Protection & Transport",
        "desc": "Executive transport, VIP protection and secure transfers.",
        "href": "/executive-protection-transport/"
      }
    ]
  },
  {
    "slug": "executive-protection-transport",
    "number": "04",
    "name": "Executive Protection & Transport",
    "shortName": "Transport",
    "tagline": "Executive transport, VIP protection and secure transfers.",
    "summaryLine": "Executive transport · VIP & personal protection · Secure transfers · Corporate & event transport",
    "icon": "vehicle",
    "h1": "Private. Protected.",
    "lead": "Vetted, licensed drivers and close-protection officers for executives, VIPs, touring talent and corporate events. Discreet, on time, and planned in advance.",
    "heroBtn": "Book transport",
    "marqueeWords": [
      "Executive transport",
      "VIP & personal protection",
      "Secure transfers",
      "Corporate & event transport"
    ],
    "image": "/assets/lionheart/photos-executive-transport-vehicle-escort-1024x684.jpg",
    "services": [
      {
        "title": "Executive transport",
        "desc": "Chauffeured transport with a security-trained driver.",
        "href": "/executive-transport/"
      },
      {
        "title": "VIP & personal protection",
        "desc": "Close protection for people who need it, at home or on the move.",
        "href": "/vip-personal-protection/"
      },
      {
        "title": "Secure transfers",
        "desc": "Moving valuables, documents and people safely.",
        "href": "/secure-transfers/"
      },
      {
        "title": "Corporate & event transport",
        "desc": "Coordinated transport and security for conferences and events.",
        "href": "/corporate-event-transport/"
      }
    ],
    "whoFor": [
      "Corporate executives",
      "VIPs and visiting talent",
      "Event promoters",
      "Families needing personal protection"
    ],
    "faqs": [
      {
        "q": "How far ahead should I book?",
        "a": "As early as you can. Short-notice bookings are possible: call 0800 386 267."
      },
      {
        "q": "Are drivers security-trained?",
        "a": "Yes. Drivers are vetted, licensed security personnel."
      },
      {
        "q": "Is everything confidential?",
        "a": "Yes. Itineraries and client names are shared only with the team on the job."
      }
    ],
    "faqSub": "About Executive Protection & Transport.",
    "ctaTitle": "Book transport.",
    "selectedService": "Executive transport",
    "otherDivisions": [
      {
        "title": "Dunamis Protection",
        "desc": "Licensed guards for sites, events, venues and retail.",
        "href": "/dunamis-protection/"
      },
      {
        "title": "Dunamis Recovery",
        "desc": "Vehicle repossessions, asset recovery and field services.",
        "href": "/dunamis-recovery/"
      },
      {
        "title": "Dunamis Investigations",
        "desc": "Licensed private investigators. Confidential and discreet.",
        "href": "/dunamis-investigations/"
      }
    ]
  }
];

export const SERVICES: ServiceDetailData[] = [
  {
    "slug": "static-security-guards",
    "shortTitle": "Static security guards",
    "divisionSlug": "dunamis-protection",
    "divisionName": "Dunamis Protection",
    "h1": "Static security guards Auckland",
    "lead": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Static security guards",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-team-of-three-venue-819x1024.jpg",
    "included": [
      "Access control and front-of-house",
      "Site lock-up, unlock and alarm response",
      "Incident reports after every shift",
      "Short-notice and long-term rosters"
    ],
    "whoWeWorkWith": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqHeading": "Questions about static security guards.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Protection",
    "relatedServices": [
      {
        "title": "Event security",
        "desc": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
        "href": "/event-security/"
      },
      {
        "title": "Hospitality & venue security",
        "desc": "Door staff who keep things calm, check IDs properly and protect your licence.",
        "href": "/hospitality-venue-security/"
      },
      {
        "title": "Retail security",
        "desc": "Loss-prevention officers who deter theft and keep your staff safe.",
        "href": "/retail-security/"
      }
    ]
  },
  {
    "slug": "event-security",
    "shortTitle": "Event security",
    "divisionSlug": "dunamis-protection",
    "divisionName": "Dunamis Protection",
    "h1": "Event security Auckland",
    "lead": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Event security",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-event-guard-crowd-684x1024.jpg",
    "included": [
      "Event security plans and briefings",
      "Bag checks, wristbands and gate control",
      "Crowd and alcohol management",
      "Liaison with police, medics and venue staff"
    ],
    "whoWeWorkWith": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqHeading": "Questions about event security.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Protection",
    "relatedServices": [
      {
        "title": "Static security guards",
        "desc": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
        "href": "/static-security-guards/"
      },
      {
        "title": "Hospitality & venue security",
        "desc": "Door staff who keep things calm, check IDs properly and protect your licence.",
        "href": "/hospitality-venue-security/"
      },
      {
        "title": "Retail security",
        "desc": "Loss-prevention officers who deter theft and keep your staff safe.",
        "href": "/retail-security/"
      }
    ]
  },
  {
    "slug": "hospitality-venue-security",
    "shortTitle": "Hospitality & venue security",
    "divisionSlug": "dunamis-protection",
    "divisionName": "Dunamis Protection",
    "h1": "Hospitality & venue security Auckland",
    "lead": "Door staff who keep things calm, check IDs properly and protect your licence.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Hospitality & venue security",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-venue-door-team-kong-1020x1024.jpg",
    "included": [
      "ID checks and host responsibility",
      "De-escalation first, every time",
      "Incident logs for licence compliance",
      "Friday and Saturday rosters"
    ],
    "whoWeWorkWith": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqHeading": "Questions about hospitality & venue security.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Protection",
    "relatedServices": [
      {
        "title": "Static security guards",
        "desc": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
        "href": "/static-security-guards/"
      },
      {
        "title": "Event security",
        "desc": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
        "href": "/event-security/"
      },
      {
        "title": "Retail security",
        "desc": "Loss-prevention officers who deter theft and keep your staff safe.",
        "href": "/retail-security/"
      }
    ]
  },
  {
    "slug": "retail-security",
    "shortTitle": "Retail security",
    "divisionSlug": "dunamis-protection",
    "divisionName": "Dunamis Protection",
    "h1": "Retail security Auckland",
    "lead": "Loss-prevention officers who deter theft and keep your staff safe.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Retail security",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-team-of-three-venue-819x1024.jpg",
    "included": [
      "Uniformed or plain-clothes officers",
      "Trespass notices handled properly",
      "Staff safety and de-escalation",
      "Evidence ready for police"
    ],
    "whoWeWorkWith": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqHeading": "Questions about retail security.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Protection",
    "relatedServices": [
      {
        "title": "Static security guards",
        "desc": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
        "href": "/static-security-guards/"
      },
      {
        "title": "Event security",
        "desc": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
        "href": "/event-security/"
      },
      {
        "title": "Hospitality & venue security",
        "desc": "Door staff who keep things calm, check IDs properly and protect your licence.",
        "href": "/hospitality-venue-security/"
      }
    ]
  },
  {
    "slug": "mobile-patrols",
    "shortTitle": "Mobile patrols",
    "divisionSlug": "dunamis-protection",
    "divisionName": "Dunamis Protection",
    "h1": "Mobile patrols Auckland",
    "lead": "Patrol vehicles checking your property on a schedule, with alarm response.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Mobile patrols",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-night-patrol-street-684x1024.jpg",
    "included": [
      "Scheduled and random patrols",
      "Alarm response and key holding",
      "Lock-up and unlock services",
      "Photo reports after each visit"
    ],
    "whoWeWorkWith": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqHeading": "Questions about mobile patrols.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Protection",
    "relatedServices": [
      {
        "title": "Static security guards",
        "desc": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
        "href": "/static-security-guards/"
      },
      {
        "title": "Event security",
        "desc": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
        "href": "/event-security/"
      },
      {
        "title": "Hospitality & venue security",
        "desc": "Door staff who keep things calm, check IDs properly and protect your licence.",
        "href": "/hospitality-venue-security/"
      }
    ]
  },
  {
    "slug": "construction-site-security",
    "shortTitle": "Construction site security",
    "divisionSlug": "dunamis-protection",
    "divisionName": "Dunamis Protection",
    "h1": "Construction site security Auckland",
    "lead": "Guards and patrols that stop theft and trespass on building sites.",
    "heroBtn": "Get a protection quote",
    "marqueeWords": [
      "Construction site security",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-event-team-hivis-684x1024.jpg",
    "included": [
      "After-hours static guards",
      "Patrols between shifts",
      "Gate and delivery control",
      "Health & safety inducted officers"
    ],
    "whoWeWorkWith": [
      "Event organisers and promoters",
      "Venues, bars and hospitality",
      "Retail and shopping centres",
      "Construction and property managers",
      "Councils and community organisations"
    ],
    "faqs": [
      {
        "q": "How fast can you start?",
        "a": "Often within 24 hours for a standard site. Call 0800 386 267 for anything urgent."
      },
      {
        "q": "Are your guards licensed?",
        "a": "Yes. Every officer holds a current PSPLA certificate of approval. Licence details are in the footer, with a link to the public register."
      },
      {
        "q": "Do you need a long contract?",
        "a": "No. We cover one-off events, short jobs and ongoing contracts."
      },
      {
        "q": "Which areas do you cover?",
        "a": "Auckland and surrounding regions. Ask us about sites further afield."
      }
    ],
    "faqHeading": "Questions about construction site security.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Protection",
    "relatedServices": [
      {
        "title": "Static security guards",
        "desc": "Uniformed, licensed officers on site for as long as you need: day, night or around the clock.",
        "href": "/static-security-guards/"
      },
      {
        "title": "Event security",
        "desc": "Crowd management, door staff and response teams for festivals, concerts, sports and community events.",
        "href": "/event-security/"
      },
      {
        "title": "Hospitality & venue security",
        "desc": "Door staff who keep things calm, check IDs properly and protect your licence.",
        "href": "/hospitality-venue-security/"
      }
    ]
  },
  {
    "slug": "vehicle-repossessions",
    "shortTitle": "Vehicle repossessions",
    "divisionSlug": "dunamis-recovery",
    "divisionName": "Dunamis Recovery",
    "h1": "Vehicle repossessions Auckland",
    "lead": "Lawful recovery of vehicles under finance, carried out calmly and by the book.",
    "heroBtn": "Start a recovery",
    "marqueeWords": [
      "Vehicle repossessions",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-executive-fleet-building-1024x684.jpg",
    "included": [
      "Work to the CCCFA and the PPSA",
      "Locate, recover, store and report",
      "Respectful contact with the debtor",
      "Photo condition reports"
    ],
    "whoWeWorkWith": [
      "Finance companies and lenders",
      "Car dealers and lease companies",
      "Law firms acting for creditors",
      "Businesses owed money or assets"
    ],
    "faqs": [
      {
        "q": "Is repossession legal?",
        "a": "Yes, when the finance agreement allows it and the right notices have been given. We check the paperwork before we act."
      },
      {
        "q": "How do fees work?",
        "a": "Fees depend on the job and location."
      },
      {
        "q": "Do you cover all of New Zealand?",
        "a": "We’re Auckland-based."
      },
      {
        "q": "I've been asked to return an asset. What should I do?",
        "a": "Call us. We’ll explain the next steps calmly and work out an arrangement where we can."
      }
    ],
    "faqHeading": "Questions about vehicle repossessions.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Recovery",
    "relatedServices": [
      {
        "title": "Asset recovery",
        "desc": "Recovering equipment, machinery and goods owed to you.",
        "href": "/asset-recovery/"
      },
      {
        "title": "Field services",
        "desc": "Door-knocks, field calls and notices delivered in person.",
        "href": "/field-services/"
      },
      {
        "title": "Debt recovery support",
        "desc": "Field support for creditors and collection agencies.",
        "href": "/debt-recovery-support/"
      }
    ]
  },
  {
    "slug": "asset-recovery",
    "shortTitle": "Asset recovery",
    "divisionSlug": "dunamis-recovery",
    "divisionName": "Dunamis Recovery",
    "h1": "Asset recovery Auckland",
    "lead": "Recovering equipment, machinery and goods owed to you.",
    "heroBtn": "Start a recovery",
    "marqueeWords": [
      "Asset recovery",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-stock-debt-collection-letter-1024x684.jpg",
    "included": [
      "Plant, equipment and stock",
      "Coordinated transport and storage",
      "Inventory and condition records",
      "Chain-of-custody paperwork"
    ],
    "whoWeWorkWith": [
      "Finance companies and lenders",
      "Car dealers and lease companies",
      "Law firms acting for creditors",
      "Businesses owed money or assets"
    ],
    "faqs": [
      {
        "q": "Is repossession legal?",
        "a": "Yes, when the finance agreement allows it and the right notices have been given. We check the paperwork before we act."
      },
      {
        "q": "How do fees work?",
        "a": "Fees depend on the job and location."
      },
      {
        "q": "Do you cover all of New Zealand?",
        "a": "We’re Auckland-based."
      },
      {
        "q": "I've been asked to return an asset. What should I do?",
        "a": "Call us. We’ll explain the next steps calmly and work out an arrangement where we can."
      }
    ],
    "faqHeading": "Questions about asset recovery.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Recovery",
    "relatedServices": [
      {
        "title": "Vehicle repossessions",
        "desc": "Lawful recovery of vehicles under finance, carried out calmly and by the book.",
        "href": "/vehicle-repossessions/"
      },
      {
        "title": "Field services",
        "desc": "Door-knocks, field calls and notices delivered in person.",
        "href": "/field-services/"
      },
      {
        "title": "Debt recovery support",
        "desc": "Field support for creditors and collection agencies.",
        "href": "/debt-recovery-support/"
      }
    ]
  },
  {
    "slug": "field-services",
    "shortTitle": "Field services",
    "divisionSlug": "dunamis-recovery",
    "divisionName": "Dunamis Recovery",
    "h1": "Field services Auckland",
    "lead": "Door-knocks, field calls and notices delivered in person.",
    "heroBtn": "Start a recovery",
    "marqueeWords": [
      "Field services",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-night-patrol-street-684x1024.jpg",
    "included": [
      "Field calls and welfare checks",
      "Notices and demands delivered",
      "Debtor contact and arrangements",
      "Same-day reporting"
    ],
    "whoWeWorkWith": [
      "Finance companies and lenders",
      "Car dealers and lease companies",
      "Law firms acting for creditors",
      "Businesses owed money or assets"
    ],
    "faqs": [
      {
        "q": "Is repossession legal?",
        "a": "Yes, when the finance agreement allows it and the right notices have been given. We check the paperwork before we act."
      },
      {
        "q": "How do fees work?",
        "a": "Fees depend on the job and location."
      },
      {
        "q": "Do you cover all of New Zealand?",
        "a": "We’re Auckland-based."
      },
      {
        "q": "I've been asked to return an asset. What should I do?",
        "a": "Call us. We’ll explain the next steps calmly and work out an arrangement where we can."
      }
    ],
    "faqHeading": "Questions about field services.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Recovery",
    "relatedServices": [
      {
        "title": "Vehicle repossessions",
        "desc": "Lawful recovery of vehicles under finance, carried out calmly and by the book.",
        "href": "/vehicle-repossessions/"
      },
      {
        "title": "Asset recovery",
        "desc": "Recovering equipment, machinery and goods owed to you.",
        "href": "/asset-recovery/"
      },
      {
        "title": "Debt recovery support",
        "desc": "Field support for creditors and collection agencies.",
        "href": "/debt-recovery-support/"
      }
    ]
  },
  {
    "slug": "debt-recovery-support",
    "shortTitle": "Debt recovery support",
    "divisionSlug": "dunamis-recovery",
    "divisionName": "Dunamis Recovery",
    "h1": "Debt recovery support Auckland",
    "lead": "Field support for creditors and collection agencies.",
    "heroBtn": "Start a recovery",
    "marqueeWords": [
      "Debt recovery support",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-stock-debt-collection-letter-1024x684.jpg",
    "included": [
      "Locating debtors",
      "Payment arrangement visits",
      "Asset identification",
      "Evidence for court action"
    ],
    "whoWeWorkWith": [
      "Finance companies and lenders",
      "Car dealers and lease companies",
      "Law firms acting for creditors",
      "Businesses owed money or assets"
    ],
    "faqs": [
      {
        "q": "Is repossession legal?",
        "a": "Yes, when the finance agreement allows it and the right notices have been given. We check the paperwork before we act."
      },
      {
        "q": "How do fees work?",
        "a": "Fees depend on the job and location."
      },
      {
        "q": "Do you cover all of New Zealand?",
        "a": "We’re Auckland-based."
      },
      {
        "q": "I've been asked to return an asset. What should I do?",
        "a": "Call us. We’ll explain the next steps calmly and work out an arrangement where we can."
      }
    ],
    "faqHeading": "Questions about debt recovery support.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Recovery",
    "relatedServices": [
      {
        "title": "Vehicle repossessions",
        "desc": "Lawful recovery of vehicles under finance, carried out calmly and by the book.",
        "href": "/vehicle-repossessions/"
      },
      {
        "title": "Asset recovery",
        "desc": "Recovering equipment, machinery and goods owed to you.",
        "href": "/asset-recovery/"
      },
      {
        "title": "Field services",
        "desc": "Door-knocks, field calls and notices delivered in person.",
        "href": "/field-services/"
      }
    ]
  },
  {
    "slug": "private-investigator-auckland",
    "shortTitle": "Private investigations",
    "divisionSlug": "dunamis-investigations",
    "divisionName": "Dunamis Investigations",
    "h1": "Private investigator Auckland",
    "lead": "Discreet, licensed investigations for personal and business matters.",
    "heroBtn": "Talk to an investigator",
    "marqueeWords": [
      "Private investigations",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-stock-investigator-camera-1024x684.jpg",
    "included": [
      "Background and due-diligence checks",
      "Employee and workplace enquiries",
      "Insurance and fraud enquiries",
      "Written, evidence-ready reports"
    ],
    "whoWeWorkWith": [
      "Lawyers and law firms",
      "Insurers and claims teams",
      "Employers and HR teams",
      "Private individuals"
    ],
    "faqs": [
      {
        "q": "Are you licensed?",
        "a": "Yes. Our investigators hold PSPLA private investigator licences. Details are in the footer."
      },
      {
        "q": "Is my enquiry confidential?",
        "a": "Yes. Everything you tell us stays between you and the investigator handling your case."
      },
      {
        "q": "How much does an investigation cost?",
        "a": "We quote after a free, confidential first conversation, so you know the cost before work starts."
      },
      {
        "q": "Will the evidence stand up in court?",
        "a": "We gather evidence lawfully and write reports ready for court and tribunal use."
      }
    ],
    "faqHeading": "Questions about private investigations.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Investigations",
    "relatedServices": [
      {
        "title": "Skip tracing",
        "desc": "Finding people who have moved on, for creditors, lawyers and families.",
        "href": "/skip-tracing/"
      },
      {
        "title": "Surveillance",
        "desc": "Lawful, discreet observation with clear evidence.",
        "href": "/surveillance/"
      },
      {
        "title": "Process serving",
        "desc": "Court documents served correctly, with an affidavit of service.",
        "href": "/process-serving/"
      }
    ]
  },
  {
    "slug": "skip-tracing",
    "shortTitle": "Skip tracing",
    "divisionSlug": "dunamis-investigations",
    "divisionName": "Dunamis Investigations",
    "h1": "Skip tracing Auckland",
    "lead": "Finding people who have moved on, for creditors, lawyers and families.",
    "heroBtn": "Talk to an investigator",
    "marqueeWords": [
      "Skip tracing",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-stock-investigator-camera-1024x684.jpg",
    "included": [
      "Locate debtors and witnesses",
      "Address verification",
      "Lawful data sources only",
      "Fast turnaround"
    ],
    "whoWeWorkWith": [
      "Lawyers and law firms",
      "Insurers and claims teams",
      "Employers and HR teams",
      "Private individuals"
    ],
    "faqs": [
      {
        "q": "Are you licensed?",
        "a": "Yes. Our investigators hold PSPLA private investigator licences. Details are in the footer."
      },
      {
        "q": "Is my enquiry confidential?",
        "a": "Yes. Everything you tell us stays between you and the investigator handling your case."
      },
      {
        "q": "How much does an investigation cost?",
        "a": "We quote after a free, confidential first conversation, so you know the cost before work starts."
      },
      {
        "q": "Will the evidence stand up in court?",
        "a": "We gather evidence lawfully and write reports ready for court and tribunal use."
      }
    ],
    "faqHeading": "Questions about skip tracing.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Investigations",
    "relatedServices": [
      {
        "title": "Private investigations",
        "desc": "Discreet, licensed investigations for personal and business matters.",
        "href": "/private-investigator-auckland/"
      },
      {
        "title": "Surveillance",
        "desc": "Lawful, discreet observation with clear evidence.",
        "href": "/surveillance/"
      },
      {
        "title": "Process serving",
        "desc": "Court documents served correctly, with an affidavit of service.",
        "href": "/process-serving/"
      }
    ]
  },
  {
    "slug": "surveillance",
    "shortTitle": "Surveillance",
    "divisionSlug": "dunamis-investigations",
    "divisionName": "Dunamis Investigations",
    "h1": "Surveillance Auckland",
    "lead": "Lawful, discreet observation with clear evidence.",
    "heroBtn": "Talk to an investigator",
    "marqueeWords": [
      "Surveillance",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-stock-investigator-camera-1024x684.jpg",
    "included": [
      "Static and mobile surveillance",
      "Time-stamped photo and video",
      "Insurance and ACC claims",
      "Court-ready reporting"
    ],
    "whoWeWorkWith": [
      "Lawyers and law firms",
      "Insurers and claims teams",
      "Employers and HR teams",
      "Private individuals"
    ],
    "faqs": [
      {
        "q": "Are you licensed?",
        "a": "Yes. Our investigators hold PSPLA private investigator licences. Details are in the footer."
      },
      {
        "q": "Is my enquiry confidential?",
        "a": "Yes. Everything you tell us stays between you and the investigator handling your case."
      },
      {
        "q": "How much does an investigation cost?",
        "a": "We quote after a free, confidential first conversation, so you know the cost before work starts."
      },
      {
        "q": "Will the evidence stand up in court?",
        "a": "We gather evidence lawfully and write reports ready for court and tribunal use."
      }
    ],
    "faqHeading": "Questions about surveillance.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Investigations",
    "relatedServices": [
      {
        "title": "Private investigations",
        "desc": "Discreet, licensed investigations for personal and business matters.",
        "href": "/private-investigator-auckland/"
      },
      {
        "title": "Skip tracing",
        "desc": "Finding people who have moved on, for creditors, lawyers and families.",
        "href": "/skip-tracing/"
      },
      {
        "title": "Process serving",
        "desc": "Court documents served correctly, with an affidavit of service.",
        "href": "/process-serving/"
      }
    ]
  },
  {
    "slug": "process-serving",
    "shortTitle": "Process serving",
    "divisionSlug": "dunamis-investigations",
    "divisionName": "Dunamis Investigations",
    "h1": "Process serving Auckland",
    "lead": "Court documents served correctly, with an affidavit of service.",
    "heroBtn": "Talk to an investigator",
    "marqueeWords": [
      "Process serving",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-stock-debt-collection-letter-1024x684.jpg",
    "included": [
      "Auckland-wide service",
      "Multiple attempts included",
      "Affidavits of service",
      "Urgent same-day service"
    ],
    "whoWeWorkWith": [
      "Lawyers and law firms",
      "Insurers and claims teams",
      "Employers and HR teams",
      "Private individuals"
    ],
    "faqs": [
      {
        "q": "Are you licensed?",
        "a": "Yes. Our investigators hold PSPLA private investigator licences. Details are in the footer."
      },
      {
        "q": "Is my enquiry confidential?",
        "a": "Yes. Everything you tell us stays between you and the investigator handling your case."
      },
      {
        "q": "How much does an investigation cost?",
        "a": "We quote after a free, confidential first conversation, so you know the cost before work starts."
      },
      {
        "q": "Will the evidence stand up in court?",
        "a": "We gather evidence lawfully and write reports ready for court and tribunal use."
      }
    ],
    "faqHeading": "Questions about process serving.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Investigations",
    "relatedServices": [
      {
        "title": "Private investigations",
        "desc": "Discreet, licensed investigations for personal and business matters.",
        "href": "/private-investigator-auckland/"
      },
      {
        "title": "Skip tracing",
        "desc": "Finding people who have moved on, for creditors, lawyers and families.",
        "href": "/skip-tracing/"
      },
      {
        "title": "Surveillance",
        "desc": "Lawful, discreet observation with clear evidence.",
        "href": "/surveillance/"
      }
    ]
  },
  {
    "slug": "field-investigations",
    "shortTitle": "Field investigations",
    "divisionSlug": "dunamis-investigations",
    "divisionName": "Dunamis Investigations",
    "h1": "Field investigations Auckland",
    "lead": "On-the-ground enquiries, interviews and statements.",
    "heroBtn": "Talk to an investigator",
    "marqueeWords": [
      "Field investigations",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-night-patrol-street-684x1024.jpg",
    "included": [
      "Witness interviews and statements",
      "Scene and site enquiries",
      "Neighbourhood canvassing",
      "Detailed field reports"
    ],
    "whoWeWorkWith": [
      "Lawyers and law firms",
      "Insurers and claims teams",
      "Employers and HR teams",
      "Private individuals"
    ],
    "faqs": [
      {
        "q": "Are you licensed?",
        "a": "Yes. Our investigators hold PSPLA private investigator licences. Details are in the footer."
      },
      {
        "q": "Is my enquiry confidential?",
        "a": "Yes. Everything you tell us stays between you and the investigator handling your case."
      },
      {
        "q": "How much does an investigation cost?",
        "a": "We quote after a free, confidential first conversation, so you know the cost before work starts."
      },
      {
        "q": "Will the evidence stand up in court?",
        "a": "We gather evidence lawfully and write reports ready for court and tribunal use."
      }
    ],
    "faqHeading": "Questions about field investigations.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Investigations",
    "relatedServices": [
      {
        "title": "Private investigations",
        "desc": "Discreet, licensed investigations for personal and business matters.",
        "href": "/private-investigator-auckland/"
      },
      {
        "title": "Skip tracing",
        "desc": "Finding people who have moved on, for creditors, lawyers and families.",
        "href": "/skip-tracing/"
      },
      {
        "title": "Surveillance",
        "desc": "Lawful, discreet observation with clear evidence.",
        "href": "/surveillance/"
      }
    ]
  },
  {
    "slug": "executive-transport",
    "shortTitle": "Executive transport",
    "divisionSlug": "executive-protection-transport",
    "divisionName": "Executive Protection & Transport",
    "h1": "Executive transport Auckland",
    "lead": "Chauffeured transport with a security-trained driver.",
    "heroBtn": "Book transport",
    "marqueeWords": [
      "Executive transport",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-executive-fleet-building-1024x684.jpg",
    "included": [
      "Airport transfers",
      "Meetings and roadshows",
      "Route planning",
      "Discreet, vetted drivers"
    ],
    "whoWeWorkWith": [
      "Corporate executives",
      "VIPs and visiting talent",
      "Event promoters",
      "Families needing personal protection"
    ],
    "faqs": [
      {
        "q": "How far ahead should I book?",
        "a": "As early as you can. Short-notice bookings are possible: call 0800 386 267."
      },
      {
        "q": "Are drivers security-trained?",
        "a": "Yes. Drivers are vetted, licensed security personnel."
      },
      {
        "q": "Is everything confidential?",
        "a": "Yes. Itineraries and client names are shared only with the team on the job."
      }
    ],
    "faqHeading": "Questions about executive transport.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Executive transport",
    "relatedServices": [
      {
        "title": "VIP & personal protection",
        "desc": "Close protection for people who need it, at home or on the move.",
        "href": "/vip-personal-protection/"
      },
      {
        "title": "Secure transfers",
        "desc": "Moving valuables, documents and people safely.",
        "href": "/secure-transfers/"
      },
      {
        "title": "Corporate & event transport",
        "desc": "Coordinated transport and security for conferences and events.",
        "href": "/corporate-event-transport/"
      }
    ]
  },
  {
    "slug": "vip-personal-protection",
    "shortTitle": "VIP & personal protection",
    "divisionSlug": "executive-protection-transport",
    "divisionName": "Executive Protection & Transport",
    "h1": "VIP & personal protection Auckland",
    "lead": "Close protection for people who need it, at home or on the move.",
    "heroBtn": "Book transport",
    "marqueeWords": [
      "VIP & personal protection",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-red-carpet-close-protection-684x1024.jpg",
    "included": [
      "Risk assessment before the job",
      "Close-protection officers",
      "Residential protection",
      "Low-profile or visible, as you prefer"
    ],
    "whoWeWorkWith": [
      "Corporate executives",
      "VIPs and visiting talent",
      "Event promoters",
      "Families needing personal protection"
    ],
    "faqs": [
      {
        "q": "How far ahead should I book?",
        "a": "As early as you can. Short-notice bookings are possible: call 0800 386 267."
      },
      {
        "q": "Are drivers security-trained?",
        "a": "Yes. Drivers are vetted, licensed security personnel."
      },
      {
        "q": "Is everything confidential?",
        "a": "Yes. Itineraries and client names are shared only with the team on the job."
      }
    ],
    "faqHeading": "Questions about vip & personal protection.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Executive transport",
    "relatedServices": [
      {
        "title": "Executive transport",
        "desc": "Chauffeured transport with a security-trained driver.",
        "href": "/executive-transport/"
      },
      {
        "title": "Secure transfers",
        "desc": "Moving valuables, documents and people safely.",
        "href": "/secure-transfers/"
      },
      {
        "title": "Corporate & event transport",
        "desc": "Coordinated transport and security for conferences and events.",
        "href": "/corporate-event-transport/"
      }
    ]
  },
  {
    "slug": "secure-transfers",
    "shortTitle": "Secure transfers",
    "divisionSlug": "executive-protection-transport",
    "divisionName": "Executive Protection & Transport",
    "h1": "Secure transfers Auckland",
    "lead": "Moving valuables, documents and people safely.",
    "heroBtn": "Book transport",
    "marqueeWords": [
      "Secure transfers",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-executive-transport-vehicle-escort-1024x684.jpg",
    "included": [
      "Valuables escorts",
      "Document courier with custody record",
      "Planned, varied routes",
      "Two-officer teams available"
    ],
    "whoWeWorkWith": [
      "Corporate executives",
      "VIPs and visiting talent",
      "Event promoters",
      "Families needing personal protection"
    ],
    "faqs": [
      {
        "q": "How far ahead should I book?",
        "a": "As early as you can. Short-notice bookings are possible: call 0800 386 267."
      },
      {
        "q": "Are drivers security-trained?",
        "a": "Yes. Drivers are vetted, licensed security personnel."
      },
      {
        "q": "Is everything confidential?",
        "a": "Yes. Itineraries and client names are shared only with the team on the job."
      }
    ],
    "faqHeading": "Questions about secure transfers.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Executive transport",
    "relatedServices": [
      {
        "title": "Executive transport",
        "desc": "Chauffeured transport with a security-trained driver.",
        "href": "/executive-transport/"
      },
      {
        "title": "VIP & personal protection",
        "desc": "Close protection for people who need it, at home or on the move.",
        "href": "/vip-personal-protection/"
      },
      {
        "title": "Corporate & event transport",
        "desc": "Coordinated transport and security for conferences and events.",
        "href": "/corporate-event-transport/"
      }
    ]
  },
  {
    "slug": "corporate-event-transport",
    "shortTitle": "Corporate & event transport",
    "divisionSlug": "executive-protection-transport",
    "divisionName": "Executive Protection & Transport",
    "h1": "Corporate & event transport Auckland",
    "lead": "Coordinated transport and security for conferences and events.",
    "heroBtn": "Book transport",
    "marqueeWords": [
      "Corporate & event transport",
      "Licensed",
      "24/7",
      "Auckland"
    ],
    "image": "/assets/lionheart/photos-red-carpet-close-protection-684x1024.jpg",
    "included": [
      "Guest and talent movements",
      "Venue arrival and departure plans",
      "Liaison with event security",
      "One point of contact"
    ],
    "whoWeWorkWith": [
      "Corporate executives",
      "VIPs and visiting talent",
      "Event promoters",
      "Families needing personal protection"
    ],
    "faqs": [
      {
        "q": "How far ahead should I book?",
        "a": "As early as you can. Short-notice bookings are possible: call 0800 386 267."
      },
      {
        "q": "Are drivers security-trained?",
        "a": "Yes. Drivers are vetted, licensed security personnel."
      },
      {
        "q": "Is everything confidential?",
        "a": "Yes. Itineraries and client names are shared only with the team on the job."
      }
    ],
    "faqHeading": "Questions about corporate & event transport.",
    "faqSub": "Can’t see yours? Call 0800 386 267.",
    "ctaTitle": "Tell us what's happening.",
    "selectedService": "Executive transport",
    "relatedServices": [
      {
        "title": "Executive transport",
        "desc": "Chauffeured transport with a security-trained driver.",
        "href": "/executive-transport/"
      },
      {
        "title": "VIP & personal protection",
        "desc": "Close protection for people who need it, at home or on the move.",
        "href": "/vip-personal-protection/"
      },
      {
        "title": "Secure transfers",
        "desc": "Moving valuables, documents and people safely.",
        "href": "/secure-transfers/"
      }
    ]
  }
];

export const CLIENT_LOGOS = [
  { name: "Gordys", src: "/assets/lionheart/clients-knockout-gordys.png" },
  { name: "Midtown Bar", src: "/assets/lionheart/clients-knockout-midtown-bar.png" },
  { name: "The Mates Bar", src: "/assets/lionheart/clients-knockout-the-mates-bar.png" },
  { name: "The Bar Jack Conway", src: "/assets/lionheart/clients-knockout-the-bar-jack-conway.png" },
  { name: "Our Local", src: "/assets/lionheart/clients-knockout-our-local.png" },
  { name: "Paraoa Brewing", src: "/assets/lionheart/clients-knockout-paraoa-brewing.png" },
  { name: "Greenfields", src: "/assets/lionheart/clients-knockout-greenfields.png" },
  { name: "Woodside", src: "/assets/lionheart/clients-knockout-woodside.png" },
  { name: "Stampede", src: "/assets/lionheart/clients-knockout-stampede.png" },
  { name: "Mr Illingsworth", src: "/assets/lionheart/clients-knockout-mr-illingsworth.png" },
  { name: "Kong", src: "/assets/lionheart/clients-knockout-kong.png" },
  { name: "Jack N Jill", src: "/assets/lionheart/clients-knockout-jack-n-jill.png" },
  { name: "Richard Pearse Tavern", src: "/assets/lionheart/clients-knockout-richard-pearse-tavern.png" },
] as const;

export const GALLERY_PHOTOS = [
  { src: "/assets/lionheart/photos-venue-door-team-kong-1020x1024.jpg", alt: "Dunamis Security door team on duty at Kong venue" },
  { src: "/assets/lionheart/photos-event-guard-crowd-684x1024.jpg", alt: "Licensed Dunamis event guard monitoring crowd" },
  { src: "/assets/lionheart/photos-red-carpet-close-protection-684x1024.jpg", alt: "Red carpet close protection detail in Auckland" },
  { src: "/assets/lionheart/photos-night-patrol-street-684x1024.jpg", alt: "Night patrol officer on Auckland street" },
  { src: "/assets/lionheart/photos-team-of-three-venue-819x1024.jpg", alt: "Three Dunamis officers at an Auckland venue" },
  { src: "/assets/lionheart/photos-executive-transport-vehicle-escort-1024x684.jpg", alt: "Executive transport vehicle escort" },
] as const;

export const PROOF_STATS = [
  { value: "24/7", label: "Phones answered day and night" },
  { value: "PSPLA", label: "Licensed officers and investigators" },
  { value: "Ex-Police", label: "Founder served with NZ Police" },
  { value: "4", label: "Divisions, one point of contact" },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 1",
    title: "Tell us what's happening",
    desc: "Call or send the form. A licensed team member calls you back within one business hour.",
  },
  {
    step: "Step 2",
    title: "Get a clear plan and price",
    desc: "We assess the job and send a written plan and quote, usually within 24 hours.",
  },
  {
    step: "Step 3",
    title: "We act and report back",
    desc: "Our team does the work and reports to you in writing at every step.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote: "“Awesome business to work for.”",
    author: "Eden Solomona",
    role: "Office Administrator",
  },
  {
    quote: "“Great service, good people. Easy to work with.”",
    author: "Harry Mangat",
    role: "Dealer Direct",
  },
  {
    quote: "“Fantastic people to work with, reliable and very accommodating to our needs”",
    author: "Simon Seumanu",
    role: "Avondale Community Fale",
  },
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    q: "How much does it cost?",
    a: "It depends on the job. We give you a written quote before any work starts, and the first conversation is free.",
  },
  {
    q: "Do I need to sign a long contract?",
    a: "No. We handle one-off jobs, events and ongoing contracts.",
  },
  {
    q: "How fast can you start?",
    a: "Often within 24 hours. For something happening now, call 0800 386 267.",
  },
  {
    q: "Is my enquiry confidential?",
    a: "Yes. Your details are only shared with the team handling your job.",
  },
  {
    q: "Which areas do you cover?",
    a: "Auckland and surrounding regions. Ask us about anything further afield.",
  },
  {
    q: "Are you licensed?",
    a: "Yes. We hold PSPLA licences.",
  },
];

export const TEAM_MEMBERS = [
  { name: "Antonio", role: "", image: "/assets/lionheart/team-antonio.jpg", alt: "Antonio — Dunamis team" },
  { name: "Helen", role: "", image: "/assets/lionheart/team-helen.jpg", alt: "Helen — Dunamis team" },
  { name: "", role: "", image: "/assets/lionheart/team-team-member-circle.jpg", alt: "Dunamis field officer" },
  { name: "", role: "Operations", image: "/assets/lionheart/team-team-member-control-room-1024x821.jpg", alt: "Dunamis operations control room" },
] as const;

export const ENQUIRY_SERVICE_OPTIONS = [
  "Protection",
  "Recovery",
  "Investigations",
  "Executive transport",
  "General enquiry",
] as const;
