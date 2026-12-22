import { FACEBOOK_MAX_CHAR, X_MAX_CHAR } from "./constants";

export const SITE_URL = "https://analyzer.shivam-gupta.in";
export const SITE_NAME = "WordAnalyzer";
export const SITE_TITLE =
  "WordAnalyzer — Free Word Counter & Character Limit Checker";
export const SITE_DESCRIPTION =
  `Free online word counter and character counter by Shivam Gupta (OpnixLabs). Track words, characters, and live Twitter/X (${X_MAX_CHAR}) and Facebook (${FACEBOOK_MAX_CHAR}) limits right in your browser.`;
export const SITE_KEYWORDS = [
  "word analyzer",
  "word counter",
  "character counter",
  "online word count",
  "twitter character limit",
  "x character counter",
  "facebook character limit",
  "text analyzer",
  "social media character counter",
  "free writing tool",
  "shivam gupta",
  "opnixlabs",
].join(", ");
export const SITE_AUTHOR = "Shivam Gupta";
export const SITE_THEME_COLOR = "#6500a3";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const FAVICON_URL = `${SITE_URL}/favicon.ico`;

export const ECOSYSTEM_LINKS = [
  {
    name: "Shivam Gupta",
    url: "https://shivam-gupta.in",
    description: "Portfolio & projects by Shivam Gupta",
  },
  {
    name: "OpnixLabs",
    url: "https://opnixlabs.com",
    description: "OpnixLabs official website",
  },
  {
    name: "OpnixLabs India",
    url: "https://opnixlabs.in",
    description: "OpnixLabs India portal",
  },
  {
    name: "TrueHook",
    url: "https://truehook.opnixlabs.com",
    description: "TrueHook by OpnixLabs",
  },
  {
    name: "NoAppMusic",
    url: "https://noappmusic.online",
    description: "NoAppMusic online platform",
  },
];

export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      description: SITE_DESCRIPTION,
      image: OG_IMAGE_URL,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Real-time word counter",
        "Real-time character counter",
        `Twitter/X ${X_MAX_CHAR}-character limit tracker`,
        `Facebook ${FACEBOOK_MAX_CHAR}-character limit tracker`,
        "100% client-side privacy",
      ],
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      relatedLink: ECOSYSTEM_LINKS.map((link) => link.url),
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Shivam Gupta",
      url: "https://shivam-gupta.in",
      sameAs: [
        "https://shivam-gupta.in",
        "https://github.com/ShivamIT23",
        "https://opnixlabs.com",
      ],
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "OpnixLabs",
      url: "https://opnixlabs.com",
      sameAs: [
        "https://opnixlabs.com",
        "https://opnixlabs.in",
        "https://truehook.opnixlabs.com",
        "https://noappmusic.online",
      ],
      owns: [
        {
          "@type": "WebSite",
          name: "TrueHook",
          url: "https://truehook.opnixlabs.com",
        },
        {
          "@type": "WebSite",
          name: "NoAppMusic",
          url: "https://noappmusic.online",
        },
        {
          "@type": "WebSite",
          name: "WordAnalyzer",
          url: `${SITE_URL}/`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Is WordAnalyzer free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. WordAnalyzer is completely free to use with no sign-up or account required.",
          },
        },
        {
          "@type": "Question",
          name: "Does WordAnalyzer upload or store my text?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. All word and character counting runs 100% locally in your browser; your text never leaves your device.",
          },
        },
        {
          "@type": "Question",
          name: "Which social media character limits does WordAnalyzer check?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `WordAnalyzer tracks remaining characters for Twitter/X (${X_MAX_CHAR} characters) and Facebook (${FACEBOOK_MAX_CHAR} characters) in real time.`,
          },
        },
      ],
    },
  ],
};
