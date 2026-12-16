import { ZAMRA_BRAND } from "@/data/zamra-data";

export type ChatLanguage = "en" | "ml";

export interface ChatActionLink {
  label: string;
  href?: string;
  action?: "open-enquiry" | "switch-ml" | "switch-en";
  external?: boolean;
}

export interface ChatTurnMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ZamraChatResponse {
  reply: string;
  language: ChatLanguage;
  intent: string;
  engine: "ai-gateway" | "zamra-knowledge";
  suggestions: string[];
  actions: ChatActionLink[];
}

const MALAYALAM_UNICODE_RE = /[\u0D00-\u0D7F]/;

// Strict policy: zero mention of rent, rental, tariffs, rates, prices, or currency figures
const FORBIDDEN_OUTPUT_RE =
  /\b(rent|rental|rentals|renting|tariff|tariffs|price|prices|pricing|cost|costs|fee|fees|charge|charges|rupee|rupees|lakh|lakhs|crore|inr|rs\.?)\b|₹|വാടക|നിരക്ക്|നിരക്കുകൾ|തുക|ചെലവ്|വില|രൂപ/i;

const PRICING_QUERY_RE =
  /\b(rent|rental|renting|tariff|tariffs|price|prices|pricing|cost|costs|rate|rates|fee|fees|charge|charges|package\s*cost|budget|how\s*much|quotation|quote|ethra\s*roopa|vadaka|ethraya|rate\s*ethra)\b|₹|വാടക|നിരക്ക്|തുക|ചെലവ്|വില|എത്രയാണ്|എത്രയാകും/i;

const MANGLISH_MALAYALAM_REQUEST_RE =
  /\b(malayalam|malayalathil|മലയാളം|മലയാളത്തിൽ)\b/i;

export function detectChatLanguage(
  message: string,
  preferred: ChatLanguage = "en"
): ChatLanguage {
  if (MALAYALAM_UNICODE_RE.test(message)) return "ml";
  if (/\b(in\s+english|english\s+please)\b/i.test(message)) return "en";
  if (MANGLISH_MALAYALAM_REQUEST_RE.test(message)) return "ml";
  return preferred;
}

export function getDefaultSuggestions(lang: ChatLanguage): string[] {
  if (lang === "ml") {
    return [
      "സാംറയിലെ പ്രധാന സേവനങ്ങൾ എന്തൊക്കെയാണ്?",
      "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
      "ഇവന്റ് ഡെക്കറേഷനും മാനേജ്‌മെന്റും",
      "ബ്രൈഡൽ സ്യൂട്ടുകളും ഗസ്റ്റ് റൂമുകളും",
      "പാർക്കിംഗും ലൊക്കേഷനും"
    ];
  }
  return [
    "What are Zamra’s 4 core services?",
    "Halls & guest capacities",
    "Event decoration & event management",
    "Bridal suites & on-site guest rooms",
    "Location, parking & venue tour"
  ];
}

const VERIFIED_SYSTEM_KNOWLEDGE = `You are the official Digital Concierge of Zamra International Convention & Exhibition Centre in North Kalamassery, Kochi, Kerala.
Speak with warm, refined international hospitality. Keep answers clear, accurate, well-structured (2–4 short paragraphs or bullet points), and under 140 words.

CRITICAL MANDATORY RULES (NEVER VIOLATE):
1. NEVER mention the words "rent", "rental", "tariff", "price", "pricing", "rate", "cost", "fee", "charges", "₹", "Rs", "rupees", "lakhs", or in Malayalam "വാടക", "നിരക്ക്", "തുക", "ചെലവ്", "വില", "രൂപ". NEVER quote or estimate any monetary numbers.
   - Instead of saying "venue rent" or "venue rental", ALWAYS say "venue booking" or "space booking" (in Malayalam: "വേദി ബുക്കിംഗ്" or "ഹാൾ ബുക്കിംഗ്").
   - If the guest asks about charges/rates/packages, politely explain (without using any forbidden words above!) that arrangements at Zamra are tailored around their occasion, chosen hall, guest count, and selected services, and invite them to share their preferred date and contact details via the "Share Date & Contact" option in chat or call +91 98471 44445.
2. Respond strictly in Malayalam (മലയാളം script) when requestedLanguage is "ml", and strictly in English when requestedLanguage is "en".
3. Use ONLY verified Zamra International facts below. Do not invent room counts, Mini Hall exact headcount, or claim off-site services outside Zamra.

VERIFIED ZAMRA INTERNATIONAL FACTS:
- Business & Location: Zamra International Convention & Exhibition Centre, Plot No. F, GS Business Park, Near Government Medical College, HMT Colony P.O., North Kalamassery, Kochi, Kerala 683503.
- Four Core Services Under One Roof:
  1) Venue Booking (Halls & Spaces): Weddings, receptions, family celebrations, conferences, academic convocations, and B2B/public exhibitions. Guests may book the venue spaces on their own and bring their own team, or combine with Zamra's in-house services.
  2) Event Decoration: Zamra’s in-house team styles the stage, backdrops, and event space tailored to the host's preferred theme and colours.
  3) Event Management: Zamra helps plan the event leading up to the date and coordinates schedules, arrangements, and guest flow on the day.
  4) On-Site Bridal Suites & Guest Rooms:
     - Private AC Bridal & Groom Dressing Suites close to the main stage with step-free indoor access, attached restroom, and built-in lockers for jewellery & valuables.
     - On-Site Guest Rooms (both AC and Non-AC options) for family elders and out-of-town guests attending events at Zamra.
     - Quiet AC VIP & Organiser Green Rooms near the stage for speakers, dignitaries, performers, and organisers.
- Spaces & Capacities:
  - Main Convention Hall: Pillarless air-conditioned auditorium with wide elevated stage (ramp access), twin HD LED walls, front-row VIP lounge seating, and full generator backup. Accommodates up to 3,500 seated guests or up to 5,250 floating guests (across ~26,000 sq. ft. campus area).
  - Same-Level Banquet & Dining Hall: Step-free on the exact same floor level as the Main Hall (no stairs for elders or guests). Accommodates about 800 guests per sitting for sadhya, buffet, or round-table banquet dining, with separate catering service access.
  - Pillarless Exhibition Hall: Open column-free floor for multi-stall trade fairs, medical/tech expos, and product launches (5,000+ visitors), with ground-level loading access, overhead exhibition lighting support, and full power backup.
  - The Mini Hall: Air-conditioned acoustic hall for smaller celebrations, engagements, pre-wedding events, family gatherings, workshops, and breakout meetings, with access to campus parking (exact seat count confirmed directly by the desk based on layout).
- Campus Facilities: Covered guest drop-off entrance, paved on-site parking for 500+ cars, central air conditioning, and 24/7 generator power backup.
- Direct Contact: Primary Phone & WhatsApp: +91 98471 44445 | Secondary Desk: +91 98471 33335 | Email: info@zamrainternational.com.`;

function buildTailoredConsultationReply(lang: ChatLanguage): {
  reply: string;
  actions: ChatActionLink[];
  suggestions: string[];
} {
  if (lang === "ml") {
    return {
      reply:
        "സാംറ ഇന്റർനാഷണലിലെ ഓരോ ചടങ്ങിനുമുള്ള ക്രമീകരണങ്ങൾ നിങ്ങളുടെ പരിപാടിയുടെ സ്വഭാവം, അതിഥികളുടെ എണ്ണം, തിരഞ്ഞെടുക്കുന്ന ഹാൾ, ആവശ്യമായ സേവനങ്ങൾ എന്നിവയ്ക്കനുസരിച്ചാണ് തയ്യാറാക്കുന്നത്.\n\nഞങ്ങൾ പ്രധാനമായും നാല് സേവനങ്ങളാണ് ഒരുക്കിയിരിക്കുന്നത്:\n• **വേദി ബുക്കിംഗ്** (3,500 പേർക്കിരിക്കാവുന്ന മെയിൻ ഹാൾ, ഒരേ നിരപ്പിലുള്ള ~800 സീറ്റ് ഡൈനിംഗ് ഹാൾ, എക്സിബിഷൻ ഹാൾ, മിനി ഹാൾ)\n• **ഇവന്റ് ഡെക്കറേഷൻ** (നിങ്ങളുടെ തീമിനും നിറങ്ങൾക്കും ഇണങ്ങുന്ന സ്റ്റേജ് & ഹാൾ അലങ്കാരം)\n• **ഇവന്റ് മാനേജ്‌മെന്റ്** (മുൻകൂട്ടിയുള്ള പ്ലാനിംഗും ചടങ്ങ് ദിവസത്തെ ഏകോപനവും)\n• **ബ്രൈഡൽ സ്യൂട്ടുകളും ഓൺ-സൈറ്റ് ഗസ്റ്റ് റൂമുകളും**\n\nനിങ്ങളുടെ തീയതിയും ഫോൺ നമ്പറും താഴെയുള്ള **'തീയതിയും വിവരങ്ങളും നൽകുക'** ബട്ടൺ വഴി പങ്കുവെച്ചാൽ ഞങ്ങളുടെ നോർത്ത് കളമശ്ശേരി ടീം നേരിട്ട് ബന്ധപ്പെടുന്നതാണ് (+91 98471 44445).",
      actions: [
        { label: "തീയതിയും വിവരങ്ങളും നൽകുക", action: "open-enquiry" },
        {
          label: "WhatsApp വഴി ബന്ധപ്പെടുക",
          href: ZAMRA_BRAND.contact.whatsappDefaultUrl,
          external: true
        }
      ],
      suggestions: getDefaultSuggestions("ml").slice(1, 4)
    };
  }

  return {
    reply:
      "Every occasion at Zamra International is tailored around your event date, expected guest count, hall layout, and the services you wish to include.\n\nAt our North Kalamassery campus, you can choose from four core services:\n• **Venue Booking** — Pillarless Main Convention Hall (up to 3,500 seated), step-free Dining Hall (~800 per sitting), Exhibition Hall, or The Mini Hall\n• **Event Decoration** — Custom stage styling and space décor matched to your theme and colours\n• **Event Management** — Pre-event planning and calm on-the-day coordination\n• **On-Site Suites & Guest Rooms** — Private Bridal Suites with lockers, AC/Non-AC Guest Rooms, and VIP Green Rooms\n\nTap **Share Date & Contact** below or speak directly with our bookings desk at **+91 98471 44445** for a personalised consultation.",
    actions: [
      { label: "Share Date & Contact", action: "open-enquiry" },
      {
        label: "WhatsApp Our Desk",
        href: ZAMRA_BRAND.contact.whatsappDefaultUrl,
        external: true
      }
    ],
    suggestions: getDefaultSuggestions("en").slice(1, 4)
  };
}

export function enforceZeroRentPolicy(
  text: string,
  lang: ChatLanguage
): { safeText: string; intercepted: boolean } {
  if (FORBIDDEN_OUTPUT_RE.test(text)) {
    return {
      safeText: buildTailoredConsultationReply(lang).reply,
      intercepted: true
    };
  }
  return { safeText: text, intercepted: false };
}

export function classifyIntentAndAnswerDeterministically(
  rawMessage: string,
  lang: ChatLanguage
): Omit<ZamraChatResponse, "engine"> {
  const q = rawMessage.toLowerCase();

  // 1. Strict Zero-Rent / Consultation Policy Intercept
  if (PRICING_QUERY_RE.test(rawMessage)) {
    const res = buildTailoredConsultationReply(lang);
    return {
      reply: res.reply,
      language: lang,
      intent: "tailored_consultation",
      actions: res.actions,
      suggestions: res.suggestions
    };
  }

  // 2. Decoration / Stage Styling
  if (
    /\b(decor|decoration|decorations|stage|styling|floral|mandap|backdrop|theme|alankaram)\b|ഡെക്കറേഷൻ|അലങ്കാരം|സ്റ്റേജ്/i.test(
      rawMessage
    ) &&
    !/\b(4\s+core|all\s+services|four\s+services|പ്രധാന സേവനങ്ങൾ)\b/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "event_decoration",
        language: "ml",
        reply:
          "**ഇവന്റ് ഡെക്കറേഷൻ (Event Decoration)** സാംറ ഇന്റർനാഷണൽ നേരിട്ട് നൽകുന്ന പ്രധാന സേവനങ്ങളിലൊന്നാണ്.\n\n• വിവാഹം, റിസപ്ഷൻ, എൻഗേജ്‌മെന്റ്, കുടുംബ ചടങ്ങുകൾ, കോൺഫറൻസുകൾ എന്നിവയ്ക്കായി നിങ്ങളുടെ ഇഷ്ടപ്പെട്ട തീമിനും നിറങ്ങൾക്കും അനുസരിച്ച് സ്റ്റേജും ഹാളും ഞങ്ങളുടെ ടീം മനോഹരമായി അലങ്കരിക്കുന്നു.\n• മെയിൻ കൺവെൻഷൻ ഹാളിലും മിനി ഹാളിലും ഇൻ-ഹൗസ് സ്റ്റേജ് സ്റ്റൈലിംഗ് ലഭ്യമാണ്.\n• വേദി മാത്രമായി ബുക്ക് ചെയ്യാനോ, ഡെക്കറേഷനും ഇവന്റ് മാനേജ്‌മെന്റും ചേർത്ത് തിരഞ്ഞെടുക്കാനോ സൗകര്യമുണ്ട്.",
        actions: [
          { label: "ഡെക്കറേഷൻ & ഇവന്റ്സ് കാണുക", href: "/events" },
          { label: "തീയതി പരിശോധിക്കുക", action: "open-enquiry" }
        ],
        suggestions: [
          "ഇവന്റ് മാനേജ്‌മെന്റ് സേവനങ്ങൾ എന്തൊക്കെയാണ്?",
          "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
          "ബ്രൈഡൽ സ്യൂട്ടുകളും ഗസ്റ്റ് റൂമുകളും"
        ]
      };
    }
    return {
      intent: "event_decoration",
      language: "en",
      reply:
        "**Event Decoration** is one of Zamra International’s dedicated in-house services in North Kalamassery:\n\n• **Custom Stage & Space Styling:** Our team styles the main stage, backdrops, and hall atmosphere around your preferred theme and colour palette—from grand wedding receptions to composed corporate stages.\n• **Tailored Across Halls:** Available for both the pillarless Main Convention Hall (with twin HD LED screens) and The Mini Hall.\n• **Flexible Choice:** You can pair Event Decoration with Event Management, or book Venue Hire independently with your own team.",
      actions: [
        { label: "Explore Events & Décor", href: "/events" },
        { label: "Share Date & Contact", action: "open-enquiry" }
      ],
      suggestions: [
        "Tell me about Event Management",
        "Halls & guest capacities",
        "Bridal suites & on-site guest rooms"
      ]
    };
  }

  // 3. Event Management / Planning & Coordination
  if (
    /\b(event\s*management|manage|coordinator|coordination|planning|planner|organise|organize|day-of)\b|മാനേജ്‌മെന്റ്|മാനേജ്മെന്റ്|പ്ലാനിംഗ്|ഏകോപനം/i.test(
      rawMessage
    ) &&
    !/\b(4\s+core|all\s+services|four\s+services|പ്രധാന സേവനങ്ങൾ)\b/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "event_management",
        language: "ml",
        reply:
          "**ഇവന്റ് മാനേജ്‌മെന്റ് (Event Management)** സാംറയുടെ പ്രത്യേക ഇൻ-ഹൗസ് സേവനമാണ്:\n\n• **മുൻകൂട്ടിയുള്ള പ്ലാനിംഗ്:** ചടങ്ങിന് മുന്നോടിയായുള്ള സമയക്രമവും ക്രമീകരണങ്ങളും പ്ലാൻ ചെയ്യാൻ സാംറ ടീം സഹായിക്കുന്നു.\n• **ചടങ്ങ് ദിവസത്തെ ഏകോപനം:** അതിഥികളുടെ വരവ്, സ്റ്റേജ് പ്രോഗ്രാമുകൾ, ഒരേ നിരപ്പിലുള്ള ഡൈനിംഗ് ഹാളിലേക്കുള്ള ഒഴുക്ക് എന്നിവ സുഗമമായി ഏകോപിപ്പിക്കുന്നു.\n• വേദി ബുക്കിംഗിനൊപ്പം ഇവന്റ് ഡെക്കറേഷനും ഇവന്റ് മാനേജ്‌മെന്റും ചേർത്തോ വെവ്വേറെയോ തിരഞ്ഞെടുക്കാവുന്നതാണ്.",
        actions: [
          { label: "ഇവന്റ് സേവനങ്ങൾ കാണുക", href: "/events" },
          { label: "തീയതിയും വിവരങ്ങളും നൽകുക", action: "open-enquiry" }
        ],
        suggestions: [
          "ഇവന്റ് ഡെക്കറേഷൻ സേവനങ്ങൾ",
          "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
          "വേദി സന്ദർശനം ബുക്ക് ചെയ്യാൻ"
        ]
      };
    }
    return {
      intent: "event_management",
      language: "en",
      reply:
        "**Event Management** is offered as a distinct in-house service alongside our halls and decoration studio:\n\n• **Pre-Event Planning:** Structured support leading up to your date at Zamra so schedules, layouts, and hall transitions are well prepared.\n• **On-the-Day Coordination:** Smooth coordination of guest arrival, stage cues, and step-free movement into the 800-seat dining hall.\n• **Combine or Book Standalone Venue:** Request Event Management alongside Event Decoration and Venue Booking, or hire the space on its own.",
      actions: [
        { label: "View Events Page", href: "/events" },
        { label: "Share Date & Contact", action: "open-enquiry" }
      ],
      suggestions: [
        "Tell me about Event Decoration",
        "Halls & guest capacities",
        "How do I book a venue tour?"
      ]
    };
  }

  // 4. Rooms, Bridal Suites & Green Rooms
  if (
    /\b(room|rooms|suite|suites|bridal|stay|accommodation|dressing|locker|lockers|green\s*room|tamasam|murikal)\b|റൂം|റൂമുകൾ|സ്യൂട്ട്|സ്യൂട്ടുകൾ|താമസം|ബ്രൈഡൽ/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "rooms_suites",
        language: "ml",
        reply:
          "സാംറ കാമ്പസിനുള്ളിൽ തന്നെ മൂന്ന് തരം റൂം സൗകര്യങ്ങൾ ഒരുക്കിയിട്ടുണ്ട്:\n\n• **ബ്രൈഡൽ & ഗ്രൂം ഡ്രസ്സിംഗ് സ്യൂട്ടുകൾ:** മെയിൻ സ്റ്റേജിന് സമീപം പടികളില്ലാതെ എത്താവുന്ന എ.സി സ്യൂട്ടുകൾ; ആഭരണങ്ങളും വിലപിടിപ്പുള്ള വസ്തുക്കളും സൂക്ഷിക്കാൻ ഇൻ-ബിൽറ്റ് ലോക്കർ സൗകര്യവും അറ്റാച്ച്ഡ് റെസ്റ്റ്‌റൂമും.\n• **ഓൺ-സൈറ്റ് ഗസ്റ്റ് റൂമുകൾ:** ചടങ്ങിനെത്തുന്ന കുടുംബാംഗങ്ങൾക്കും മുതിർന്നവർക്കും വിശ്രമിക്കാൻ എ.സി / നോൺ-എ.സി ഗസ്റ്റ് റൂമുകൾ (24/7 ജനറേറ്റർ ബാക്കപ്പ്).\n• **വി.ഐ.പി & ഓർഗനൈസർ ഗ്രീൻ റൂമുകൾ:** കോൺഫറൻസ് സ്പീക്കർമാർക്കും വിശിഷ്ടാതിഥികൾക്കും സ്റ്റേജിനരികെയുള്ള ശാന്തമായ എ.സി മുറികൾ.",
        actions: [
          { label: "റൂമുകളും സ്യൂട്ടുകളും കാണുക", href: "/rooms" },
          { label: "ലഭ്യത അന്വേഷിക്കുക", action: "open-enquiry" }
        ],
        suggestions: [
          "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
          "ഇവന്റ് ഡെക്കറേഷനും മാനേജ്‌മെന്റും",
          "പാർക്കിംഗും ലൊക്കേഷനും"
        ]
      };
    }
    return {
      intent: "rooms_suites",
      language: "en",
      reply:
        "Zamra International offers three dedicated on-site room categories within our North Kalamassery campus:\n\n• **Bridal & Groom Dressing Suites:** Private air-conditioned suites close to the main stage with step-free access, attached restrooms, and **built-in lockers** for jewellery and valuables.\n• **On-Site Guest Rooms:** Both **AC and Non-AC** guest rooms with 24/7 generator backup so family elders and out-of-town relatives can rest comfortably beside the halls.\n• **VIP & Organiser Green Rooms:** Quiet stage-side AC rooms for keynote speakers, dignitaries, performers, and event organisers.",
      actions: [
        { label: "Explore Rooms & Suites", href: "/rooms" },
        { label: "Share Date & Contact", action: "open-enquiry" }
      ],
      suggestions: [
        "Halls & guest capacities",
        "Event decoration & event management",
        "Location, parking & venue tour"
      ]
    };
  }

  // 5. Halls, Capacities, Sadhya / Dining, Weddings, Exhibitions, Mini Hall
  if (
    /\b(hall|halls|capacity|capacities|seat|seats|seated|guest|guests|people|auditorium|dining|sadhya|banquet|buffet|mini\s*hall|exhibition|expo|conference|pillarless|kalyanam|wedding|ethra\s*per)\b|ഹാൾ|ഹാളുകൾ|കപ്പാസിറ്റി|സീറ്റ്|സദ്യ|ഡൈനിംഗ്|വിവാഹം|കല്യാണം|എക്സിബിഷൻ|കോൺഫറൻസ്|മിനി ഹാൾ/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "halls_capacities",
        language: "ml",
        reply:
          "സാംറ ഇന്റർനാഷണലിലെ നാല് പ്രധാന വേദികളും സൗകര്യങ്ങളും:\n\n• **മെയിൻ കൺവെൻഷൻ ഹാൾ:** തൂണുകളില്ലാത്ത (Pillarless) സെൻട്രൽ എ.സി ഹാൾ — **3,500 പേർക്ക് ഇരിക്കാവുന്നതും** **5,250* പേർക്ക് ഫ്ലോട്ടിംഗ്** സൗകര്യവുമുള്ള വിശാലമായ വേദി. വലിയ സ്റ്റേജ്, ഇരട്ട HD LED സ്ക്രീനുകൾ, VIP ലോഞ്ച് സീറ്റിംഗ്.\n• **ഒരേ നിരപ്പിലുള്ള ഡൈനിംഗ് ഹാൾ:** മെയിൻ ഹാളിന്റെ അതേ നിലയിൽ പടികളില്ലാതെ പ്രവേശിക്കാം; ഒരു സമയം **ഏകദേശം 800 പേർക്ക്** സദ്യയോ ബഫെയോ നൽകാം.\n• **പില്ലർലെസ്സ് എക്സിബിഷൻ ഹാൾ:** ട്രേഡ് ഫെയറുകൾക്കും എക്സ്പോകൾക്കും (5,000+ സന്ദർശകർ*) ഗ്രൗണ്ട്-ലെവൽ ലോഡിംഗ് സൗകര്യത്തോടെ.\n• **മിനി ഹാൾ:** എൻഗേജ്‌മെന്റ്, കുടുംബ സംഗമങ്ങൾ, മീറ്റിംഗുകൾ എന്നിവയ്ക്കായുള്ള എ.സി അക്കൗസ്റ്റിക് ഹാൾ.",
        actions: [
          { label: "ഹാളുകൾ വിശദമായി കാണുക", href: "/venue" },
          { label: "തീയതി പരിശോധിക്കുക", action: "open-enquiry" }
        ],
        suggestions: [
          "ഇവന്റ് ഡെക്കറേഷനും മാനേജ്‌മെന്റും",
          "ബ്രൈഡൽ സ്യൂട്ടുകളും ഗസ്റ്റ് റൂമുകളും",
          "പാർക്കിംഗും ലൊക്കേഷനും"
        ]
      };
    }
    return {
      intent: "halls_capacities",
      language: "en",
      reply:
        "Zamra International features four purpose-built spaces connected on a comfortable campus in North Kalamassery:\n\n• **Main Convention Hall:** Pillarless central-AC auditorium accommodating **up to 3,500 seated guests** (or **up to 5,250 floating guests***), equipped with a wide ramp-accessible stage, twin HD LED walls, and VIP lounge seating.\n• **Same-Level Banquet & Dining Hall:** Step-free on the exact same floor as the main hall—accommodates **about 800 guests per sitting** for sadhya, buffet, or round-table banquets.\n• **Pillarless Exhibition Hall:** Open multi-stall floor for trade fairs and expos (**5,000+ visitors***) with ground-level loading and full backup power.\n• **The Mini Hall:** Air-conditioned acoustic hall for engagements, smaller family gatherings, workshops, and meetings.",
      actions: [
        { label: "Explore Venue & Halls", href: "/venue" },
        { label: "Share Date & Contact", action: "open-enquiry" }
      ],
      suggestions: [
        "Event decoration & event management",
        "Bridal suites & on-site guest rooms",
        "Location, parking & venue tour"
      ]
    };
  }

  // 6. Parking, Location, Address, Directions
  if (
    /\b(where|location|address|map|maps|direction|directions|parking|car|cars|kalamassery|kochi|medical\s*college|reach|evide|evideya|sthalam)\b|എവിടെ|ലൊക്കേഷൻ|വിലാസം|പാർക്കിംഗ്|കളമശ്ശേരി|വഴി/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "location_parking",
        language: "ml",
        reply:
          "**ലൊക്കേഷൻ & പാർക്കിംഗ് സൗകര്യങ്ങൾ:**\n\n• **വിലാസം:** പ്ലോട്ട് നമ്പർ F, GS ബിസിനസ് പാർക്ക്, ഗവൺമെന്റ് മെഡിക്കൽ കോളേജിന് സമീപം, HMT കോളനി പി.ഒ., നോർത്ത് കളമശ്ശേരി, കൊച്ചി – 683503.\n• **പാർക്കിംഗ്:** കാമ്പസിനുള്ളിൽ തന്നെ **500-ൽ അധികം കാറുകൾക്ക്** സുഗമമായ പാർക്കിംഗ് സൗകര്യവും കവേർഡ് ഡ്രോപ്പ്-ഓഫ് എൻട്രൻസും.\n• **തടസ്സമില്ലാത്ത പ്രവേശനം:** കവേർഡ് എൻട്രൻസ് മുതൽ മെയിൻ ഹാളും ഡൈനിംഗ് ഹാളും വരെ പടികളില്ലാത്ത (Step-free) ഒരേ നിരപ്പിലുള്ള രൂപകൽപ്പന.",
        actions: [
          {
            label: "Google Maps വഴി കാണുക",
            href: ZAMRA_BRAND.location.mapsDirectionsUrl,
            external: true
          },
          { label: "വേദി സന്ദർശനം ബുക്ക് ചെയ്യാൻ", action: "open-enquiry" }
        ],
        suggestions: [
          "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
          "സാംറയിലെ പ്രധാന സേവനങ്ങൾ എന്തൊക്കെയാണ്?",
          "ബന്ധപ്പെടാനുള്ള ഫോൺ നമ്പർ"
        ]
      };
    }
    return {
      intent: "location_parking",
      language: "en",
      reply:
        "**Campus Location & Arrival Facilities:**\n\n• **Address:** Plot No. F, GS Business Park, Near Government Medical College, HMT Colony P.O., North Kalamassery, Kochi, Kerala 683503.\n• **500+ Car Parking & Covered Drop-Off:** Spacious paved on-site parking for **500+ cars** with a covered arrival canopy so guests step indoors comfortably in any weather.\n• **Step-Free Single-Level Flow:** Smooth level access connecting arrival, the Main Convention Hall, and the 800-seat Dining Hall.",
      actions: [
        {
          label: "Open Google Maps",
          href: ZAMRA_BRAND.location.mapsDirectionsUrl,
          external: true
        },
        { label: "Book a Venue Tour", action: "open-enquiry" }
      ],
      suggestions: [
        "Halls & guest capacities",
        "What are Zamra’s 4 core services?",
        "Contact phone & WhatsApp"
      ]
    };
  }

  // 7. Contact, Availability, Booking, Tour
  if (
    /\b(contact|phone|number|call|whatsapp|email|book|booking|availability|available|date|tour|visit|enquire|enquiry)\b|ഫോൺ|നമ്പർ|ബുക്ക്|തീയതി|സന്ദർശനം|ബന്ധപ്പെടാൻ/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "contact_booking",
        language: "ml",
        reply:
          "സാംറ ഇന്റർനാഷണൽ നോർത്ത് കളമശ്ശേരി ഡെസ്കുമായി നേരിട്ട് ബന്ധപ്പെടാം:\n\n• **ഫോൺ / WhatsApp:** +91 98471 44445\n• **സെക്കൻഡറി ഡെസ്ക്:** +91 98471 33335\n• **ഇമെയിൽ:** info@zamrainternational.com\n\nതീയതികളുടെ ലഭ്യത അറിയാനോ നേരിട്ട് വേദി സന്ദർശിക്കാനോ താഴെയുള്ള **'തീയതിയും വിവരങ്ങളും നൽകുക'** ബട്ടൺ അമർത്തി വിവരങ്ങൾ നൽകാവുന്നതാണ്.",
        actions: [
          { label: "തീയതിയും വിവരങ്ങളും നൽകുക", action: "open-enquiry" },
          {
            label: "WhatsApp ചാറ്റ്",
            href: ZAMRA_BRAND.contact.whatsappDefaultUrl,
            external: true
          }
        ],
        suggestions: [
          "സാംറയിലെ പ്രധാന സേവനങ്ങൾ എന്തൊക്കെയാണ്?",
          "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
          "പാർക്കിംഗും ലൊക്കേഷനും"
        ]
      };
    }
    return {
      intent: "contact_booking",
      language: "en",
      reply:
        "You can check preferred dates or arrange a private venue tour with our North Kalamassery desk right away:\n\n• **Primary Phone & WhatsApp:** +91 98471 44445\n• **Secondary Desk:** +91 98471 33335\n• **Email:** info@zamrainternational.com\n\nTap **Share Date & Contact** below to log your enquiry directly into our bookings desk and receive an instant reference ID.",
      actions: [
        { label: "Share Date & Contact", action: "open-enquiry" },
        {
          label: "WhatsApp Us",
          href: ZAMRA_BRAND.contact.whatsappDefaultUrl,
          external: true
        }
      ],
      suggestions: [
        "What are Zamra’s 4 core services?",
        "Halls & guest capacities",
        "Bridal suites & on-site guest rooms"
      ]
    };
  }

  // 8. Blog / Photos / Gallery
  if (
    /\b(blog|article|articles|journal|guide|photo|photos|gallery|pictures|images)\b|ബ്ലോഗ്|ചിത്രങ്ങൾ|ഗാലറി|ഫോട്ടോ/i.test(
      rawMessage
    )
  ) {
    if (lang === "ml") {
      return {
        intent: "gallery_blog",
        language: "ml",
        reply:
          "സാംറയിൽ നടന്ന യഥാർത്ഥ വിവാഹങ്ങൾ, സ്റ്റേജ് ഡെക്കറേഷനുകൾ, കോൺഫറൻസുകൾ, എക്സിബിഷനുകൾ എന്നിവയുടെ ചിത്രങ്ങൾ **ഗാലറിയിലും**, ഇവന്റ് പ്ലാനിംഗ് ലേഖനങ്ങൾ ഞങ്ങളുടെ **ബ്ലോഗിലും** കാണാവുന്നതാണ്.",
        actions: [
          { label: "ഇവന്റ് ഗാലറി കാണുക", href: "/gallery" },
          { label: "സാംറ ബ്ലോഗ് വായിക്കുക", href: "/blog" }
        ],
        suggestions: getDefaultSuggestions("ml").slice(0, 3)
      };
    }
    return {
      intent: "gallery_blog",
      language: "en",
      reply:
        "You can browse 30 real event photographs across weddings, conferences, and trade exhibitions in our **Gallery**, or read venue planning guides in the **Zamra Blog**.",
      actions: [
        { label: "View Event Gallery", href: "/gallery" },
        { label: "Read Zamra Blog", href: "/blog" }
      ],
      suggestions: getDefaultSuggestions("en").slice(0, 3)
    };
  }

  // 9. Default / Greeting / 4 Core Services Overview
  const isGreeting =
    q.length < 24 &&
    /\b(hi|hello|hey|namaskaram|good\s*(morning|afternoon|evening)|welcome|help)\b|നമസ്കാരം|ഹായ്|ഹലോ/i.test(
      rawMessage
    );

  if (lang === "ml") {
    return {
      intent: isGreeting ? "greeting" : "services_overview",
      language: "ml",
      reply: isGreeting
        ? "നമസ്കാരം! കൊച്ചി നോർത്ത് കളമശ്ശേരിയിലെ **സാംറ ഇന്റർനാഷണൽ കൺവെൻഷൻ & എക്സിബിഷൻ സെന്ററിലേക്ക്** സ്വാഗതം.\n\nഞങ്ങളുടെ നാല് പ്രധാന സേവനങ്ങളെക്കുറിച്ച് എന്ത് വിവരവും ചോദിക്കാം:\n1. **വേദി ബുക്കിംഗ്** (വിവാഹങ്ങൾ, സമ്മേളനങ്ങൾ, എക്സിബിഷനുകൾ — 3,500 സീറ്റ് പില്ലർലെസ്സ് മെയിൻ ഹാൾ, ഒരേ നിരപ്പിലുള്ള ~800 സീറ്റ് ഡൈനിംഗ് ഹാൾ, മിനി ഹാൾ)\n2. **ഇവന്റ് ഡെക്കറേഷൻ** (സ്റ്റേജ് & ഹാൾ അലങ്കാരം)\n3. **ഇവന്റ് മാനേജ്‌മെന്റ്** (പ്ലാനിംഗും ചടങ്ങ് ദിവസത്തെ ഏകോപനവും)\n4. **ബ്രൈഡൽ സ്യൂട്ടുകളും ഓൺ-സൈറ്റ് ഗസ്റ്റ് റൂമുകളും**\n\nനിങ്ങളുടെ ചടങ്ങിനായി ഞങ്ങൾ എങ്ങനെയാണ് സഹായിക്കേണ്ടത്?"
        : "കൊച്ചി നോർത്ത് കളമശ്ശേരിയിലുള്ള **സാംറ ഇന്റർനാഷണൽ** ഒരേ കാമ്പസിൽ നാല് പ്രധാന സേവനങ്ങൾ നൽകുന്നു:\n\n• **വേദി ബുക്കിംഗ്:** തൂണുകളില്ലാത്ത മെയിൻ കൺവെൻഷൻ ഹാൾ (3,500 സീറ്റുകൾ / 5,250* ഫ്ലോട്ടിംഗ്), പടികളില്ലാത്ത ഒരേ നിരപ്പിലുള്ള ഡൈനിംഗ് ഹാൾ (~800 പേർക്ക് ഒരു സമയം), എക്സിബിഷൻ ഹാൾ, മിനി ഹാൾ, 500+ കാർ പാർക്കിംഗ്.\n• **ഇവന്റ് ഡെക്കറേഷൻ:** നിങ്ങളുടെ തീമിനും നിറങ്ങൾക്കും ഇണങ്ങുന്ന സ്റ്റേജ് & വേദി അലങ്കാരം.\n• **ഇവന്റ് മാനേജ്‌മെന്റ്:** ചടങ്ങിന്റെ പ്ലാനിംഗും ദിവസത്തെ പൂർണ്ണ ഏകോപനവും.\n• **റൂമുകളും സ്യൂട്ടുകളും:** ലോക്കർ സൗകര്യമുള്ള ബ്രൈഡൽ സ്യൂട്ടുകൾ, എ.സി/നോൺ-എ.സി ഗസ്റ്റ് റൂമുകൾ, VIP ഗ്രീൻ റൂമുകൾ.",
      actions: [
        { label: "തീയതിയും വിവരങ്ങളും നൽകുക", action: "open-enquiry" },
        { label: "ഹാളുകൾ കാണുക", href: "/venue" }
      ],
      suggestions: getDefaultSuggestions("ml").slice(1, 5)
    };
  }

  return {
    intent: isGreeting ? "greeting" : "services_overview",
    language: "en",
    reply: isGreeting
      ? "Welcome to **Zamra International Convention & Exhibition Centre** in North Kalamassery, Kochi. I am your bilingual concierge (English & മലയാളം).\n\nWe bring four distinct services together on one campus:\n1. **Venue Booking** — Pillarless Main Hall (up to 3,500 seated), step-free Dining Hall (~800 per sitting), Exhibition Hall, and The Mini Hall\n2. **Event Decoration** — Custom stage styling and space décor\n3. **Event Management** — Pre-event planning and day-of coordination\n4. **Rooms & Suites** — Stage-side Bridal Suites with lockers, AC/Non-AC Guest Rooms, and VIP Green Rooms\n\nHow may we assist with your upcoming occasion?"
      : "At **Zamra International** in North Kalamassery, Kochi, we offer four distinct services under one roof:\n\n• **Venue Booking:** Pillarless Main Convention Hall (up to 3,500 seated / 5,250* floating), step-free Same-Level Dining Hall (~800 guests per sitting), Exhibition Hall, The Mini Hall, and 500+ car parking.\n• **Event Decoration:** In-house stage styling and hall décor tailored to your theme and colours.\n• **Event Management:** Event planning and calm on-the-day coordination (or book the venue independently with your own team).\n• **On-Site Suites & Guest Rooms:** Private Bridal Suites with built-in lockers, AC & Non-AC Guest Rooms, and VIP Green Rooms.",
    actions: [
      { label: "Share Date & Contact", action: "open-enquiry" },
      { label: "Explore Venue", href: "/venue" }
    ],
    suggestions: getDefaultSuggestions("en").slice(1, 5)
  };
}

export async function generateZamraChatReply(params: {
  message: string;
  history?: ChatTurnMessage[];
  preferredLanguage?: ChatLanguage;
}): Promise<ZamraChatResponse> {
  const trimmed = params.message.trim().slice(0, 1200);
  const lang = detectChatLanguage(trimmed, params.preferredLanguage || "en");

  // Always run deterministic baseline first (also handles strict zero-rent queries immediately)
  const baseline = classifyIntentAndAnswerDeterministically(trimmed, lang);
  if (baseline.intent === "tailored_consultation") {
    return {
      ...baseline,
      engine: "zamra-knowledge"
    };
  }

  // Optional AI Gateway enhancement when AI_GATEWAY_API_KEY is explicitly configured
  // (or VERCEL_OIDC_TOKEN when AI_GATEWAY_ENABLED=true)
  const gatewayToken =
    process.env.AI_GATEWAY_API_KEY?.trim() ||
    (process.env.AI_GATEWAY_ENABLED === "true"
      ? process.env.VERCEL_OIDC_TOKEN?.trim()
      : "");

  if (gatewayToken) {
    try {
      const model =
        process.env.AI_GATEWAY_MODEL?.trim() || "google/gemini-2.5-flash";
      const recentHistory = (params.history || [])
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content.slice(0, 600)
        }));

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6500);

      const res = await fetch(
        "https://ai-gateway.vercel.sh/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${gatewayToken}`
          },
          body: JSON.stringify({
            model,
            temperature: 0.25,
            max_tokens: 360,
            messages: [
              {
                role: "system",
                content: `${VERIFIED_SYSTEM_KNOWLEDGE}\n\nrequestedLanguage: "${lang}" (${
                  lang === "ml"
                    ? "Respond strictly in natural, polite Malayalam script മലയാളം."
                    : "Respond strictly in clear, warm English."
                })`
              },
              ...recentHistory,
              { role: "user", content: trimmed }
            ]
          }),
          signal: controller.signal
        }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const rawReply = data.choices?.[0]?.message?.content?.trim();
        if (rawReply && rawReply.length >= 20) {
          const { safeText, intercepted } = enforceZeroRentPolicy(
            rawReply,
            lang
          );
          return {
            reply: safeText,
            language: lang,
            intent: intercepted ? "tailored_consultation" : baseline.intent,
            engine: intercepted ? "zamra-knowledge" : "ai-gateway",
            suggestions: baseline.suggestions,
            actions: baseline.actions
          };
        }
      }
    } catch {
      // Gracefully fall back to verified Zamra bilingual knowledge engine
    }
  }

  const { safeText } = enforceZeroRentPolicy(baseline.reply, lang);
  return {
    ...baseline,
    reply: safeText,
    engine: "zamra-knowledge"
  };
}
