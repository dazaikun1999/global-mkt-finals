import { ChapterData } from '../types/study';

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
  questions: [
    {
      id: '13-1',
      chapterId: 'ch13',
      prompt: 'Define global advertising and identify top-ranked companies in worldwide ad spending.',
      shortTag: 'Global Ad Def & Top 10 (2009)',
      summaryAnswer:
        'Global advertising uses the same appeals, messages, art, copy, photos, stories, and video segments worldwide. 2009 Top 10: #1 Procter & Gamble ($8,678M), #2 Unilever ($6,033M), #3 L’Oréal ($4,559M), #4 GM ($3,268M), #5 Nestlé ($2,615M), #6 Coca-Cola ($2,442M), #7 Toyota ($2,305M), #8 Johnson & Johnson ($2,250M), #9 Reckitt Benckiser ($2,236M), #10 Kraft Foods ($2,117M).',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'Advertising:',
              text: 'Any sponsored, paid, non-personal message communicated to an audience (single-country, regional, or global).',
            },
            {
              lead: 'Global Advertising:',
              text: 'The use of the same advertising appeals, messages, art, copy, photographs, stories, and video segments designed for worldwide suitability.',
            },
          ],
        },
        {
          type: 'list',
          ordered: true,
          heading: 'Top 10 Global Marketers by Worldwide Ad Spending (2009 Table in PDF):',
          items: [
            { text: 'Procter & Gamble (U.S.) — $8,678M' },
            { text: 'Unilever (UK / Netherlands) — $6,033M' },
            { text: "L'Oréal (France) — $4,559M" },
            { text: 'General Motors Corp. (U.S.) — $3,268M' },
            { text: 'Nestlé (Switzerland) — $2,615M' },
            { text: 'Coca-Cola Co. (U.S.) — $2,442M' },
            { text: 'Toyota Motor Corp. (Japan) — $2,305M' },
            { text: 'Johnson & Johnson (U.S.) — $2,250M' },
            { text: 'Reckitt Benckiser (Great Britain) — $2,236M' },
            { text: 'Kraft Foods (U.S.) — $2,117M' },
          ],
        },
      ],
    },
    {
      id: '13-2',
      chapterId: 'ch13',
      prompt: 'Structure of the advertising industry: holding companies vs. individual agency brands.',
      shortTag: 'Holding Cos vs. Agencies (2010)',
      summaryAnswer:
        '8 Holding Companies led by WPP ($14,416M), Omnicom ($12,543M), Publicis ($7,175M), Interpublic ($6,532M), Dentsu ($3,600M), Aegis ($2,257M), Havas ($2,069M), Hakuhodo ($1,674M). 6 Individual Agency Brands led by Dentsu ($2,494M), McCann Erickson ($1,438M), BBDO ($1,210M), DDB ($1,149M), JWT ($1,149M), TBWA ($1,082M). 4 selection factors.',
      blocks: [
        {
          type: 'table',
          id: 'tbl-13-2-agencies',
          caption: 'Advertising Industry Structure: Holding Companies vs. Individual Agency Brands (2010 Revenue)',
          headers: ['Level', 'Definition', 'Role / Services', 'Top Examples (2010 Revenue)'],
          rows: [
            [
              'Agency Holding Companies (Organizations)',
              'Large umbrella corporations that own one or more core advertising agencies plus specialized units.',
              'Coordinate divisions covering direct marketing, marketing services, PR, and research.',
              '1. WPP ($14,416M) · 2. Omnicom ($12,543M) · 3. Publicis ($7,175M) · 4. Interpublic Group ($6,532M) · 5. Dentsu ($3,600M) · 6. Aegis Group ($2,257M) · 7. Havas ($2,069M) · 8. Hakuhodo ($1,674M)',
            ],
            [
              'Individual Agency Brands',
              'Full-service agency brands operating under holding companies.',
              'Directly create advertising campaigns and provide market research, media buying, and direct marketing.',
              '1. Dentsu (Dentsu — $2,494M) · 2. McCann Erickson (Interpublic — $1,438M) · 3. BBDO (Omnicom — $1,210M) · 4. DDB (Omnicom — $1,149M) · 5. JWT (WPP — $1,149M) · 6. TBWA (Omnicom — $1,082M)',
            ],
          ],
        },
        {
          type: 'list',
          items: [
            {
              lead: '4 Factors in Selecting an Agency:',
              text: 'Company organization (centralized vs. decentralized), national responsiveness, area coverage, and buyer perception.',
            },
          ],
        },
      ],
    },
    {
      id: '13-3',
      chapterId: 'ch13',
      prompt: 'Key ad agency personnel and their roles in creating global advertising.',
      shortTag: 'Art Directors & Copywriters',
      summaryAnswer:
        'Art Directors oversee overall visual look (graphics, photos, fonts, layouts). Copywriters create headlines, subheads, and body copy using 3 global decisions: (1) new host-country copy, (2) translate original (avoid Pepsi "Come Alive" / Citicorp "Citi Never Sleeps" errors), (3) keep home-country language elements.',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'Art Directors (Art Direction):',
              text: 'Lead visual design for global and local suitability:',
              subItems: [
                {
                  text: 'Responsible for the overall visual look and presentation of an ad.',
                },
                {
                  text: 'Selects graphics, photographs, type styles (fonts), layouts, and visual elements so imagery fits global/local culture.',
                },
              ],
            },
            {
              lead: 'Copywriters (Copywriting):',
              text: 'Language specialists who create written or spoken communication elements (headlines, subheads, and body copy).',
              subItems: [
                {
                  lead: 'Make 3 key global copy decisions:',
                  text: 'Choose how to localize or preserve campaign language:',
                },
                {
                  lead: '1.',
                  text: "Prepare new copy in the host country's language.",
                },
                {
                  lead: '2.',
                  text: 'Translate the original copy into the target language (watch for errors like Pepsi\'s "Come Alive" or Citicorp\'s "Citi Never Sleeps").',
                },
                {
                  lead: '3.',
                  text: "Leave some or all copy elements in the home country's language.",
                },
              ],
            },
            {
              lead: '(Supporting Creative & Campaign Context from textbook/industry):',
              text: 'Creative teams also develop the creative strategy (what the ad will say), the Big Idea (memorable insight bridging strategy and image), appeal (rational vs. emotional), and execution (slice of life, demonstration, comparison, dramatization, etc.), coordinated alongside account managers (client liaison) and media planners/buyers (channel selection and placement).',
            },
          ],
        },
      ],
    },
    {
      id: '13-4',
      chapterId: 'ch13',
      prompt: 'Explain how media availability varies around the world.',
      shortTag: 'Global Media & Regional Rules',
      summaryAnswer:
        'Spending: U.S. #1 ($151B, 2010), Japan #2 ($43B), BRIC drives 1/3 of growth (Russia ~30%/yr vs. 4–5% U.S./EU). TV #1 globally ($176B, 2008). Print #1 in Germany & growing in India (300 daily papers). Moscow #1 billboards. Rules: France bans retail TV ads; Arab countries restrict women/dress/price claims; Scandinavia limits TV (no ads to kids <12 in Sweden; print 3× TV).',
      blocks: [
        {
          type: 'paragraph',
          text: 'Media access, popularity, and government rules vary dramatically across countries:',
        },
        {
          type: 'list',
          heading: 'Global Leaders & Medium Shifts:',
          items: [
            {
              lead: 'Spending:',
              text: 'U.S. is #1 ($151B in 2010), Japan is #2 ($43B); 1/3 of growth comes from BRIC (Russia grew ~30%/yr vs. 4–5% in U.S./EU).',
            },
            {
              lead: 'TV',
              text: 'is the #1 medium globally ($176B in 2008).',
            },
            {
              lead: 'Print:',
              text: 'Declining in developed nations as internet rises, but #1 in Germany and growing in India (300 daily papers; limited internet penetration in slide snapshot).',
            },
            {
              lead: 'Outdoor:',
              text: 'In Moscow, billboards are #1 (massive traffic jams create captive audiences).',
            },
          ],
        },
        {
          type: 'list',
          heading: 'Regional Rules & Cultural Restrictions:',
          items: [
            {
              lead: 'France:',
              text: 'Bans TV advertising by retailers.',
            },
            {
              lead: 'Arab Countries:',
              text: 'People depicted less often than in the U.S.; women appear only in ads tied to the product and must wear long dresses; brevity is valued; limited comparative claims and less price info.',
            },
            {
              lead: 'Scandinavia:',
              text: 'Limited TV ads in Sweden, Norway, and Denmark; no advertising to children under 12 in Sweden; print spending is 3× higher than TV.',
            },
          ],
        },
      ],
    },
    {
      id: '13-5',
      chapterId: 'ch13',
      prompt: 'Compare and contrast publicity and public relations (PR), and identify companies impacted by negative publicity.',
      shortTag: 'PR vs. Publicity & 6 Cases',
      summaryAnswer:
        'PR is a planned, ongoing management function with high control to foster goodwill (news releases, press conferences, PR ads: corporate, image, advocacy). Publicity is earned media coverage with low control—positive OR negative. 6 negative publicity cases: Sony (PlayStation hack), BP (Gulf oil spill), Apple (Foxconn), Google (China self-censorship), Toyota (recalls), Nike (sweatshops, The Big One).',
      blocks: [
        {
          type: 'table',
          id: 'tbl-13-5-pr',
          caption: 'Public Relations (PR) vs. Publicity',
          headers: ['Basis', 'Public Relations (PR)', 'Publicity'],
          rows: [
            [
              'Nature',
              'Planned, ongoing management function that fosters goodwill and understanding.',
              'Media coverage/attention generated about a company or product (earned, not paid ad space).',
            ],
            [
              'Control',
              'High control over tools, messaging, and timing.',
              'Low control — media/public decides how to frame it.',
            ],
            [
              'Outcome',
              'Intended to be favorable and build trust/consensus.',
              'Can be positive OR negative.',
            ],
            [
              'Tools / Forms',
              'News releases, media kits, press conferences, tours, trade articles, talk shows, events, social media, corporate websites (plus PR advertising: corporate, image, advocacy).',
              'News reports, viral social media backlash, documentaries, investigative journalism, word of mouth.',
            ],
          ],
        },
        {
          type: 'table',
          id: 'tbl-13-5-cases',
          caption: 'Global Companies Impacted by Negative Publicity (Slide Table)',
          headers: ['Company (Home Country)', 'Nature of Negative Publicity'],
          rows: [
            [
              'Sony (Japan)',
              'Hackers attacked PlayStation online gaming network, compromising user data.',
            ],
            [
              'BP (Great Britain)',
              'Massive oil spill in the Gulf of Mexico off the coast of Louisiana.',
            ],
            [
              'Apple (United States)',
              'Employee suicides and toxic chemical injuries at Chinese supplier Foxconn Technologies.',
            ],
            [
              'Google (United States)',
              'Self-censorship of its Chinese search engine.',
            ],
            [
              'Toyota (Japan)',
              'Massive product recalls and quality issues.',
            ],
            [
              'Nike (United States)',
              "Ongoing criticism over subcontractor sweatshop conditions (featured in Michael Moore's The Big One).",
            ],
          ],
        },
      ],
    },
  ],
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
        text: "Global advertising uses the same appeals, messages, art, copy, photos, stories, and video worldwide. 2009 Top 10 ad spenders led by Procter & Gamble ($8,678M), Unilever ($6,033M), L'Oréal ($4,559M), GM ($3,268M), Nestlé ($2,615M), Coca-Cola ($2,442M), Toyota ($2,305M), J&J ($2,250M), Reckitt Benckiser ($2,236M), and Kraft Foods ($2,117M).",
      },
      {
        lead: 'Holding Companies vs. Individual Agencies (13-2):',
        text: '2010 Holding Companies (8): WPP ($14,416M) #1, Omnicom ($12,543M), Publicis ($7,175M), Interpublic ($6,532M), Dentsu ($3,600M), Aegis ($2,257M), Havas ($2,069M), Hakuhodo ($1,674M). Individual Agency Brands (6): Dentsu ($2,494M) #1, McCann Erickson ($1,438M), BBDO ($1,210M), DDB ($1,149M), JWT ($1,149M), TBWA ($1,082M). 4 selection factors: company organization, national responsiveness, area coverage, buyer perception.',
      },
      {
        lead: 'Art Directors vs. Copywriters (13-3):',
        text: 'Art directors shape overall visual look (graphics, photos, fonts, layouts). Copywriters handle headlines, subheads, and body copy using 3 global copy decisions: (1) write new host-country copy, (2) translate original (avoid errors like Pepsi "Come Alive" or Citicorp "Citi Never Sleeps"), or (3) retain home-country language elements.',
      },
      {
        lead: 'Global Media Shifts & Regional Rules (13-4):',
        text: 'Ad spend leaders: U.S. #1 ($151B in 2010), Japan #2 ($43B); BRIC drives 1/3 of growth (Russia ~30%/yr vs. 4–5% U.S./EU); TV is #1 medium globally ($176B in 2008). Print is #1 in Germany and growing in India (300 daily papers); billboards are #1 in Moscow. Restrictions: France bans TV ads by retailers; Arab countries limit depictions of women (long dresses, product-tied) and comparative/price claims; Scandinavia limits TV (no ads to kids <12 in Sweden; print 3× TV).',
      },
      {
        lead: 'PR vs. Publicity & Negative Cases (13-5):',
        text: 'PR is a planned, ongoing management function with high control to foster goodwill (news releases, press kits, events, plus corporate/image/advocacy PR ads). Publicity is earned media attention with low control—positive or negative. Slide table negative publicity cases: Sony (PlayStation hack), BP (Gulf oil spill), Apple (Foxconn supplier suicides/chemicals), Google (China self-censorship), Toyota (recalls/quality), Nike (sweatshops, The Big One).',
      },
    ],
  },
  tables: [
    {
      id: 'table-13-1-top10',
      chapterId: 'ch13',
      questionId: '13-1',
      title: 'Top 10 Global Marketers by Worldwide Ad Spending (2009)',
      subtitle: 'Exact PDF rankings and dollar figures',
      headers: ['Rank', 'Company (Country)', 'Ad Spending (2009)'],
      rows: [
        ['1', 'Procter & Gamble (U.S.)', '$8,678M'],
        ['2', 'Unilever (UK / Netherlands)', '$6,033M'],
        ['3', "L'Oréal (France)", '$4,559M'],
        ['4', 'General Motors Corp. (U.S.)', '$3,268M'],
        ['5', 'Nestlé (Switzerland)', '$2,615M'],
        ['6', 'Coca-Cola Co. (U.S.)', '$2,442M'],
        ['7', 'Toyota Motor Corp. (Japan)', '$2,305M'],
        ['8', 'Johnson & Johnson (U.S.)', '$2,250M'],
        ['9', 'Reckitt Benckiser (Great Britain)', '$2,236M'],
        ['10', 'Kraft Foods (U.S.)', '$2,117M'],
      ],
    },
    {
      id: 'table-13-2-agencies',
      chapterId: 'ch13',
      questionId: '13-2',
      title: 'Agency Holding Companies vs. Individual Agency Brands (2010)',
      subtitle: 'Definitions, roles, and 2010 revenue rankings',
      headers: ['Level', 'Definition', 'Role / Services', 'Top Examples (2010 Revenue)'],
      rows: [
        [
          'Agency Holding Companies (Organizations)',
          'Large umbrella corporations that own one or more core advertising agencies plus specialized units.',
          'Coordinate divisions covering direct marketing, marketing services, PR, and research.',
          '1. WPP ($14,416M), 2. Omnicom ($12,543M), 3. Publicis ($7,175M), 4. Interpublic Group ($6,532M), 5. Dentsu ($3,600M), 6. Aegis Group ($2,257M), 7. Havas ($2,069M), 8. Hakuhodo ($1,674M)',
        ],
        [
          'Individual Agency Brands',
          'Full-service agency brands operating under holding companies.',
          'Directly create advertising campaigns and provide market research, media buying, and direct marketing.',
          '1. Dentsu ($2,494M), 2. McCann Erickson (Interpublic — $1,438M), 3. BBDO (Omnicom — $1,210M), 4. DDB (Omnicom — $1,149M), 5. JWT (WPP — $1,149M), 6. TBWA (Omnicom — $1,082M)',
        ],
      ],
      footnote: '4 Factors in Selecting an Agency: Company organization (centralized vs. decentralized), national responsiveness, area coverage, and buyer perception.',
    },
    {
      id: 'table-13-5-pr',
      chapterId: 'ch13',
      questionId: '13-5',
      title: 'Public Relations (PR) vs. Publicity',
      subtitle: 'Comparison across nature, control, outcome, and tools/forms',
      headers: ['Basis', 'Public Relations (PR)', 'Publicity'],
      rows: [
        [
          'Nature',
          'Planned, ongoing management function that fosters goodwill and understanding.',
          'Media coverage/attention generated about a company or product (earned, not paid ad space).',
        ],
        [
          'Control',
          'High control over tools, messaging, and timing.',
          'Low control — media/public decides how to frame it.',
        ],
        [
          'Outcome',
          'Intended to be favorable and build trust/consensus.',
          'Can be positive OR negative.',
        ],
        [
          'Tools / Forms',
          'News releases, media kits, press conferences, tours, trade articles, talk shows, events, social media, corporate websites (plus PR advertising: corporate, image, advocacy).',
          'News reports, viral social media backlash, documentaries, investigative journalism, word of mouth.',
        ],
      ],
    },
    {
      id: 'table-13-5-negative-cases',
      chapterId: 'ch13',
      questionId: '13-5',
      title: 'Global Companies Impacted by Negative Publicity',
      subtitle: 'Slide table case examples',
      headers: ['Company (Home Country)', 'Nature of Negative Publicity'],
      rows: [
        ['Sony (Japan)', 'Hackers attacked PlayStation online gaming network, compromising user data.'],
        ['BP (Great Britain)', 'Massive oil spill in the Gulf of Mexico off the coast of Louisiana.'],
        ['Apple (United States)', 'Employee suicides and toxic chemical injuries at Chinese supplier Foxconn Technologies.'],
        ['Google (United States)', 'Self-censorship of its Chinese search engine.'],
        ['Toyota (Japan)', 'Massive product recalls and quality issues.'],
        ['Nike (United States)', "Ongoing criticism over subcontractor sweatshop conditions (featured in Michael Moore's The Big One)."],
      ],
    },
  ],
  flashcards: [
    {
      id: 'fc-13-1',
      chapterId: 'ch13',
      questionId: '13-1',
      front: 'Who were the Top 3 global marketers by worldwide ad spending in 2009 (with dollar figures)?',
      back: "1. Procter & Gamble (U.S.) — $8,678M; 2. Unilever (UK / Netherlands) — $6,033M; 3. L'Oréal (France) — $4,559M.",
    },
    {
      id: 'fc-13-2',
      chapterId: 'ch13',
      questionId: '13-2',
      front: 'Which holding company ranked #1 by 2010 revenue, and which individual agency brand ranked #1?',
      back: 'Holding company #1: WPP ($14,416M), followed by Omnicom ($12,543M). Individual agency brand #1: Dentsu ($2,494M), followed by McCann Erickson ($1,438M).',
    },
    {
      id: 'fc-13-3',
      chapterId: 'ch13',
      questionId: '13-2',
      front: 'What are the 4 factors in selecting an advertising agency?',
      back: '1. Company organization (centralized vs. decentralized), 2. National responsiveness, 3. Area coverage, and 4. Buyer perception.',
    },
    {
      id: 'fc-13-4',
      chapterId: 'ch13',
      questionId: '13-3',
      front: 'What are the 3 key global copy decisions made by copywriters?',
      back: '(1) Prepare new copy in the host country language, (2) Translate original copy into target language (avoid Pepsi "Come Alive" / Citicorp "Citi Never Sleeps" errors), (3) Leave some or all copy elements in the home country language.',
    },
    {
      id: 'fc-13-5',
      chapterId: 'ch13',
      questionId: '13-4',
      front: 'Cite the global ad spending figures for the U.S., Japan, and TV globally.',
      back: 'U.S. #1 ($151B in 2010), Japan #2 ($43B in 2010), and TV #1 medium globally ($176B in 2008). BRIC generates 1/3 of growth (Russia ~30%/yr vs. 4–5% U.S./EU).',
    },
    {
      id: 'fc-13-6',
      chapterId: 'ch13',
      questionId: '13-4',
      front: 'Contrast regional media restrictions in France, Scandinavia, and Arab Countries.',
      back: 'France bans TV ads by retailers. Scandinavia limits TV ads (no ads to kids <12 in Sweden; print 3× TV). Arab countries depict people less, show women only in product-tied ads wearing long dresses, value brevity, and limit comparative/price claims.',
    },
    {
      id: 'fc-13-7',
      chapterId: 'ch13',
      questionId: '13-5',
      front: 'How do Public Relations (PR) and Publicity differ in control and outcome?',
      back: 'PR has HIGH control (planned, ongoing function intended to be favorable). Publicity has LOW control (earned media attention that can be positive OR negative).',
    },
    {
      id: 'fc-13-8',
      chapterId: 'ch13',
      questionId: '13-5',
      front: 'Name all 6 companies in the negative publicity slide table and their issues.',
      back: 'Sony (PlayStation data hack), BP (Gulf oil spill), Apple (Foxconn supplier suicides/toxic chemicals), Google (China search self-censorship), Toyota (product recalls/quality), Nike (sweatshops, The Big One).',
    },
  ],
  quiz: [
    {
      id: 'qz-13-1',
      chapterId: 'ch13',
      questionId: '13-1',
      question: 'According to the 2009 worldwide ad spending table, how much did #1 Procter & Gamble spend?',
      options: ['$6,033M', '$8,678M', '$12,543M', '$14,416M'],
      correctIndex: 1,
      explanation: 'Procter & Gamble (U.S.) ranked #1 in 2009 ad spending at $8,678M. Unilever was #2 at $6,033M.',
    },
    {
      id: 'qz-13-2',
      chapterId: 'ch13',
      questionId: '13-2',
      question: 'Which individual agency brand ranked #1 in 2010 revenue at $2,494M?',
      options: ['BBDO', 'JWT', 'Dentsu', 'McCann Erickson'],
      correctIndex: 2,
      explanation: 'Dentsu ($2,494M) ranked #1 among individual agency brands, ahead of McCann Erickson ($1,438M) and BBDO ($1,210M).',
    },
    {
      id: 'qz-13-3',
      chapterId: 'ch13',
      questionId: '13-4',
      question: 'In which country are outdoor billboards the #1 medium because massive traffic jams create captive audiences?',
      options: ['Germany', 'Moscow (Russia)', 'India', 'France'],
      correctIndex: 1,
      explanation: 'Moscow lists outdoor billboards as #1 due to massive traffic jams creating captive audiences.',
    },
    {
      id: 'qz-13-4',
      chapterId: 'ch13',
      questionId: '13-4',
      question: 'Which Scandinavian restriction is specifically noted in the PDF?',
      options: [
        'Bans TV advertising by retailers',
        'No advertising to children under 12 in Sweden',
        'Complete ban on print newspapers',
        'Mandatory price comparisons on TV ads',
      ],
      correctIndex: 1,
      explanation: 'Sweden bans advertising to children under 12 (and print spending in Scandinavia is 3× higher than TV). France bans TV advertising by retailers.',
    },
    {
      id: 'qz-13-5',
      chapterId: 'ch13',
      questionId: '13-5',
      question: 'Which company was linked to Michael Moore’s documentary "The Big One" in the negative publicity table?',
      options: ['Apple', 'BP', 'Nike', 'Toyota'],
      correctIndex: 2,
      explanation: "Nike (United States) faced ongoing criticism over subcontractor sweatshop conditions, featured in Michael Moore's The Big One.",
    },
  ],
};
