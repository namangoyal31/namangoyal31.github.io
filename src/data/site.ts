/**
 * Site-wide identity and links.
 * Edit this file to change contact details, GitHub handle, or the canonical URL.
 */
export const site = {
  name: 'Naman Goyal',
  role: 'Final-year B.S. (Research) student in Physics',
  institution: 'Indian Institute of Science, Bengaluru',
  email: 'namangoyal@iisc.ac.in',
  githubUser: 'namangoyal31',
  github: 'https://github.com/namangoyal31',
  /** SMVac research codebase. */
  smvac: 'https://github.com/namangoyal31/SMVac',
  /** Zenodo DOI of SMVac, all versions (resolves to the latest release). */
  smvacDoi: '10.5281/zenodo.25093740',
  url: 'https://namangoyal31.github.io',
  cvPath: '/cv/Naman_Goyal_CV.pdf',
  lastUpdated: 'December 2026',
};

/**
 * Canonical Person entity, shared by every page that references me so the
 * structured data describes one consistent identity. The URL is the exact
 * homepage canonical (trailing slash included). `knowsAbout` mirrors topics
 * stated in the visible page content.
 */
export const personNode = {
  '@type': 'Person',
  name: site.name,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Indian Institute of Science',
    url: 'https://iisc.ac.in',
  },
  jobTitle: 'Undergraduate researcher in theoretical physics',
  knowsAbout: [
    'Theoretical high-energy physics',
    'Quantum field theory',
    'Mathematical physics',
    'Scattering amplitudes',
    'S-matrix bootstrap',
    'Electroweak vacuum stability',
    'Pseudo-Newtonian tests of general relativity',
  ],
  sameAs: [
    site.github,
    'https://orcid.org/0009-0008-8889-6345',
    'https://inspirehep.net/authors/3243396',
    'https://scholar.google.com/citations?user=rGWaSJAAAAAJ',
    'https://www.linkedin.com/in/n4man-goyal/',
  ],
};

export const personSchema = { '@context': 'https://schema.org', ...personNode };

/** Optional academic profiles. Add a URL to have it appear in the footer/contact. */
export const profiles: { label: string; url: string }[] = [
  { label: 'ORCID', url: 'https://orcid.org/0009-0008-8889-6345' },
  { label: 'INSPIRE', url: 'https://inspirehep.net/authors/3243396' },
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=rGWaSJAAAAAJ' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/n4man-goyal/' },
];
