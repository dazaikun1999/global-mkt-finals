import { ChapterData } from '../types/study';

export const chapter8: ChapterData = {
  id: 'ch8',
  number: 8,
  tabLabel: 'Ch 8 · Exporting',
  title: 'Importing, Exporting, and Sourcing',
  shortTitle: 'Exporting & Sourcing',
  subtitle: 'Export selling vs. marketing, 7 export stages, HTS tariffs, intermediaries, trade financing, and global sourcing.',
  pdfPages: 'Pages 1–6',
  questionRange: '8-1 to 8-9',
  expectedQuestionCount: 9,
  iconName: 'ship',
  palette: {
    card: '#F7C6C7',
    soft: '#FDECEC',
    dark: '#3A2327',
    ink: '#4D1F24',
    inkDark: '#FBE3E4',
    border: 'rgba(77, 31, 36, 0.14)',
    accent: '#B94A52',
  },
  keyHighlights: [
    'Table 8-1 Export Problems',
    'Miami FTZ (>$1B/yr) & C-TPAT',
    'HTS 6-Digit & U.S. Table 8-4',
    '5 Trade Financing Methods',
  ],
  questions: [
    {
      id: '8-1',
      chapterId: 'ch8',
      prompt: 'Compare and contrast export selling and export marketing.',
      shortTag: 'Export Selling vs Marketing',
      summaryAnswer:
        'Export selling sells the same domestic product abroad (short-term, minimal adaptation). Export marketing tailors the 4Ps mix to international customers (long-term needs, market research). Both sell across national borders to generate foreign revenue.',
      blocks: [
        {
          type: 'table',
          id: 'tbl-8-1-compare',
          caption: 'Export Selling vs. Export Marketing',
          headers: ['Basis', 'Export Selling', 'Export Marketing'],
          rows: [
            [
              'Core Idea',
              'Selling the same domestic product in a foreign market.',
              'Tailoring the marketing mix to international customers.',
            ],
            [
              '4Ps (Mix)',
              'Same product, same price, same promotion—only a different place.',
              'Adapts product design, pricing, distribution, advertising, and communication.',
            ],
            [
              'Focus',
              'Short-term sales / offloading surplus or filling unsolicited orders.',
              'Long-term customer needs and market potential.',
            ],
            [
              'Requirements',
              'Minimal market research or adaptation.',
              'Understanding the target market environment, market research, and identifying market potential.',
            ],
          ],
        },
        {
          type: 'list',
          items: [
            {
              lead: 'Similarity:',
              text: 'Both involve selling goods/services across national borders to generate revenue from foreign buyers.',
            },
          ],
        },
      ],
    },
    {
      id: '8-2',
      chapterId: 'ch8',
      prompt: 'Stages a company goes through, and problems it is likely to encounter, as an exporter.',
      shortTag: '7 Stages & Table 8-1 Problems',
      summaryAnswer:
        '7 stages progress from Unwilling → Unsolicited Orders Only → Feasibility Exploration → Trial Exporting → Experienced Exporter → Country/Region-Focused → Global Screening. Table 8-1 groups export problems into Logistics, Legal Procedure, Servicing Exports, Sales Promotion, and Foreign Market Intelligence.',
      blocks: [
        {
          type: 'list',
          ordered: true,
          heading: '7 Stages of Organizational Export Activities:',
          items: [
            {
              lead: 'Unwilling:',
              text: 'Will not export or even fill unsolicited orders.',
            },
            {
              lead: 'Unsolicited Orders Only:',
              text: 'Fills unsolicited orders but does not actively seek them (export seller).',
            },
            {
              lead: 'Feasibility Exploration:',
              text: 'Researches whether exporting is viable (may bypass Stage 2).',
            },
            {
              lead: 'Trial Exporting:',
              text: 'Exports to one or more markets on a trial basis.',
            },
            {
              lead: 'Experienced Exporter:',
              text: 'Regularly exports to one or more markets.',
            },
            {
              lead: 'Country/Region-Focused:',
              text: 'Pursues targeted country- or region-focused marketing based on specific criteria.',
            },
            {
              lead: 'Global Screening:',
              text: 'Evaluates global market potential to select the "best" target markets for its global strategy.',
            },
          ],
        },
        {
          type: 'list',
          ordered: false,
          heading: '5 Categories of Potential Export Problems (Table 8-1):',
          items: [
            {
              lead: 'Logistics:',
              text: 'Arranging transport, rate determination, documentation, financial info, distribution coordination, packaging, and insurance.',
            },
            {
              lead: 'Legal Procedure:',
              text: 'Government red tape, product liability, licensing, customs/duties, contracts, and agent/distributor agreements.',
            },
            {
              lead: 'Servicing Exports:',
              text: 'Parts availability, repair service, technical advice, and warehousing.',
            },
            {
              lead: 'Sales Promotion:',
              text: 'Advertising, sales effort, and marketing information.',
            },
            {
              lead: 'Foreign Market Intelligence:',
              text: 'Locating markets, trade restrictions, and overseas competition.',
            },
          ],
        },
      ],
    },
    {
      id: '8-3',
      chapterId: 'ch8',
      prompt: 'National policies pertaining to exports and imports.',
      shortTag: 'Export Support & Import Barriers',
      summaryAnswer:
        'Most nations "promote exports, restrict imports." Support tools include tax incentives/subsidies, government assistance, FTZs (Miami FTZ >$1B/year), duty drawback, and C-TPAT. Import restrictions include tariffs, NTBs, and quotas (EU 16.5% Chinese shoes / 10% Vietnam; China up to 28% auto parts).',
      blocks: [
        {
          type: 'paragraph',
          text: 'Most nations follow a "promote exports, restrict imports" approach.',
        },
        {
          type: 'list',
          heading: 'A. Policies to Support Exports:',
          items: [
            {
              lead: 'Tax incentives and subsidies',
              text: 'to make domestic exporters price-competitive.',
            },
            {
              lead: 'Governmental assistance',
              text: '(trade missions, market information, export financing).',
            },
            {
              lead: 'Free Trade Zones (FTZs):',
              text: 'Designated areas where goods are processed/stored without immediate duties (e.g., Miami Free Trade Zone, handling >$1B/year).',
            },
            {
              lead: 'Duty Drawback:',
              text: 'Refund of import duties paid on inputs that are processed and re-exported (reduced by the U.S. post-NAFTA for Canada/Mexico, and by China to join the WTO).',
            },
            {
              lead: 'C-TPAT (U.S.):',
              text: 'Customs Trade Partnership Against Terrorism—gives inspection priority to firms that certify their supply chain security.',
            },
          ],
        },
        {
          type: 'list',
          heading: 'B. Policies to Restrict Imports / Block Market Access:',
          items: [
            {
              lead: 'Tariffs:',
              text: 'Taxes on imported goods.',
            },
            {
              lead: 'Import Controls & Nontariff Barriers (NTBs):',
              text: 'Quotas, discriminatory procurement policies, restrictive customs procedures, arbitrary monetary policies, and restrictive regulations.',
            },
            {
              lead: 'Examples (Table 8-3):',
              text: 'Real-world tariff and nontariff actions documented in the textbook:',
              subItems: [
                {
                  lead: 'EU:',
                  text: '16.5% antidumping tariff on Chinese shoes (10% on Vietnam); quotas on Chinese textiles.',
                },
                {
                  lead: 'China:',
                  text: 'Up to 28% tariffs on foreign auto parts; expensive, slow procedures for pharmaceutical import licenses.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: '8-4',
      chapterId: 'ch8',
      prompt: 'Explain the structure of the Harmonized Tariff System (HTS).',
      shortTag: 'HTS Codes, Columns & Duties',
      summaryAnswer:
        'Developed by the WCO, HTS uses standardized 6-digit international codes plus extra domestic digits (8–10 digits in the U.S. HTS). Structures include Single-Column, Two-Column (U.S. Table 8-4: Col 1 General 1.5%, Special Free/0.4% CA; Col 2 Non-NTR 30%), and Preferential Tariffs. Duties: Ad Valorem, Specific, Compound/Mixed, and Special Charges.',
      blocks: [
        {
          type: 'paragraph',
          text: 'The Harmonized Tariff System (HTS) is a globally standardized numerical coding system (developed by the World Customs Organization) used to classify traded goods and determine applicable customs duties.',
        },
        {
          type: 'list',
          heading: 'Code Structure:',
          items: [
            {
              text: 'Uses standardized 6-digit codes internationally to identify products consistently across countries (Countries add extra digits—commonly 8 to 10 digits—for domestic tariff and statistical breakdown, e.g., U.S. HTS).',
            },
          ],
        },
        {
          type: 'list',
          heading: 'Tariff Column Structures (from slides):',
          items: [
            {
              lead: 'Single-Column Tariff:',
              text: 'Simplest; the same duty rate applies to imports from all countries.',
            },
            {
              lead: 'Two-Column Tariff:',
              text: 'Distinguishes between General and Special rates (e.g., U.S. Table 8-4: Column 1 has General [1.5%] and Special [Free for FTA/preference partners; 0.4% CA]; Column 2 is Non-NTR [30%]).',
            },
            {
              lead: 'Preferential Tariff:',
              text: 'Reduced rates for specific countries. GATT prohibits them except for: (1) historical arrangements, (2) formal economic integration treaties, and (3) industrial nations granting access to LDCs.',
            },
          ],
        },
        {
          type: 'list',
          heading: 'Types of Duties Applied:',
          items: [
            {
              lead: 'Ad Valorem Duty:',
              text: "Percentage of the good's value.",
            },
            {
              lead: 'Specific Duty:',
              text: 'Fixed currency amount per unit (weight, volume, length).',
            },
            {
              lead: 'Compound / Mixed Duty:',
              text: 'Combination of ad valorem and specific duties.',
            },
            {
              lead: 'Special Charges:',
              text: 'Anti-dumping duties (offset unfair low pricing), countervailing duties (offset foreign subsidies), variable import levies, and temporary surcharges.',
            },
          ],
        },
      ],
    },
    {
      id: '8-5',
      chapterId: 'ch8',
      prompt: 'Organizations that participate in the export process.',
      shortTag: '9 Export Intermediaries',
      summaryAnswer:
        'Nine key participants: Foreign Purchasing Agents, Export Brokers, Export Merchants, EMCs, Export Distributor, Export Commission Representative, Cooperative Exporter ("piggyback"), Freight Forwarders, and Manufacturer’s Export Representatives.',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'Foreign Purchasing Agents:',
              text: 'Buy goods on behalf of overseas buyers/governments.',
            },
            {
              lead: 'Export Brokers:',
              text: 'Bring buyers and sellers together for a commission without taking title to goods.',
            },
            {
              lead: 'Export Merchants:',
              text: 'Buy goods directly from producers, take title, and resell them abroad for profit.',
            },
            {
              lead: 'Export Management Companies (EMCs):',
              text: 'Act as an outsourced export department for one or more manufacturers.',
            },
            {
              lead: 'Export Distributor:',
              text: 'Takes title to goods, stocks inventory, and sells to foreign customers (often handles after-sales service).',
            },
            {
              lead: 'Export Commission Representative:',
              text: 'Represents the exporter abroad on a commission basis without taking title.',
            },
            {
              lead: 'Cooperative Exporter:',
              text: 'An established manufacturer that also exports complementary products for other smaller firms ("piggyback" exporting).',
            },
            {
              lead: 'Freight Forwarders:',
              text: 'Logistics specialists who arrange shipping, documentation, customs clearance, and insurance.',
            },
            {
              lead: "Manufacturer's Export Representatives:",
              text: "Independent sales agents selling a producer's goods internationally on commission.",
            },
          ],
        },
      ],
    },
    {
      id: '8-6',
      chapterId: 'ch8',
      prompt: "Home-country (manufacturer's country) export organization considerations.",
      shortTag: '5 Home-Country Options',
      summaryAnswer:
        'Five progressive setups based on volume, resources, and control: (1) Part-time activity, (2) External export partner (EMC/agent), (3) Dedicated export department, (4) Export department inside an international division, (5) Multi-divisional hybrid choices.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Companies can organize exporting in the home country in 5 progressive ways based on export volume, resources, and desired control:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: 'Part-time activity',
              text: 'performed by existing domestic employees (lowest cost/commitment).',
            },
            {
              text: 'Through an external export partner (e.g., EMC or export agent).',
            },
            {
              text: 'Through a dedicated export department.',
            },
            {
              text: 'Through an export department within an international division.',
            },
            {
              lead: 'For multi-divisional companies:',
              text: 'Any of the above options may be used separately for each product division.',
            },
          ],
        },
      ],
    },
    {
      id: '8-7',
      chapterId: 'ch8',
      prompt: 'Market-country export organization considerations.',
      shortTag: 'Direct vs Intermediaries',
      summaryAnswer:
        'Direct Market Representation suits high sales volume and long-term commitment (strong control, higher cost/risk). Independent Intermediaries suit small volume or early entry (lower cost, quick entry, less control/feedback).',
      blocks: [
        {
          type: 'paragraph',
          text: 'When organizing inside the foreign target market, firms choose between two main options:',
        },
        {
          type: 'table',
          id: 'tbl-8-7-market-org',
          caption: 'Market-Country Export Organization Options',
          headers: ['Approach', 'Best When...', 'Main Advantages', 'Main Limitations'],
          rows: [
            [
              'Direct Market Representation (company-owned office/sales force)',
              'High sales volume & long-term market commitment.',
              'Strong control and direct communication with customers.',
              'Higher fixed cost and operational risk.',
            ],
            [
              'Independent Intermediaries (local agents/distributors)',
              'Small sales volume or early market entry.',
              'Lower cost, quick entry, existing local contacts.',
              'Less control and weaker direct market feedback.',
            ],
          ],
        },
      ],
    },
    {
      id: '8-8',
      chapterId: 'ch8',
      prompt: 'Payment methods used in trade financing.',
      shortTag: '5 Payment Methods & L/C Flow',
      summaryAnswer:
        'Safest to riskiest for exporter: (1) Cash in Advance, (2) Documentary Credit / Letter of Credit (bank-guaranteed 4-step flow), (3) Documentary Collections (Bill of Exchange / Draft, no bank guarantee), (4) Open Account (30–90 days), (5) Consignment.',
      blocks: [
        {
          type: 'paragraph',
          text: '(Listed roughly from safest to riskiest for the exporter)',
          italic: true,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: 'Cash in Advance:',
              text: 'Importer pays before shipment. (Lowest risk for exporter; highest risk for importer.)',
            },
            {
              lead: 'Documentary Credit (Letter of Credit / L/C):',
              text: 'Bank-guaranteed payment upon presentation of compliant shipping documents.',
              subItems: [
                {
                  lead: 'How it works (key flow):',
                  text: "Sales contract agreed → Buyer's issuing bank sends credit to seller's advising/confirming bank → Seller ships goods & submits documents → Bank verifies documents and pays/reimburses.",
                },
              ],
            },
            {
              lead: 'Documentary Collections (Bill of Exchange / Draft):',
              text: "Exporter's bank forwards shipping documents to importer's bank; documents are released only upon payment or acceptance to pay. (No bank guarantee of payment.)",
            },
            {
              lead: 'Sales on Open Account:',
              text: 'Goods shipped first; importer pays later (e.g., 30–90 days). (High risk for exporter; favored by trusted buyers.)',
            },
            {
              lead: 'Sales on Consignment Basis:',
              text: 'Exporter retains ownership; importer pays only after the goods are sold. (Highest risk for exporter.)',
            },
          ],
        },
      ],
    },
    {
      id: '8-9',
      chapterId: 'ch8',
      prompt: 'Factors global marketers consider when making sourcing decisions.',
      shortTag: '7 Sourcing Decision Factors',
      summaryAnswer:
        'Seven factors: (1) Management Vision, (2) Factor Costs and Conditions, (3) Customer Needs, (4) Logistics, (5) Country Infrastructure, (6) Political Risk, and (7) Exchange Rate & Currency. Concentrating marketing/R&D in one hub also creates advantage.',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: 'Management Vision:',
              text: 'Strategic goals and values of company leadership.',
            },
            {
              lead: 'Factor Costs and Conditions:',
              text: 'Cost and availability of labor, raw materials, and capital.',
            },
            {
              lead: 'Customer Needs:',
              text: 'Quality, speed, and customization expectations.',
            },
            {
              lead: 'Logistics:',
              text: 'Transportation costs, lead times, and supply chain reliability.',
            },
            {
              lead: 'Country Infrastructure:',
              text: 'Roads, ports, power, telecom, and manufacturing base.',
            },
            {
              lead: 'Political Risk:',
              text: 'Stability of government, regulations, and trade policy.',
            },
            {
              lead: 'Exchange Rate & Currency:',
              text: 'Fluctuations, availability, and convertibility of local money.',
            },
          ],
        },
        {
          type: 'note',
          text: '(Note: Firms also gain advantage by concentrating certain marketing/R&D activities in one location and leveraging company know-how.)',
        },
      ],
    },
  ],
  summarySection: {
    title: 'Summary & Key Takeaways (Questions Covered)',
    questionsCovered: [
      { id: '8-1', label: 'Export selling vs. export marketing' },
      { id: '8-2', label: '7 export stages & Table 8-1 problem categories' },
      { id: '8-3', label: 'National policies: support exports, restrict imports' },
      { id: '8-4', label: 'Harmonized Tariff System (HTS), columns & duties' },
      { id: '8-5', label: '9 organizations in the export process' },
      { id: '8-6', label: '5 home-country export organization options' },
      { id: '8-7', label: 'Market-country export org: direct vs. intermediaries' },
      { id: '8-8', label: '5 trade financing payment methods & L/C flow' },
      { id: '8-9', label: '7 factors in global sourcing decisions' },
    ],
    takeaways: [
      {
        lead: 'Export Selling vs. Export Marketing (8-1):',
        text: 'Export selling pushes the same domestic product abroad (short-term, minimal research); export marketing adapts the 4Ps mix for international customers (long-term needs). Both generate revenue across national borders.',
      },
      {
        lead: '7 Export Stages & 5 Problem Areas (8-2):',
        text: 'Progression runs from Unwilling → Unsolicited Orders Only → Feasibility Exploration → Trial Exporting → Experienced Exporter → Country/Region-Focused → Global Screening. Table 8-1 groups obstacles into Logistics, Legal Procedure, Servicing Exports, Sales Promotion, and Foreign Market Intelligence.',
      },
      {
        lead: 'Promote Exports, Restrict Imports (8-3):',
        text: 'Export support includes tax incentives/subsidies, government assistance, Free Trade Zones (Miami FTZ >$1B/yr), Duty Drawback (reduced post-NAFTA / China WTO), and C-TPAT (U.S.). Import barriers include tariffs & NTBs (Table 8-3: EU 16.5% antidumping Chinese shoes / 10% Vietnam, Chinese textile quotas; China up to 28% auto parts & slow pharma licenses).',
      },
      {
        lead: 'Harmonized Tariff System (8-4):',
        text: 'WCO 6-digit international code expanded to 8–10 digits domestically (U.S. HTS). Structures: Single-Column, Two-Column (U.S. Table 8-4: Col 1 General 1.5% / Special Free, 0.4% CA; Col 2 Non-NTR 30%), and Preferential (3 GATT exceptions). Duties: Ad Valorem, Specific, Compound/Mixed, and Special Charges (anti-dumping, countervailing, variable levies, temporary surcharges).',
      },
      {
        lead: 'Intermediaries & Organization (8-5, 8-6, 8-7):',
        text: '9 export participants span brokers, merchants (take title), EMCs, distributors (take title), cooperative ("piggyback") exporters, and freight forwarders. Home-country setups progress across 5 levels (part-time → external partner → dedicated dept → international division → multi-divisional). Inside foreign markets: Direct Market Representation (high volume/control) vs. Independent Intermediaries (low volume/fast entry).',
      },
      {
        lead: 'Trade Financing Risk Ladder (8-8):',
        text: 'Ranked safest to riskiest for the exporter: 1. Cash in Advance → 2. Documentary Credit / Letter of Credit (L/C, bank-guaranteed 4-step flow) → 3. Documentary Collections / Draft (no bank guarantee) → 4. Open Account (30–90 days) → 5. Consignment Basis.',
      },
      {
        lead: '7 Sourcing Factors (8-9):',
        text: 'Management Vision, Factor Costs & Conditions, Customer Needs, Logistics, Country Infrastructure, Political Risk, and Exchange Rate & Currency—plus advantage from concentrating marketing/R&D in one hub.',
      },
    ],
  },
  tables: [
    {
      id: 'table-8-1-compare',
      chapterId: 'ch8',
      questionId: '8-1',
      title: 'Export Selling vs. Export Marketing',
      subtitle: 'Comparison across core idea, 4Ps mix, focus, and requirements',
      headers: ['Basis', 'Export Selling', 'Export Marketing'],
      rows: [
        [
          'Core Idea',
          'Selling the same domestic product in a foreign market.',
          'Tailoring the marketing mix to international customers.',
        ],
        [
          '4Ps (Mix)',
          'Same product, same price, same promotion—only a different place.',
          'Adapts product design, pricing, distribution, advertising, and communication.',
        ],
        [
          'Focus',
          'Short-term sales / offloading surplus or filling unsolicited orders.',
          'Long-term customer needs and market potential.',
        ],
        [
          'Requirements',
          'Minimal market research or adaptation.',
          'Understanding the target market environment, market research, and identifying market potential.',
        ],
      ],
      footnote: 'Similarity: Both involve selling goods/services across national borders to generate revenue from foreign buyers.',
    },
    {
      id: 'table-8-1-problems',
      chapterId: 'ch8',
      questionId: '8-2',
      title: 'Table 8-1: Potential Export Problems',
      subtitle: 'Five core operational and strategic problem categories',
      headers: ['Category', 'Key Challenges'],
      rows: [
        [
          'Logistics',
          'Arranging transport, rate determination, documentation, financial info, distribution coordination, packaging, and insurance.',
        ],
        [
          'Legal Procedure',
          'Government red tape, product liability, licensing, customs/duties, contracts, and agent/distributor agreements.',
        ],
        [
          'Servicing Exports',
          'Parts availability, repair service, technical advice, and warehousing.',
        ],
        [
          'Sales Promotion',
          'Advertising, sales effort, and marketing information.',
        ],
        [
          'Foreign Market Intelligence',
          'Locating markets, trade restrictions, and overseas competition.',
        ],
      ],
    },
    {
      id: 'table-8-3-8-4',
      chapterId: 'ch8',
      questionId: '8-3 / 8-4',
      title: 'Tables 8-3 & 8-4: Trade Barriers & U.S. HTS Columns',
      subtitle: 'Reference rates and real-world import restrictions',
      headers: ['Reference', 'Region / Column', 'Key Rate or Rule'],
      rows: [
        [
          'Table 8-3',
          'EU',
          '16.5% antidumping tariff on Chinese shoes (10% on Vietnam); quotas on Chinese textiles.',
        ],
        [
          'Table 8-3',
          'China',
          'Up to 28% tariffs on foreign auto parts; expensive, slow procedures for pharmaceutical import licenses.',
        ],
        [
          'Table 8-4',
          'U.S. Column 1 (General)',
          '1.5% duty rate.',
        ],
        [
          'Table 8-4',
          'U.S. Column 1 (Special)',
          'Free for FTA/preference partners; 0.4% CA.',
        ],
        [
          'Table 8-4',
          'U.S. Column 2 (Non-NTR)',
          '30% duty rate.',
        ],
      ],
    },
    {
      id: 'table-8-7-org',
      chapterId: 'ch8',
      questionId: '8-7',
      title: 'Market-Country Export Organization',
      subtitle: 'Direct Market Representation vs. Independent Intermediaries',
      headers: ['Approach', 'Best When...', 'Main Advantages', 'Main Limitations'],
      rows: [
        [
          'Direct Market Representation (company-owned office/sales force)',
          'High sales volume & long-term market commitment.',
          'Strong control and direct communication with customers.',
          'Higher fixed cost and operational risk.',
        ],
        [
          'Independent Intermediaries (local agents/distributors)',
          'Small sales volume or early market entry.',
          'Lower cost, quick entry, existing local contacts.',
          'Less control and weaker direct market feedback.',
        ],
      ],
    },
  ],
  flashcards: [
    {
      id: 'fc-8-1',
      chapterId: 'ch8',
      questionId: '8-1',
      front: 'What is the core difference between Export Selling and Export Marketing?',
      back: 'Export selling sells the same domestic product abroad with minimal adaptation (short-term sales). Export marketing tailors the 4Ps mix to international customers based on market research (long-term needs).',
      hint: 'Think "same 4Ps" vs. "adapted 4Ps".',
    },
    {
      id: 'fc-8-2',
      chapterId: 'ch8',
      questionId: '8-2',
      front: 'Name all 7 Stages of Organizational Export Activities in order.',
      back: '1. Unwilling → 2. Unsolicited Orders Only → 3. Feasibility Exploration → 4. Trial Exporting → 5. Experienced Exporter → 6. Country/Region-Focused → 7. Global Screening.',
    },
    {
      id: 'fc-8-3',
      chapterId: 'ch8',
      questionId: '8-3',
      front: 'What are Duty Drawback and C-TPAT?',
      back: 'Duty Drawback refunds import duties paid on inputs that are processed and re-exported (reduced post-NAFTA for Canada/Mexico and by China to join WTO). C-TPAT (U.S.) grants inspection priority to firms certifying supply chain security.',
    },
    {
      id: 'fc-8-4',
      chapterId: 'ch8',
      questionId: '8-4',
      front: 'How many digits are standardized internationally in the Harmonized Tariff System (HTS)?',
      back: '6 digits internationally (developed by the WCO). Countries add extra digits—commonly 8 to 10 digits—for domestic tariff and statistical breakdown (e.g., U.S. HTS).',
    },
    {
      id: 'fc-8-5',
      chapterId: 'ch8',
      questionId: '8-4',
      front: 'What are the 3 GATT exceptions allowing Preferential Tariffs?',
      back: '(1) Historical arrangements, (2) Formal economic integration treaties, and (3) Industrial nations granting access to LDCs (less-developed countries).',
    },
    {
      id: 'fc-8-6',
      chapterId: 'ch8',
      questionId: '8-5',
      front: 'What is a Cooperative Exporter ("piggyback" exporting)?',
      back: 'An established manufacturer that also exports complementary products for other smaller firms using its existing export network.',
    },
    {
      id: 'fc-8-7',
      chapterId: 'ch8',
      questionId: '8-8',
      front: 'Rank the 5 trade financing payment methods from safest to riskiest for the exporter.',
      back: '1. Cash in Advance (safest) → 2. Documentary Credit (Letter of Credit / L/C) → 3. Documentary Collections (Draft) → 4. Open Account (30–90 days) → 5. Consignment Basis (riskiest).',
    },
    {
      id: 'fc-8-8',
      chapterId: 'ch8',
      questionId: '8-9',
      front: 'What are the 7 factors global marketers consider in sourcing decisions?',
      back: '1. Management Vision, 2. Factor Costs & Conditions, 3. Customer Needs, 4. Logistics, 5. Country Infrastructure, 6. Political Risk, and 7. Exchange Rate & Currency.',
    },
  ],
  quiz: [
    {
      id: 'qz-8-1',
      chapterId: 'ch8',
      questionId: '8-3',
      question: 'According to Table 8-3, what antidumping tariff did the EU impose on Chinese shoes (and on Vietnamese shoes)?',
      options: [
        '10% on Chinese shoes; 16.5% on Vietnamese shoes',
        '16.5% on Chinese shoes; 10% on Vietnamese shoes',
        '28% on Chinese shoes; 1.5% on Vietnamese shoes',
        '30% on Chinese shoes; 0.4% on Vietnamese shoes',
      ],
      correctIndex: 1,
      explanation: 'Table 8-3 cites EU antidumping tariffs of 16.5% on Chinese shoes and 10% on Vietnam, plus quotas on Chinese textiles.',
    },
    {
      id: 'qz-8-2',
      chapterId: 'ch8',
      questionId: '8-4',
      question: 'In the U.S. Two-Column Tariff (Table 8-4), what is the Column 2 (Non-NTR) duty rate?',
      options: ['0.4%', '1.5%', '16.5%', '30%'],
      correctIndex: 3,
      explanation: 'Column 1 has General (1.5%) and Special (Free for FTA/preference partners; 0.4% CA), while Column 2 Non-NTR is 30%.',
    },
    {
      id: 'qz-8-3',
      chapterId: 'ch8',
      questionId: '8-5',
      question: 'Which export organization acts as an outsourced export department for one or more manufacturers?',
      options: [
        'Export Broker',
        'Export Management Company (EMC)',
        'Freight Forwarder',
        'Foreign Purchasing Agent',
      ],
      correctIndex: 1,
      explanation: 'EMCs act as an outsourced export department for one or more manufacturers, handling foreign sales operations.',
    },
    {
      id: 'qz-8-4',
      chapterId: 'ch8',
      questionId: '8-8',
      question: 'Which payment method provides a bank-guaranteed payment upon presentation of compliant shipping documents?',
      options: [
        'Sales on Consignment Basis',
        'Documentary Collections (Draft)',
        'Documentary Credit (Letter of Credit / L/C)',
        'Sales on Open Account',
      ],
      correctIndex: 2,
      explanation: 'A Letter of Credit guarantees payment from the issuing/confirming bank once compliant shipping documents are verified. Documentary Collections carry NO bank guarantee.',
    },
    {
      id: 'qz-8-5',
      chapterId: 'ch8',
      questionId: '8-3',
      question: 'How much annual volume does the Miami Free Trade Zone handle according to the study guide?',
      options: ['>$100M/year', '>$500M/year', '>$1B/year', '>$10B/year'],
      correctIndex: 2,
      explanation: 'The Miami Free Trade Zone is cited as handling >$1B/year in goods processed or stored without immediate duties.',
    },
  ],
};
