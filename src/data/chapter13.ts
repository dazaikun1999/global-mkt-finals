import { ChapterData } from '../types/study';

/**
 * Typed stub for Chapter 13 (Part 2 of the two-step build protocol).
 * Verbatim questions 13-1 through 13-5, tables, flashcards, and quiz
 * are ready to be loaded in the next step without modifying the app shell.
 */
export const chapter13: ChapterData = {
  id: 'ch13',
  number: 13,
  tabLabel: 'Ch 13 · Global Comms',
  title: 'Global Marketing Communications I (Advertising & PR)',
  shortTitle: 'Advertising & PR',
  subtitle: 'Top 10 global ad spenders, agency holding companies, creative roles, regional media rules, and PR vs. negative publicity.',
  pdfPages: 'Pages 14–17',
  questionRange: '13-1 to 13-5',
  expectedQuestionCount: 5,
  isStub: true,
  iconName: 'megaphone',
  palette: {
    card: '#C6F1DA',
    soft: '#E6FAEF',
    dark: '#1D352B',
    ink: '#174A34',
    inkDark: '#DCF9E9',
    border: 'rgba(23, 74, 52, 0.14)',
    accent: '#1F8A5B',
  },
  keyHighlights: [
    'Top 10 Ad Spenders (2009)',
    'Holding Cos vs. Agencies',
    'Regional Media Rules',
    'PR vs. Negative Publicity',
  ],
  questions: [],
  summarySection: {
    title: 'Summary & Key Takeaways (Questions Covered)',
    questionsCovered: [
      { id: '13-1', label: 'Global advertising & Top 10 marketers (2009)' },
      { id: '13-2', label: 'Ad industry structure: holding cos vs. agency brands' },
      { id: '13-3', label: 'Key creative personnel: art directors & copywriters' },
      { id: '13-4', label: 'Global media availability & regional rules' },
      { id: '13-5', label: 'Public relations vs. publicity & negative cases' },
    ],
    takeaways: [
      {
        lead: 'Global Advertising & Top 10 Spenders (13-1):',
        text: 'Global advertising uses the same appeals, messages, art, copy, photos, stories, and video worldwide. 2009 Top 10 ad spenders led by Procter & Gamble ($8,678M), Unilever ($6,033M), L’Oréal ($4,559M), GM ($3,268M), and Nestlé ($2,615M) through Kraft Foods ($2,117M).',
      },
      {
        lead: 'Holding Companies vs. Individual Agencies (13-2):',
        text: '2010 Holding Companies (8): WPP ($14,416M) #1, Omnicom ($12,543M), Publicis ($7,175M), Interpublic ($6,532M), Dentsu ($3,600M), Aegis ($2,257M), Havas ($2,069M), Hakuhodo ($1,674M). Individual Agency Brands (6): Dentsu ($2,494M) #1, McCann Erickson ($1,438M), BBDO ($1,210M), DDB ($1,149M), JWT ($1,149M), TBWA ($1,082M). 4 selection factors: company organization, national responsiveness, area coverage, buyer perception.',
      },
      {
        lead: 'Art Directors vs. Copywriters (13-3):',
        text: 'Art directors shape overall visual look (graphics, photos, fonts, layouts). Copywriters handle headlines, subheads, and body copy using 3 global copy decisions: (1) write new host-country copy, (2) translate original (avoid errors like Pepsi “Come Alive” or Citicorp “Citi Never Sleeps”), or (3) retain home-country language elements.',
      },
      {
        lead: 'Global Media Shifts & Regional Rules (13-4):',
        text: 'Ad spend leaders: U.S. #1 ($151B in 2010), Japan #2 ($43B); TV is #1 medium globally ($176B in 2008). Print is #1 in Germany and growing in India (300 daily papers); billboards are #1 in Moscow. Restrictions: France bans TV ads by retailers; Arab countries limit depictions of women (long dresses, product-tied) and comparative/price claims; Scandinavia limits TV (no ads to kids <12 in Sweden; print 3× TV).',
      },
      {
        lead: 'PR vs. Publicity & Negative Cases (13-5):',
        text: 'PR is a planned, ongoing management function with high control to foster goodwill (news releases, press kits, events). Publicity is earned media attention with low control—positive or negative. Slide table negative publicity cases: Sony (PlayStation hack), BP (Gulf oil spill), Apple (Foxconn supplier suicides/chemicals), Google (China self-censorship), Toyota (recalls/quality), Nike (sweatshops, The Big One).',
      },
    ],
  },
  tables: [],
  flashcards: [],
  quiz: [],
};
