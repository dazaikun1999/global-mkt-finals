import { ChapterData } from '../types/study';

export const chapter9: ChapterData = {
  id: 'ch9',
  number: 9,
  tabLabel: 'Ch 9 · Market Entry',
  title: 'Global Market Entry Strategies',
  shortTitle: 'Market Entry Strategies',
  subtitle: 'Licensing, FDI forms (JV, Equity, Greenfield, Acquisition), GSPs, emerging-market risks, Keiretsu vs. Chaebol, and Table 9-6.',
  pdfPages: 'Pages 6–9',
  questionRange: '9-1 to 9-7',
  expectedQuestionCount: 7,
  iconName: 'globe',
  palette: {
    card: '#F6D7B0',
    soft: '#FEF2E2',
    dark: '#382B1E',
    ink: '#4D3319',
    inkDark: '#FBEBD7',
    border: 'rgba(77, 51, 25, 0.14)',
    accent: '#B86E22',
  },
  keyHighlights: [
    'Licensing Pros & Cons',
    '4 FDI Forms & Examples',
    'Keiretsu vs. Chaebol',
    'Table 9-6 Expansion Matrix',
  ],
  questions: [
    {
      id: '9-1',
      chapterId: 'ch9',
      prompt: 'Advantages and disadvantages of licensing as a market-entry strategy.',
      shortTag: 'Licensing Pros & Cons',
      summaryAnswer:
        'A contractual right for a licensee to use an asset (patent, trade secret, brand, formulation) for royalties/fees. Special forms: Contract Manufacturing & Franchising. Pros: little initial investment, circumvents barriers, attractive ROI, low cost. Cons: limited participation, lost potential profits, lack of control, competitor/IP risk.',
      blocks: [
        {
          type: 'paragraph',
          lead: 'Definition:',
          text: 'A contractual agreement where a licensor grants a licensee the right to use an asset (patent, trade secret, brand name, or product formulation) in exchange for royalties or license fees. (Special forms: Contract Manufacturing and Franchising.)',
        },
        {
          type: 'table',
          id: 'tbl-9-1-licensing',
          caption: 'Licensing: 5 Advantages vs. 5 Disadvantages',
          headers: ['Advantages', 'Disadvantages'],
          rows: [
            [
              'Additional profitability with little initial investment.',
              'Limited participation in the foreign market.',
            ],
            [
              'Circumvents tariffs, quotas, and other export barriers.',
              'Potential returns/profits may be lost.',
            ],
            [
              'Attractive ROI (return on investment).',
              'Lack of control over quality and operations.',
            ],
            [
              'Low cost to implement.',
              'Licensee may become a future competitor.',
            ],
            [
              'Best practice: Use cross-technology agreements to reduce inequities.',
              'Licensee may exploit company resources/IP.',
            ],
          ],
        },
      ],
    },
    {
      id: '9-2',
      chapterId: 'ch9',
      prompt: 'Compare and contrast the different forms of foreign investments (FDI).',
      shortTag: '4 Forms of FDI & Examples',
      summaryAnswer:
        'Four FDI modes: Joint Venture (GM–Toyota NUMMI, Ford–Mazda, GM–SAIC, Ford–Mahindra), Equity Stake (Fiat–Chrysler 30%, VW–Skoda, Renault–Nissan 35%), Greenfield (Honda IN, Hyundai GA, BMW SC, Toyota KY), and Acquisition (Tata–Jaguar/Land Rover, Geely–Volvo, VW–SEAT).',
      blocks: [
        {
          type: 'table',
          id: 'tbl-9-2-fdi',
          caption: 'Forms of Foreign Direct Investment (FDI)',
          headers: ['Form', 'Ownership & Setup', 'Key Pros', 'Key Cons', 'Textbook Examples'],
          rows: [
            [
              'Joint Venture (JV)',
              'Shared ownership of a newly created entity in a single country.',
              'Risk sharing (financial/political), synergy, local learning, overcomes entry barriers.',
              'Share rewards, requires strong coordination, conflict risk, partner may become competitor.',
              'GM–Toyota (NUMMI), Ford–Mazda, GM–SAIC, Ford–Mahindra.',
            ],
            [
              'Equity Stake',
              'Partial (minority or majority) ownership bought in an existing firm.',
              'Faster entry, leverage existing brand/distribution, shared capital risk.',
              'Less than full control (if minority); potential governance clashes.',
              'Fiat–Chrysler (30%), VW–Skoda, Renault–Nissan (35%).',
            ],
            [
              'Greenfield / New Operations',
              'Full ownership built from scratch (new plant/subsidiary).',
              'Maximum control, custom-built facilities, no legacy issues.',
              'Highest cost, slowest entry, highest financial/political risk.',
              'Honda (Indiana), Hyundai (Georgia), BMW (SC), Toyota (KY).',
            ],
            [
              'Acquisition',
              'Outright purchase of an existing foreign enterprise.',
              'Immediate market share, brand, facilities, and customer base.',
              'High purchase cost, integration/cultural clash challenges.',
              'Tata Motors–Jaguar/Land Rover, Geely–Volvo, VW–SEAT.',
            ],
          ],
        },
      ],
    },
    {
      id: '9-3',
      chapterId: 'ch9',
      prompt: 'Factors contributing to the successful launch of a global strategic partnership (GSP).',
      shortTag: 'GSP Traits & 6 Success Factors',
      summaryAnswer:
        'Partners stay independent, share benefits/control, and contribute continuously. Six success factors: (1) Mission (win-win), (2) Strategy (aligned), (3) Governance (consensus & equality), (4) Culture (shared values), (5) Organization (innovative structures), (6) Management (unitary authority).',
      blocks: [
        {
          type: 'paragraph',
          text: '(Core GSP Traits: Partners remain independent, share benefits/control, and make ongoing contributions.)',
          italic: true,
        },
        {
          type: 'list',
          ordered: true,
          heading: '6 Key Success Factors:',
          items: [
            {
              lead: 'Mission:',
              text: 'Must create a win-win situation driven by mutual need or advantage.',
            },
            {
              lead: 'Strategy:',
              text: 'If a firm runs multiple separate GSPs, strategies must be aligned upfront to avoid conflicts.',
            },
            {
              lead: 'Governance:',
              text: 'Discussion and consensus must be the norm; partners must be viewed as equals.',
            },
            {
              lead: 'Culture:',
              text: 'Strong personal chemistry and a shared set of values.',
            },
            {
              lead: 'Organization:',
              text: 'Innovative structures to manage the complexity of multi-country operations.',
            },
            {
              lead: 'Management:',
              text: 'Identify divisive issues in advance and establish clear, unitary lines of authority so all partners commit.',
            },
          ],
        },
      ],
    },
    {
      id: '9-4',
      chapterId: 'ch9',
      prompt: 'Challenges associated with partnerships in developing countries (and Asian/emerging markets).',
      shortTag: 'Slide 26 Problems & Risks',
      summaryAnswer:
        'Four common problem areas: (1) Different Dreams, (2) Unequal Contribution & Dependence, (3) Management Philosophy Differences, (4) No Corporate Memory. Additional risks: weak IP, political/regulatory instability, profit repatriation/currency volatility, limited infrastructure/suppliers/partners.',
      blocks: [
        {
          type: 'list',
          ordered: true,
          heading: '4 Common Problem Areas (Slide 26):',
          items: [
            {
              lead: 'Different Dreams:',
              text: 'Partners enter with conflicting long-term goals/agendas.',
            },
            {
              lead: 'Unequal Contribution & Dependence:',
              text: 'Both partners must contribute and depend on each other enough to justify staying committed.',
            },
            {
              lead: 'Management Philosophy Differences:',
              text: 'Clashes in expectations, decision-making styles, and operational approaches.',
            },
            {
              lead: 'No Corporate Memory:',
              text: 'High turnover or poor documentation causes lessons learned to be lost.',
            },
          ],
        },
        {
          type: 'list',
          heading: 'Additional Developing-Country Risks:',
          items: [
            {
              text: 'Weak intellectual property (IP) and trademark enforcement.',
            },
            {
              text: 'Political/regulatory instability and shifting government rules.',
            },
            {
              text: 'Difficulty repatriating profits and currency volatility.',
            },
            {
              text: 'Limited local infrastructure, reliable suppliers, or skilled partners.',
            },
          ],
        },
      ],
    },
    {
      id: '9-5',
      chapterId: 'ch9',
      prompt: 'Special forms of cooperative strategies found in Asia.',
      shortTag: 'Keiretsu vs Chaebol',
      summaryAnswer:
        'Keiretsu (Japan): enterprise group with bank ownership and cross-ownership, executives on each other’s boards (Mitsubishi, Mitsui, Toyota group). Chaebol (South Korea): dozens of firms centered on a bank/holding company, controlled by a founding family (Samsung, LG, Hyundai, Daewoo).',
      blocks: [
        {
          type: 'table',
          id: 'tbl-9-5-asia',
          caption: 'Keiretsu (Japan) vs. Chaebol (South Korea)',
          headers: ['Feature', 'Keiretsu (Japan)', 'Chaebol (South Korea)'],
          rows: [
            [
              'Structure',
              'Inter-business alliance / enterprise group of allied firms fighting for market share.',
              'Dozens of companies centered around a bank or holding company.',
            ],
            [
              'Ownership & Control',
              'Bank ownership of large stock blocks + cross-ownership between buyers & non-financial suppliers.',
              'Dominated and controlled by a founding family.',
            ],
            [
              'Coordination',
              "Executives legally sit on each other's boards, share information, and coordinate prices.",
              'Centralized family-led strategic control across diversified industries.',
            ],
            [
              'Examples',
              'Enterprise/bank-centered Japanese business families (e.g., Mitsubishi, Mitsui, Toyota group).',
              'Samsung, LG, Hyundai, Daewoo.',
            ],
          ],
        },
      ],
    },
    {
      id: '9-6',
      chapterId: 'ch9',
      prompt: 'Evolution of cooperative strategies in the twenty-first century.',
      shortTag: 'Convergence, Super-Alliances & Virtual',
      summaryAnswer:
        'Four converging industries form cross-industry alliances: Computers, Communications, Consumer Electronics, and Entertainment. Traditional alliances evolve into Super-alliances (massive multi-partner global networks) and Virtual Corporations (fluid IT-linked networks).',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'Industry Convergence:',
              text: 'Companies across four converging industries increasingly form cross-industry alliances:',
              subItems: [
                { lead: '1.', text: 'Computers' },
                { lead: '2.', text: 'Communications' },
                { lead: '3.', text: 'Consumer Electronics' },
                { lead: '4.', text: 'Entertainment' },
              ],
            },
            {
              lead: 'Beyond Traditional Strategic Alliances:',
              text: 'Cooperative strategies are evolving into:',
              subItems: [
                {
                  lead: 'Super-alliances:',
                  text: 'Massive, multi-partner global networks.',
                },
                {
                  lead: 'Virtual Corporations:',
                  text: 'Fluid networks of independent companies temporarily linked by IT to share skills, costs, and market access without heavy fixed hierarchy.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: '9-7',
      chapterId: 'ch9',
      prompt: 'Market Expansion Strategies Matrix (Table 9-6) & Global Company Examples.',
      shortTag: 'Table 9-6 2×2 Matrix',
      summaryAnswer:
        '1. Narrow Focus (few segments, few countries). 2. Country Focus (many segments, few countries). 3. Country Diversification (few segments, many countries: Starbucks, Nike, Intel). 4. Global Diversification (many segments, many countries: Nestlé, P&G, Unilever, GE).',
      blocks: [
        {
          type: 'paragraph',
          text: 'Companies expand either by entering new markets in existing countries or new countries for existing market segments:',
        },
        {
          type: 'matrix',
          id: 'mat-9-6',
          caption: 'Market Expansion Strategies Matrix (Table 9-6)',
          cornerLabel: 'Country / Market Scope',
          colHeaders: [
            'Market Concentration (Few segments)',
            'Market Diversification (Many segments)',
          ],
          rowHeaders: [
            'Country Concentration (Few countries)',
            'Country Diversification (Many countries)',
          ],
          cells: [
            {
              title: '1. Narrow Focus',
              body: 'Small/specialized domestic or regional niche firms targeting a tight segment in few countries.',
            },
            {
              title: '2. Country Focus',
              body: 'Firms serving many product/customer segments within only a few countries (e.g., early-stage regional conglomerates or domestic retail leaders).',
            },
            {
              title: '3. Country Diversification',
              body: 'Firms selling a focused product line/segment globally.',
              examples: 'Starbucks in cafes, Nike in athletic gear, Intel in chips.',
            },
            {
              title: '4. Global Diversification',
              body: 'Firms selling many product lines/segments across many countries.',
              examples: 'Nestlé, Procter & Gamble, Unilever, General Electric.',
            },
          ],
        },
      ],
    },
  ],
  summarySection: {
    title: 'Summary & Key Takeaways (Questions Covered)',
    questionsCovered: [
      { id: '9-1', label: 'Licensing pros & cons (special forms & best practice)' },
      { id: '9-2', label: 'Forms of FDI: JV, Equity Stake, Greenfield, Acquisition' },
      { id: '9-3', label: 'Global Strategic Partnerships (GSPs) — 6 success factors' },
      { id: '9-4', label: 'Developing-country partnership challenges (Slide 26)' },
      { id: '9-5', label: 'Asia cooperative models: Keiretsu vs. Chaebol' },
      { id: '9-6', label: '21st-century convergence, super-alliances & virtual corps' },
      { id: '9-7', label: 'Table 9-6 Market Expansion Strategies Matrix' },
    ],
    takeaways: [
      {
        lead: 'Licensing Trade-Offs (9-1):',
        text: 'Grants use of patents, trade secrets, brand, or formulations for royalties/fees (special forms: Contract Manufacturing and Franchising). Pros: little initial investment, circumvents tariffs/quotas, attractive ROI, low cost. Cons: limited participation, lost potential profits, lack of control, competitor/IP exploitation risk. Best practice: cross-technology agreements.',
      },
      {
        lead: '4 Forms of FDI & Auto Examples (9-2):',
        text: 'Joint Venture (GM–Toyota NUMMI, Ford–Mazda, GM–SAIC, Ford–Mahindra), Equity Stake (Fiat–Chrysler 30%, VW–Skoda, Renault–Nissan 35%), Greenfield (Honda IN, Hyundai GA, BMW SC, Toyota KY), and Acquisition (Tata Motors–Jaguar/Land Rover, Geely–Volvo, VW–SEAT).',
      },
      {
        lead: 'GSP 6 Key Success Factors (9-3):',
        text: 'Partners stay independent, share benefits/control, and contribute continuously. Success depends on: Mission (win-win), Strategy (aligned), Governance (consensus/equals), Culture (shared values), Organization (innovative structures), and Management (clear unitary lines of authority).',
      },
      {
        lead: 'Developing-Country Challenges (9-4):',
        text: 'Slide 26 highlights 4 core traps: Different Dreams, Unequal Contribution & Dependence, Management Philosophy Differences, and No Corporate Memory—compounded by weak IP enforcement, political/regulatory instability, profit repatriation/currency volatility, and limited infrastructure or suppliers.',
      },
      {
        lead: 'Keiretsu vs. Chaebol (9-5):',
        text: 'Japanese Keiretsu rely on bank stock blocks and cross-ownership with interlocking boards (Mitsubishi, Mitsui, Toyota group). South Korean Chaebol cluster dozens of firms under centralized founding-family control (Samsung, LG, Hyundai, Daewoo).',
      },
      {
        lead: '21st-Century Evolution (9-6):',
        text: 'Cross-industry alliances span 4 converging industries: Computers, Communications, Consumer Electronics, and Entertainment—evolving beyond traditional alliances into Super-alliances and IT-linked Virtual Corporations.',
      },
      {
        lead: 'Table 9-6 Expansion Matrix (9-7):',
        text: '1. Narrow Focus (few segments, few countries), 2. Country Focus (many segments, few countries), 3. Country Diversification (focused line globally: Starbucks, Nike, Intel), and 4. Global Diversification (many lines globally: Nestlé, Procter & Gamble, Unilever, General Electric).',
      },
    ],
  },
  tables: [
    {
      id: 'table-9-1-licensing',
      chapterId: 'ch9',
      questionId: '9-1',
      title: 'Licensing: Advantages vs. Disadvantages',
      subtitle: 'Special forms: Contract Manufacturing and Franchising',
      headers: ['Advantages', 'Disadvantages'],
      rows: [
        [
          'Additional profitability with little initial investment.',
          'Limited participation in the foreign market.',
        ],
        [
          'Circumvents tariffs, quotas, and other export barriers.',
          'Potential returns/profits may be lost.',
        ],
        [
          'Attractive ROI (return on investment).',
          'Lack of control over quality and operations.',
        ],
        [
          'Low cost to implement.',
          'Licensee may become a future competitor.',
        ],
        [
          'Best practice: Use cross-technology agreements to reduce inequities.',
          'Licensee may exploit company resources/IP.',
        ],
      ],
    },
    {
      id: 'table-9-2-fdi',
      chapterId: 'ch9',
      questionId: '9-2',
      title: 'Forms of Foreign Direct Investment (FDI)',
      subtitle: 'Ownership, pros, cons, and textbook examples',
      headers: ['Form', 'Ownership & Setup', 'Key Pros', 'Key Cons', 'Textbook Examples'],
      rows: [
        [
          'Joint Venture (JV)',
          'Shared ownership of a newly created entity in a single country.',
          'Risk sharing (financial/political), synergy, local learning, overcomes entry barriers.',
          'Share rewards, requires strong coordination, conflict risk, partner may become competitor.',
          'GM–Toyota (NUMMI), Ford–Mazda, GM–SAIC, Ford–Mahindra.',
        ],
        [
          'Equity Stake',
          'Partial (minority or majority) ownership bought in an existing firm.',
          'Faster entry, leverage existing brand/distribution, shared capital risk.',
          'Less than full control (if minority); potential governance clashes.',
          'Fiat–Chrysler (30%), VW–Skoda, Renault–Nissan (35%).',
        ],
        [
          'Greenfield / New Operations',
          'Full ownership built from scratch (new plant/subsidiary).',
          'Maximum control, custom-built facilities, no legacy issues.',
          'Highest cost, slowest entry, highest financial/political risk.',
          'Honda (Indiana), Hyundai (Georgia), BMW (SC), Toyota (KY).',
        ],
        [
          'Acquisition',
          'Outright purchase of an existing foreign enterprise.',
          'Immediate market share, brand, facilities, and customer base.',
          'High purchase cost, integration/cultural clash challenges.',
          'Tata Motors–Jaguar/Land Rover, Geely–Volvo, VW–SEAT.',
        ],
      ],
    },
    {
      id: 'table-9-5-asia',
      chapterId: 'ch9',
      questionId: '9-5',
      title: 'Keiretsu (Japan) vs. Chaebol (South Korea)',
      subtitle: 'Special forms of cooperative strategies found in Asia',
      headers: ['Feature', 'Keiretsu (Japan)', 'Chaebol (South Korea)'],
      rows: [
        [
          'Structure',
          'Inter-business alliance / enterprise group of allied firms fighting for market share.',
          'Dozens of companies centered around a bank or holding company.',
        ],
        [
          'Ownership & Control',
          'Bank ownership of large stock blocks + cross-ownership between buyers & non-financial suppliers.',
          'Dominated and controlled by a founding family.',
        ],
        [
          'Coordination',
          "Executives legally sit on each other's boards, share information, and coordinate prices.",
          'Centralized family-led strategic control across diversified industries.',
        ],
        [
          'Examples',
          'Enterprise/bank-centered Japanese business families (e.g., Mitsubishi, Mitsui, Toyota group).',
          'Samsung, LG, Hyundai, Daewoo.',
        ],
      ],
    },
    {
      id: 'table-9-6-matrix',
      chapterId: 'ch9',
      questionId: '9-7',
      title: 'Table 9-6: Market Expansion Strategies Matrix',
      subtitle: 'Country Concentration/Diversification × Market Concentration/Diversification',
      headers: ['Strategy', 'Country Scope', 'Market Scope', 'Examples'],
      rows: [
        [
          '1. Narrow Focus',
          'Concentration (Few countries)',
          'Concentration (Few segments)',
          'Small/specialized domestic or regional niche firms.',
        ],
        [
          '2. Country Focus',
          'Concentration (Few countries)',
          'Diversification (Many segments)',
          'Early-stage regional conglomerates or domestic retail leaders.',
        ],
        [
          '3. Country Diversification',
          'Diversification (Many countries)',
          'Concentration (Few segments)',
          'Starbucks (cafes), Nike (athletic gear), Intel (chips).',
        ],
        [
          '4. Global Diversification',
          'Diversification (Many countries)',
          'Diversification (Many segments)',
          'Nestlé, Procter & Gamble, Unilever, General Electric.',
        ],
      ],
    },
  ],
  flashcards: [
    {
      id: 'fc-9-1',
      chapterId: 'ch9',
      questionId: '9-1',
      front: 'What are the two special forms of licensing, and what is the licensing best practice?',
      back: 'Special forms: Contract Manufacturing and Franchising. Best practice: Use cross-technology agreements to reduce inequities.',
    },
    {
      id: 'fc-9-2',
      chapterId: 'ch9',
      questionId: '9-2',
      front: 'Give the equity stake percentages for Fiat–Chrysler and Renault–Nissan.',
      back: 'Fiat–Chrysler (30%) and Renault–Nissan (35%). VW–Skoda is also listed as an Equity Stake example.',
    },
    {
      id: 'fc-9-3',
      chapterId: 'ch9',
      questionId: '9-2',
      front: 'Which textbook examples represent Greenfield / New Operations vs. Acquisition?',
      back: 'Greenfield: Honda (Indiana), Hyundai (Georgia), BMW (SC), Toyota (KY). Acquisition: Tata Motors–Jaguar/Land Rover, Geely–Volvo, VW–SEAT.',
    },
    {
      id: 'fc-9-4',
      chapterId: 'ch9',
      questionId: '9-3',
      front: 'List the 6 Key Success Factors of a Global Strategic Partnership (GSP).',
      back: '1. Mission (win-win), 2. Strategy (aligned), 3. Governance (consensus/equals), 4. Culture (shared values), 5. Organization (innovative structures), 6. Management (clear unitary lines of authority).',
    },
    {
      id: 'fc-9-5',
      chapterId: 'ch9',
      questionId: '9-4',
      front: 'What are the 4 Common Problem Areas (Slide 26) in developing-country partnerships?',
      back: '1. Different Dreams, 2. Unequal Contribution & Dependence, 3. Management Philosophy Differences, and 4. No Corporate Memory.',
    },
    {
      id: 'fc-9-6',
      chapterId: 'ch9',
      questionId: '9-5',
      front: 'How does ownership & control differ between Japanese Keiretsu and South Korean Chaebol?',
      back: 'Keiretsu: Bank ownership of large stock blocks + cross-ownership between buyers & non-financial suppliers (Mitsubishi, Mitsui, Toyota group). Chaebol: Dominated and controlled by a founding family (Samsung, LG, Hyundai, Daewoo).',
    },
    {
      id: 'fc-9-7',
      chapterId: 'ch9',
      questionId: '9-6',
      front: 'Name the 4 converging industries driving 21st-century cross-industry alliances.',
      back: '1. Computers, 2. Communications, 3. Consumer Electronics, and 4. Entertainment.',
    },
    {
      id: 'fc-9-8',
      chapterId: 'ch9',
      questionId: '9-7',
      front: 'In Table 9-6, contrast Country Diversification vs. Global Diversification.',
      back: 'Country Diversification (focused segment, many countries): Starbucks, Nike, Intel. Global Diversification (many segments, many countries): Nestlé, Procter & Gamble, Unilever, General Electric.',
    },
  ],
  quiz: [
    {
      id: 'qz-9-1',
      chapterId: 'ch9',
      questionId: '9-2',
      question: 'Which pair is a textbook example of an Acquisition (rather than Greenfield or JV)?',
      options: [
        'GM–Toyota (NUMMI)',
        'Honda (Indiana)',
        'Tata Motors–Jaguar/Land Rover',
        'Renault–Nissan (35%)',
      ],
      correctIndex: 2,
      explanation: 'Tata Motors–Jaguar/Land Rover, Geely–Volvo, and VW–SEAT are the Acquisition examples. NUMMI is a JV, Honda IN is Greenfield, and Renault–Nissan is Equity Stake.',
    },
    {
      id: 'qz-9-2',
      chapterId: 'ch9',
      questionId: '9-2',
      question: 'Which FDI form involves partial ownership bought in an existing firm, such as Fiat–Chrysler (30%)?',
      options: ['Joint Venture (JV)', 'Equity Stake', 'Greenfield', 'Licensing'],
      correctIndex: 1,
      explanation: 'An Equity Stake is partial (minority or majority) ownership bought in an existing firm.',
    },
    {
      id: 'qz-9-3',
      chapterId: 'ch9',
      questionId: '9-4',
      question: 'Which of the following is one of the 4 Common Problem Areas from Slide 26?',
      options: [
        'Tariff Escalation',
        'No Corporate Memory',
        'Dual Extension Error',
        'Currency Pegging',
      ],
      correctIndex: 1,
      explanation: 'Slide 26 lists: Different Dreams, Unequal Contribution & Dependence, Management Philosophy Differences, and No Corporate Memory.',
    },
    {
      id: 'qz-9-4',
      chapterId: 'ch9',
      questionId: '9-5',
      question: 'Which statement accurately describes a South Korean Chaebol?',
      options: [
        'Enterprise group with bank cross-ownership like Mitsubishi and Toyota',
        'Dozens of companies centered around a bank/holding company, controlled by a founding family',
        'Temporary IT-linked network with no hierarchy',
        'Outsourced export department serving small manufacturers',
      ],
      correctIndex: 1,
      explanation: 'Chaebol (Samsung, LG, Hyundai, Daewoo) are dozens of companies centered around a bank or holding company and dominated by a founding family.',
    },
    {
      id: 'qz-9-5',
      chapterId: 'ch9',
      questionId: '9-7',
      question: 'Under Table 9-6, Starbucks, Nike, and Intel belong to which strategy quadrant?',
      options: [
        '1. Narrow Focus',
        '2. Country Focus',
        '3. Country Diversification',
        '4. Global Diversification',
      ],
      correctIndex: 2,
      explanation: 'Starbucks (cafes), Nike (athletic gear), and Intel (chips) pursue Country Diversification: a focused product line/segment across many countries.',
    },
  ],
};
