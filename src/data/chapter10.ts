import { ChapterData } from '../types/study';

/**
 * Typed stub for Chapter 10 (Part 2 of the two-step build protocol).
 * Verbatim questions 10-1 through 10-6, tables, flashcards, and quiz
 * are ready to be loaded in the next step without modifying the app shell.
 */
export const chapter10: ChapterData = {
  id: 'ch10',
  number: 10,
  tabLabel: 'Ch 10 · Branding & Product',
  title: 'Branding and Product Decisions',
  shortTitle: 'Branding & Product',
  subtitle: 'Product concepts, local vs. global brands, Maslow & Asian hierarchy, country of origin, 5 strategic alternatives, and innovation types.',
  pdfPages: 'Pages 10–13',
  questionRange: '10-1 to 10-6',
  expectedQuestionCount: 6,
  isStub: true,
  iconName: 'tag',
  palette: {
    card: '#DDD4FC',
    soft: '#F0ECFE',
    dark: '#28233D',
    ink: '#312361',
    inkDark: '#EAE4FF',
    border: 'rgba(49, 35, 97, 0.14)',
    accent: '#6347C7',
  },
  keyHighlights: [
    'Local, Intl & Global Brands',
    'Maslow vs. Asian Hierarchy',
    '5-Strategy Product × Comm',
    '3 Types of Innovation',
  ],
  questions: [],
  summarySection: {
    title: 'Summary & Key Takeaways (Questions Covered)',
    questionsCovered: [
      { id: '10-1', label: 'Basic product concepts & buyer orientation framework' },
      { id: '10-2', label: 'Local, international, and global products & brands' },
      { id: '10-3', label: "Maslow's hierarchy vs. Asian hierarchy of needs" },
      { id: '10-4', label: 'Country of origin as a brand element' },
      { id: '10-5', label: 'Five strategic alternatives (Product × Comm Matrix)' },
      { id: '10-6', label: 'New-product continuum & 3 types of innovation' },
    ],
    takeaways: [
      {
        lead: 'Product Basics & Buyer Orientation (10-1):',
        text: 'A product combines tangible attributes (size, color, voltage—e.g., 110v vs. 220v plugs) and intangible attributes (service, warranty, brand image, status). Consumer goods vs. industrial goods (e.g., PVC pipe). Buyer orientations: Convenience, Preference, Shopping, Specialty. Global design elements: packaging, labeling (GMO/tobacco warnings), aesthetics, express warranties.',
      },
      {
        lead: 'Local, International & Global Brands (10-2):',
        text: 'Local = single national market; International = regional adaptation (Honda Fit in Japan / Jazz in Europe); Global = worldwide consistent name & image (Gillette, Coca-Cola, iPod). Crucially, a global brand ≠ a global product (iPod = brand; MP3 player = product). 3 global brand characteristics: quality signal, global myth, and social responsibility.',
      },
      {
        lead: 'Maslow vs. Asian Hierarchy (10-3):',
        text: 'Developing markets focus on basic physical needs (physiological & safety); affluent markets pursue higher-order needs. In the Asian Hierarchy, social/collective levels replace Western individualism: Affiliation (Level 3), Admiration (Level 4), and Status (Level 5) instead of self-actualization.',
      },
      {
        lead: 'Country of Origin (10-4):',
        text: 'Country perceptions transfer automatically to brands as a mental shortcut/quality cue (or liability if negative): France (luxury, romance, perfume), Germany (engineering precision, reliability), Japan (quality, innovation, electronics/auto), Italy (style, fashion, craftsmanship).',
      },
      {
        lead: '5 Strategic Product Alternatives (10-5):',
        text: '1. Dual Extension (same/same), 2. Product Extension / Comm Adaptation (same/different), 3. Product Adaptation / Comm Extension (different/same), 4. Dual Adaptation (different/different), 5. Product Invention (new/tailored—e.g., hand-cranked radios, Colgate Total). Avoid NIH (Not Invented Here) syndrome and assuming one market fits all.',
      },
      {
        lead: 'New-Product Continuum (10-6):',
        text: 'Three innovation types by disruption level: Continuous (least—upgraded toothbrush, improved detergent), Dynamically Continuous (some—electric toothbrush, smartphones, CD/MP3 players), and Discontinuous (most—Internet, airplanes, first personal computers).',
      },
    ],
  },
  tables: [],
  flashcards: [],
  quiz: [],
};
