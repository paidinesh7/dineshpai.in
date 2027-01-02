export const SITE_URL = 'https://dineshpai.in';

/** Fill these in to switch tracking on. Empty values output nothing. */
export const GOATCOUNTER_CODE = ''; // "dineshpai" for dineshpai.goatcounter.com
export const GOOGLE_SITE_VERIFICATION = ''; // Search Console, HTML tag method
export const BING_SITE_VERIFICATION = ''; // Bing Webmaster Tools, meta tag method

/** Public by design: proves ownership to IndexNow (Bing and others). Must match public/<key>.txt */
export const INDEXNOW_KEY = 'b02604940b1bf1679d810ce61b51e8b0';

export const PERSON_ID = `${SITE_URL}/#person`;

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Dinesh Pai',
  url: `${SITE_URL}/`,
  mainEntityOfPage: `${SITE_URL}/about/`,
  image: `${SITE_URL}/static/images/dinesh_new.jpg`,
  jobTitle: 'Vice President of Business Analysis & Investments',
  description: 'Leads private market investments at Rainmatter, and works on ecological and rural livelihood initiatives through the Rainmatter Foundation.',
  disambiguatingDescription: 'Indian startup investor at Zerodha and Rainmatter in Bangalore, from Udupi, Karnataka.',
  worksFor: [
    { '@type': 'Organization', name: 'Zerodha', url: 'https://zerodha.com/', sameAs: 'https://en.wikipedia.org/wiki/Zerodha' },
    { '@type': 'Organization', name: 'Rainmatter', url: 'https://rainmatter.com/' },
  ],
  workLocation: { '@type': 'Place', name: 'Bangalore, India' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Calgary', url: 'https://ucalgary.ca/' },
    { '@type': 'CollegeOrUniversity', name: 'RV College of Engineering', url: 'https://rvce.edu.in/' },
  ],
  knowsAbout: ['Venture capital in India', 'Startup investing', 'Indian financial services', 'Climate and energy startups', 'Indian capital markets', 'Startup grants in India'],
  sameAs: [
    'https://x.com/dineshpaii',
    'https://www.linkedin.com/in/paidinesh1/',
    'https://www.instagram.com/dpai.me/',
    'https://github.com/paidinesh7',
  ],
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Dinesh Pai',
  url: `${SITE_URL}/`,
  inLanguage: 'en-IN',
  publisher: { '@id': PERSON_ID },
};
