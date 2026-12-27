import { ChapterData } from '../types/study';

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
  questions: [
    {
      id: '10-1',
      chapterId: 'ch10',
      prompt: 'Basic product concepts underlying a successful global marketing product strategy.',
      shortTag: 'Product Basics & Buyer Orientation',
      summaryAnswer:
        'A product is a good, service, or idea with tangible attributes (size, color, voltage—110v vs. 220v plugs) and intangible attributes (service, warranty, brand image, status). Classified as Consumer vs. Industrial (PVC pipe) goods. Buyer Orientation Framework: Convenience, Preference, Shopping, Specialty. Global design elements: packaging, labeling (GMO/tobacco warnings), aesthetics, and express warranties.',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'Definition of a Product:',
              text: 'A good, service, or idea made up of both:',
              subItems: [
                {
                  lead: 'Tangible attributes:',
                  text: 'Physical features (size, color, voltage—e.g., 110v vs. 220v plugs).',
                },
                {
                  lead: 'Intangible attributes:',
                  text: 'Service, warranty, brand image, status.',
                },
              ],
            },
            {
              lead: 'Product Classification:',
              text: 'Consumer Goods (bought for personal/household use) vs. Industrial Goods (used in production/operations—e.g., PVC pipe).',
            },
            {
              lead: 'Buyer Orientation Framework',
              text: '(based on effort, risk, and buyer involvement):',
              subItems: [
                { lead: '1. Convenience', text: '(minimal effort, low risk)' },
                { lead: '2. Preference', text: '(habitual brand preference)' },
                { lead: '3. Shopping', text: '(compare quality, features, price)' },
                { lead: '4. Specialty', text: '(high involvement, strong brand insistence)' },
              ],
            },
            {
              lead: 'Key Global Design Elements:',
              text: 'Packaging (protection, eco-packaging, communication cues), labeling (legal/regulatory info like GMO or tobacco warnings), aesthetics, and express warranties (written guarantee & competitive tool).',
            },
          ],
        },
      ],
    },
    {
      id: '10-2',
      chapterId: 'ch10',
      prompt: 'Compare and contrast local, international, and global products and brands.',
      shortTag: 'Local, Intl & Global Brands',
      summaryAnswer:
        'Local (single national market), International (regional markets / "Euro-brands", e.g., Honda Fit in Japan / Jazz in Europe), Global (all world regions with consistent positioning: Gillette, Coca-Cola, iPod). Global brand ≠ global product (iPod = brand; MP3 player = product). 3 traits: quality signal, global myth, social responsibility.',
      blocks: [
        {
          type: 'table',
          id: 'tbl-10-2-brands',
          caption: 'Local vs. International vs. Global Products & Brands',
          headers: ['Type', 'Geographic Scope', 'Positioning / Name', 'Examples'],
          rows: [
            [
              'Local Products / Brands',
              'Single national market.',
              'Tailored strictly to domestic tastes; lifeblood of domestic firms & a major competitive hurdle for multinationals.',
              'Domestic food/beverage brands limited to one country.',
            ],
            [
              'International Products / Brands',
              'Several markets within a particular region.',
              'Often adapted regionally (e.g., "Euro-brands"); may use different names across markets.',
              'Honda 5-door hatchback (Fit in Japan, Jazz in Europe).',
            ],
            [
              'Global Products / Brands',
              'Offered in all world regions.',
              'Same name, similar image, and consistent positioning worldwide.',
              'Gillette, Coca-Cola, iPod.',
            ],
          ],
        },
        {
          type: 'list',
          items: [
            {
              lead: 'Crucial Distinction:',
              text: 'A global brand ≠ a global product (e.g., iPod = brand; MP3 player = product).',
            },
            {
              lead: '3 Global Brand Characteristics:',
              text: '(1) Quality signal (supports premium price), (2) Global myth (links brand to global consumer culture), and (3) Social responsibility.',
            },
          ],
        },
      ],
    },
    {
      id: '10-3',
      chapterId: 'ch10',
      prompt: "How Maslow's needs hierarchy helps global marketers understand benefits sought worldwide.",
      shortTag: 'Maslow vs. Asian Hierarchy',
      summaryAnswer:
        'Levels 1–2 match (Physiological, Safety). Levels 3–5 differ culturally: Western Social / External & internal esteem / Self-actualization vs. Asian Affiliation / Admiration / Status. Developing markets focus on physical needs; affluent markets emphasize higher-order prestige, identity, and group status.',
      blocks: [
        {
          type: 'paragraph',
          text: "Maslow's hierarchy shows that consumers seek different benefits depending on their economic development and cultural context:",
        },
        {
          type: 'table',
          id: 'tbl-10-3-maslow',
          caption: "Maslow's Hierarchy (Western) vs. Asian Hierarchy of Needs",
          headers: ['Level', "Maslow's Hierarchy (Western)", 'Asian Hierarchy of Needs', 'Category'],
          rows: [
            ['1 (Base)', 'Physiological', 'Physiological', 'Physical'],
            ['2', 'Safety', 'Safety', 'Physical'],
            ['3', 'Social', 'Affiliation', 'Social'],
            ['4', 'External & internal esteem', 'Admiration', 'Social'],
            ['5 (Top)', 'Self-actualization', 'Status', 'Personal / Social'],
          ],
        },
        {
          type: 'list',
          heading: 'Marketing Application:',
          items: [
            {
              lead: 'In developing/lower-income markets,',
              text: 'buyers focus on basic physical needs (physiological & safety)—marketers emphasize affordability, nutrition, durability, and reliability.',
            },
            {
              lead: 'In developed/affluent markets,',
              text: 'buyers pursue higher-order needs (esteem, self-actualization, or status/admiration in Asia)—marketers emphasize prestige, lifestyle, identity, and self-expression.',
            },
            {
              text: 'The Asian Hierarchy reminds marketers that group affiliation, admiration, and social status often outweigh individual self-actualization.',
            },
          ],
        },
      ],
    },
    {
      id: '10-4',
      chapterId: 'ch10',
      prompt: 'Outline the importance of "country of origin" as a brand element.',
      shortTag: 'Country of Origin Cues',
      summaryAnswer:
        'Country perceptions extend automatically to brands: France (luxury, romance, perfume), Germany (engineering precision, reliability, performance), Japan (quality, innovation, electronics/auto), Italy (style, fashion, design, craftsmanship). Acts as a mental shortcut/quality cue—or a liability if country image is negative.',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'Core Principle:',
              text: "Consumers' perceptions of and attitudes toward a country automatically extend to products and brands originating from that country.",
            },
            {
              lead: 'Key Slide Examples:',
              text: 'Core country associations highlighted in the slides:',
              subItems: [
                {
                  lead: 'France:',
                  text: 'Luxury, romance, sophistication (e.g., French perfume).',
                },
                {
                  lead: 'Germany:',
                  text: 'Engineering precision, reliability, performance.',
                },
                {
                  lead: 'Japan:',
                  text: 'Quality, innovation, electronics/automotive excellence.',
                },
                {
                  lead: 'Italy:',
                  text: 'Style, fashion, design, craftsmanship.',
                },
              ],
            },
            {
              lead: 'Why It Matters:',
              text: 'Two strategic effects on brand positioning and pricing:',
              subItems: [
                {
                  text: 'Acts as a mental shortcut/quality cue that builds trust and supports premium pricing.',
                },
                {
                  text: 'Can be a liability if a country has negative quality perceptions (forcing companies to downplay origin or build strong global brand equity instead).',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: '10-5',
      chapterId: 'ch10',
      prompt: 'Five strategic alternatives in the global product planning process.',
      shortTag: '5 Product × Comm Strategies',
      summaryAnswer:
        '1. Dual Extension (Same/Same), 2. Product Extension / Comm Adaptation (Same/Different), 3. Product Adaptation / Comm Extension (Different/Same), 4. Dual Adaptation (Different/Different), 5. Product Invention (New/New—hand-cranked radios, Colgate Total). Avoid NIH syndrome; weigh function/need, market conditions, and costs.',
      blocks: [
        {
          type: 'paragraph',
          text: '(Product × Communication Matrix + Strategy 5)',
          italic: true,
        },
        {
          type: 'table',
          id: 'tbl-10-5-strategies',
          caption: '5 Strategic Alternatives in Global Product Planning',
          headers: ['Strategy', 'Product', 'Communication', 'Description'],
          rows: [
            [
              'Strategy 1: Dual Extension',
              'Same',
              'Same',
              'Identical product and message worldwide.',
            ],
            [
              'Strategy 2: Product Extension, Communication Adaptation',
              'Same',
              'Different',
              'Same product, but ad message/positioning changes for local culture/use.',
            ],
            [
              'Strategy 3: Product Adaptation, Communication Extension',
              'Different',
              'Same',
              'Product modified (design/function/packaging), same core ad message.',
            ],
            [
              'Strategy 4: Dual Adaptation',
              'Different',
              'Different',
              'Both product and communication are modified for local markets.',
            ],
            [
              'Strategy 5: Product Invention',
              'New',
              'New / Tailored',
              'Developing an entirely new product for mass markets in less industrialized nations or specific global segments (e.g., hand-cranked radios for areas without electricity; Colgate Total via global benefit segmentation).',
            ],
          ],
        },
        {
          type: 'list',
          items: [
            {
              lead: 'Quick Decision Tip (avoid 2 errors):',
              text: 'Avoid NIH (Not Invented Here) syndrome and assuming one market fits all; evaluate (1) product function/need, (2) market conditions/preferences/ability to buy, and (3) adaptation/manufacturing costs.',
            },
          ],
        },
      ],
    },
    {
      id: '10-6',
      chapterId: 'ch10',
      prompt: 'Explain the new-product continuum and compare types of innovation.',
      shortTag: '3 Types of Innovation',
      summaryAnswer:
        'A "New Product" is new to (1) users/buyers, (2) the organization, or (3) a market. Three types: 1. Continuous (least disrupting—upgraded toothbrush, detergent), 2. Dynamically Continuous (some—electric toothbrush, smartphones, CD/MP3 players), 3. Discontinuous (most—Internet, airplanes, first personal computers).',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'What is a "New Product"?',
              text: 'A product that is new to (1) those who use/buy it, (2) the organization, or (3) a market.',
            },
          ],
        },
        {
          type: 'table',
          id: 'tbl-10-6-innovation',
          caption: 'The 3 Types of Innovation (New-Product Continuum)',
          headers: [
            'Type of Innovation',
            'Disruption to Consumption Patterns',
            'Impact on Behavior',
            'Example',
          ],
          rows: [
            [
              '1. Continuous Innovation',
              'Least disrupting influence.',
              'Minor updates to existing products; no habit change needed.',
              'Upgraded toothbrush, new car model year, improved detergent.',
            ],
            [
              '2. Dynamically Continuous Innovation',
              'Some disrupting influence.',
              'Noticeable shift in how a task is done, but builds on existing needs.',
              'Electric toothbrush, smartphones replacing basic phones, CD/MP3 players.',
            ],
            [
              '3. Discontinuous Innovation',
              'Most disrupting; creates new consumption patterns.',
              'Creation of previously unknown products requiring new user behavior.',
              'Internet, airplanes, first personal computers.',
            ],
          ],
        },
      ],
    },
  ],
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
        text: 'Local = single national market; International = regional adaptation ("Euro-brands"; Honda Fit in Japan / Jazz in Europe); Global = worldwide consistent name & image (Gillette, Coca-Cola, iPod). Crucially, a global brand ≠ a global product (iPod = brand; MP3 player = product). 3 global brand characteristics: quality signal, global myth, and social responsibility.',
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
  tables: [
    {
      id: 'table-10-2-brands',
      chapterId: 'ch10',
      questionId: '10-2',
      title: 'Local vs. International vs. Global Products & Brands',
      subtitle: 'Geographic scope, positioning/naming, and textbook examples',
      headers: ['Type', 'Geographic Scope', 'Positioning / Name', 'Examples'],
      rows: [
        [
          'Local Products / Brands',
          'Single national market.',
          'Tailored strictly to domestic tastes; lifeblood of domestic firms & a major competitive hurdle for multinationals.',
          'Domestic food/beverage brands limited to one country.',
        ],
        [
          'International Products / Brands',
          'Several markets within a particular region.',
          'Often adapted regionally (e.g., "Euro-brands"); may use different names across markets.',
          'Honda 5-door hatchback (Fit in Japan, Jazz in Europe).',
        ],
        [
          'Global Products / Brands',
          'Offered in all world regions.',
          'Same name, similar image, and consistent positioning worldwide.',
          'Gillette, Coca-Cola, iPod.',
        ],
      ],
      footnote: 'Crucial Distinction: A global brand ≠ a global product (e.g., iPod = brand; MP3 player = product).',
    },
    {
      id: 'table-10-3-maslow',
      chapterId: 'ch10',
      questionId: '10-3',
      title: "Maslow's Hierarchy (Western) vs. Asian Hierarchy of Needs",
      subtitle: 'Economic development and cultural shift across Levels 1–5',
      headers: ['Level', "Maslow's Hierarchy (Western)", 'Asian Hierarchy of Needs', 'Category'],
      rows: [
        ['1 (Base)', 'Physiological', 'Physiological', 'Physical'],
        ['2', 'Safety', 'Safety', 'Physical'],
        ['3', 'Social', 'Affiliation', 'Social'],
        ['4', 'External & internal esteem', 'Admiration', 'Social'],
        ['5 (Top)', 'Self-actualization', 'Status', 'Personal / Social'],
      ],
    },
    {
      id: 'table-10-5-strategies',
      chapterId: 'ch10',
      questionId: '10-5',
      title: '5 Strategic Alternatives (Product × Communication Matrix)',
      subtitle: 'Including Strategy 5: Product Invention',
      headers: ['Strategy', 'Product', 'Communication', 'Description'],
      rows: [
        [
          'Strategy 1: Dual Extension',
          'Same',
          'Same',
          'Identical product and message worldwide.',
        ],
        [
          'Strategy 2: Product Extension, Communication Adaptation',
          'Same',
          'Different',
          'Same product, but ad message/positioning changes for local culture/use.',
        ],
        [
          'Strategy 3: Product Adaptation, Communication Extension',
          'Different',
          'Same',
          'Product modified (design/function/packaging), same core ad message.',
        ],
        [
          'Strategy 4: Dual Adaptation',
          'Different',
          'Different',
          'Both product and communication are modified for local markets.',
        ],
        [
          'Strategy 5: Product Invention',
          'New',
          'New / Tailored',
          'Developing an entirely new product for mass markets in less industrialized nations or specific global segments (e.g., hand-cranked radios for areas without electricity; Colgate Total via global benefit segmentation).',
        ],
      ],
      footnote: 'Avoid NIH (Not Invented Here) syndrome and assuming one market fits all.',
    },
    {
      id: 'table-10-6-innovation',
      chapterId: 'ch10',
      questionId: '10-6',
      title: 'The 3 Types of Innovation (New-Product Continuum)',
      subtitle: 'Disruption to consumption patterns, behavioral impact, and examples',
      headers: ['Type of Innovation', 'Disruption to Consumption Patterns', 'Impact on Behavior', 'Example'],
      rows: [
        [
          '1. Continuous Innovation',
          'Least disrupting influence.',
          'Minor updates to existing products; no habit change needed.',
          'Upgraded toothbrush, new car model year, improved detergent.',
        ],
        [
          '2. Dynamically Continuous Innovation',
          'Some disrupting influence.',
          'Noticeable shift in how a task is done, but builds on existing needs.',
          'Electric toothbrush, smartphones replacing basic phones, CD/MP3 players.',
        ],
        [
          '3. Discontinuous Innovation',
          'Most disrupting; creates new consumption patterns.',
          'Creation of previously unknown products requiring new user behavior.',
          'Internet, airplanes, first personal computers.',
        ],
      ],
    },
  ],
  flashcards: [
    {
      id: 'fc-10-1',
      chapterId: 'ch10',
      questionId: '10-1',
      front: 'List the 4 tiers of the Buyer Orientation Framework.',
      back: '1. Convenience (minimal effort, low risk), 2. Preference (habitual brand preference), 3. Shopping (compare quality, features, price), and 4. Specialty (high involvement, strong brand insistence).',
    },
    {
      id: 'fc-10-2',
      chapterId: 'ch10',
      questionId: '10-2',
      front: 'Why is a global brand NOT the same as a global product?',
      back: 'A global brand is the name/image carried worldwide, whereas the global product is the underlying category. Example: iPod = brand; MP3 player = product.',
    },
    {
      id: 'fc-10-3',
      chapterId: 'ch10',
      questionId: '10-2',
      front: 'What are the 3 characteristics of a global brand?',
      back: '(1) Quality signal (supports premium price), (2) Global myth (links brand to global consumer culture), and (3) Social responsibility.',
    },
    {
      id: 'fc-10-4',
      chapterId: 'ch10',
      questionId: '10-3',
      front: "How do Levels 3–5 differ between Western Maslow's Hierarchy and the Asian Hierarchy of Needs?",
      back: 'Level 3: Social vs. Affiliation. Level 4: External & internal esteem vs. Admiration. Level 5 (Top): Self-actualization vs. Status.',
    },
    {
      id: 'fc-10-5',
      chapterId: 'ch10',
      questionId: '10-4',
      front: 'What country-of-origin associations do France, Germany, Japan, and Italy carry?',
      back: 'France: luxury, romance, sophistication (perfume). Germany: engineering precision, reliability, performance. Japan: quality, innovation, electronics/auto. Italy: style, fashion, design, craftsmanship.',
    },
    {
      id: 'fc-10-6',
      chapterId: 'ch10',
      questionId: '10-5',
      front: 'Give two textbook examples of Strategy 5: Product Invention.',
      back: 'Hand-cranked radios for areas without electricity, and Colgate Total developed via global benefit segmentation.',
    },
    {
      id: 'fc-10-7',
      chapterId: 'ch10',
      questionId: '10-5',
      front: 'What two errors should global marketers avoid when choosing a product planning strategy?',
      back: 'Avoid NIH (Not Invented Here) syndrome and assuming one market fits all. Evaluate function/need, market conditions/ability to buy, and adaptation/manufacturing costs.',
    },
    {
      id: 'fc-10-8',
      chapterId: 'ch10',
      questionId: '10-6',
      front: 'Compare Continuous, Dynamically Continuous, and Discontinuous innovation with one example each.',
      back: 'Continuous (least disruption: upgraded toothbrush / detergent), Dynamically Continuous (some disruption: electric toothbrush / smartphones), Discontinuous (most disruption: Internet, airplanes, first PCs).',
    },
  ],
  quiz: [
    {
      id: 'qz-10-1',
      chapterId: 'ch10',
      questionId: '10-2',
      question: 'Which textbook example illustrates an International Product / Brand adapted regionally across markets?',
      options: [
        'Gillette razors',
        'Honda 5-door hatchback (Fit in Japan, Jazz in Europe)',
        'Coca-Cola',
        'Apple iPod',
      ],
      correctIndex: 1,
      explanation: 'The Honda 5-door hatchback sold as Fit in Japan and Jazz in Europe is cited as an International product/brand adapted regionally.',
    },
    {
      id: 'qz-10-2',
      chapterId: 'ch10',
      questionId: '10-3',
      question: 'In the Asian Hierarchy of Needs, what sits at Level 5 (Top) instead of Self-actualization?',
      options: ['Affiliation', 'Admiration', 'Status', 'Safety'],
      correctIndex: 2,
      explanation: 'In the Asian Hierarchy, Level 3 is Affiliation, Level 4 is Admiration, and Level 5 (Top) is Status.',
    },
    {
      id: 'qz-10-3',
      chapterId: 'ch10',
      questionId: '10-5',
      question: 'Modifying the product (design/function/packaging) while keeping the same core ad message is which strategy?',
      options: [
        'Strategy 1: Dual Extension',
        'Strategy 2: Product Extension, Communication Adaptation',
        'Strategy 3: Product Adaptation, Communication Extension',
        'Strategy 4: Dual Adaptation',
      ],
      correctIndex: 2,
      explanation: 'Strategy 3 pairs a different/adapted product with the same core communication message.',
    },
    {
      id: 'qz-10-4',
      chapterId: 'ch10',
      questionId: '10-6',
      question: 'Which innovation type includes electric toothbrushes, smartphones, and CD/MP3 players?',
      options: [
        'Continuous Innovation',
        'Dynamically Continuous Innovation',
        'Discontinuous Innovation',
        'Product Invention',
      ],
      correctIndex: 1,
      explanation: 'Dynamically Continuous Innovation creates some disruption and shifts how a task is done while building on existing needs.',
    },
    {
      id: 'qz-10-5',
      chapterId: 'ch10',
      questionId: '10-5',
      question: 'What does "NIH syndrome" stand for in the Chapter 10 product planning tip?',
      options: [
        'National Import Hurdle',
        'New International Hierarchy',
        'Not Invented Here',
        'Non-Integrated Hub',
      ],
      correctIndex: 2,
      explanation: 'The Quick Decision Tip warns marketers to avoid NIH (Not Invented Here) syndrome and assuming one market fits all.',
    },
  ],
};
