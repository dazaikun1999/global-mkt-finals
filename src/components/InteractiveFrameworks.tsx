import { useEffect, useState } from 'react';
import { ArrowRight, Play, RotateCcw } from 'lucide-react';

type LabId = 'lab1' | 'lab2' | 'lab3' | 'lab4';

const PAYMENT_METHODS = [
  {
    step: 1,
    name: 'Cash in Advance',
    exporterRisk: 10,
    importerRisk: 95,
    guarantee: 'Pre-paid before shipment',
    note: 'Lowest risk for exporter; highest risk for importer. Funds are collected before goods leave.',
    hasLCFlow: false,
  },
  {
    step: 2,
    name: 'Documentary Credit (L/C)',
    exporterRisk: 30,
    importerRisk: 40,
    guarantee: 'Bank-guaranteed payment',
    note: 'Bank-guaranteed payment upon presentation of compliant shipping documents.',
    hasLCFlow: true,
  },
  {
    step: 3,
    name: 'Documentary Collections (Draft)',
    exporterRisk: 58,
    importerRisk: 35,
    guarantee: 'No bank guarantee',
    note: 'Exporter’s bank forwards shipping documents to importer’s bank; documents released only upon payment or acceptance to pay.',
    hasLCFlow: false,
  },
  {
    step: 4,
    name: 'Sales on Open Account',
    exporterRisk: 82,
    importerRisk: 18,
    guarantee: 'Pay in 30–90 days',
    note: 'Goods shipped first; importer pays later (e.g., 30–90 days). High risk for exporter; favored by trusted buyers.',
    hasLCFlow: false,
  },
  {
    step: 5,
    name: 'Sales on Consignment Basis',
    exporterRisk: 96,
    importerRisk: 8,
    guarantee: 'Paid after sale',
    note: 'Exporter retains ownership; importer pays only after the goods are sold. Highest risk for exporter.',
    hasLCFlow: false,
  },
];

const LC_STEPS = [
  {
    title: '1. Sales Contract',
    detail: 'Exporter and importer agree on terms specifying a Letter of Credit.',
  },
  {
    title: '2. Credit Issued',
    detail: 'Buyer’s issuing bank sends credit to seller’s advising/confirming bank.',
  },
  {
    title: '3. Ship & Submit Docs',
    detail: 'Seller ships goods and submits compliant shipping documents.',
  },
  {
    title: '4. Verify & Pay',
    detail: 'Bank verifies documents and pays/reimburses the seller.',
  },
];

const EXPORT_STAGES = [
  { num: 1, name: 'Unwilling', desc: 'Will not export or even fill unsolicited orders.' },
  { num: 2, name: 'Unsolicited Orders Only', desc: 'Fills unsolicited orders but does not actively seek them (export seller).' },
  { num: 3, name: 'Feasibility Exploration', desc: 'Researches whether exporting is viable (may bypass Stage 2).' },
  { num: 4, name: 'Trial Exporting', desc: 'Exports to one or more markets on a trial basis.' },
  { num: 5, name: 'Experienced Exporter', desc: 'Regularly exports to one or more markets.' },
  { num: 6, name: 'Country/Region-Focused', desc: 'Pursues targeted country- or region-focused marketing based on specific criteria.' },
  { num: 7, name: 'Global Screening', desc: 'Evaluates global market potential to select the "best" target markets for its global strategy.' },
];

const INTERMEDIARIES = [
  { name: 'Foreign Purchasing Agents', takesTitle: false, desc: 'Buy goods on behalf of overseas buyers/governments.' },
  { name: 'Export Brokers', takesTitle: false, desc: 'Bring buyers and sellers together for a commission without taking title to goods.' },
  { name: 'Export Merchants', takesTitle: true, desc: 'Buy goods directly from producers, take title, and resell them abroad for profit.' },
  { name: 'Export Management Companies (EMCs)', takesTitle: false, desc: 'Act as an outsourced export department for one or more manufacturers.' },
  { name: 'Export Distributor', takesTitle: true, desc: 'Takes title to goods, stocks inventory, and sells to foreign customers (often handles after-sales service).' },
  { name: 'Export Commission Representative', takesTitle: false, desc: 'Represents the exporter abroad on a commission basis without taking title.' },
  { name: 'Cooperative Exporter', takesTitle: false, desc: 'An established manufacturer exporting complementary products for smaller firms ("piggyback" exporting).' },
  { name: 'Freight Forwarders', takesTitle: false, desc: 'Logistics specialists arranging shipping, documentation, customs clearance, and insurance.' },
  { name: "Manufacturer's Export Representatives", takesTitle: false, desc: "Independent sales agents selling a producer's goods internationally on commission." },
];

const FDI_MODES = [
  {
    id: 'jv',
    name: 'Joint Venture (JV)',
    ownership: 'Shared ownership of a newly created entity in a single country.',
    pros: 'Risk sharing (financial/political), synergy, local learning, overcomes entry barriers.',
    cons: 'Share rewards, requires strong coordination, conflict risk, partner may become competitor.',
    examples: 'GM–Toyota (NUMMI), Ford–Mazda, GM–SAIC, Ford–Mahindra.',
    metrics: { control: 55, speed: 60, cost: 50, risk: 45 },
  },
  {
    id: 'equity',
    name: 'Equity Stake',
    ownership: 'Partial (minority or majority) ownership bought in an existing firm.',
    pros: 'Faster entry, leverage existing brand/distribution, shared capital risk.',
    cons: 'Less than full control (if minority); potential governance clashes.',
    examples: 'Fiat–Chrysler (30%), VW–Skoda, Renault–Nissan (35%).',
    metrics: { control: 45, speed: 80, cost: 60, risk: 55 },
  },
  {
    id: 'greenfield',
    name: 'Greenfield / New Operations',
    ownership: 'Full ownership built from scratch (new plant/subsidiary).',
    pros: 'Maximum control, custom-built facilities, no legacy issues.',
    cons: 'Highest cost, slowest entry, highest financial/political risk.',
    examples: 'Honda (Indiana), Hyundai (Georgia), BMW (SC), Toyota (KY).',
    metrics: { control: 100, speed: 25, cost: 95, risk: 90 },
  },
  {
    id: 'acquisition',
    name: 'Acquisition',
    ownership: 'Outright purchase of an existing foreign enterprise.',
    pros: 'Immediate market share, brand, facilities, and customer base.',
    cons: 'High purchase cost, integration/cultural clash challenges.',
    examples: 'Tata Motors–Jaguar/Land Rover, Geely–Volvo, VW–SEAT.',
    metrics: { control: 92, speed: 95, cost: 88, risk: 75 },
  },
];

const MATRIX_96_CELLS = [
  {
    id: 'q1',
    row: 'Country Concentration',
    col: 'Market Concentration',
    title: '1. Narrow Focus',
    body: 'Small/specialized domestic or regional niche firms targeting a tight segment in few countries.',
    examples: 'Domestic & regional niche specialists',
  },
  {
    id: 'q2',
    row: 'Country Concentration',
    col: 'Market Diversification',
    title: '2. Country Focus',
    body: 'Firms serving many product/customer segments within only a few countries.',
    examples: 'Early-stage regional conglomerates or domestic retail leaders',
  },
  {
    id: 'q3',
    row: 'Country Diversification',
    col: 'Market Concentration',
    title: '3. Country Diversification',
    body: 'Firms selling a focused product line/segment globally.',
    examples: 'Starbucks (cafes), Nike (athletic gear), Intel (chips)',
  },
  {
    id: 'q4',
    row: 'Country Diversification',
    col: 'Market Diversification',
    title: '4. Global Diversification',
    body: 'Firms selling many product lines/segments across many countries.',
    examples: 'Nestlé, Procter & Gamble, Unilever, General Electric',
  },
];

const PRODUCT_STRATEGIES = [
  {
    num: 1,
    name: 'Dual Extension',
    product: 'Same',
    comm: 'Same',
    desc: 'Identical product and message worldwide.',
  },
  {
    num: 2,
    name: 'Product Extension, Communication Adaptation',
    product: 'Same',
    comm: 'Different',
    desc: 'Same product, but ad message/positioning changes for local culture/use.',
  },
  {
    num: 3,
    name: 'Product Adaptation, Communication Extension',
    product: 'Different',
    comm: 'Same',
    desc: 'Product modified (design/function/packaging), same core ad message.',
  },
  {
    num: 4,
    name: 'Dual Adaptation',
    product: 'Different',
    comm: 'Different',
    desc: 'Both product and communication are modified for local markets.',
  },
  {
    num: 5,
    name: 'Product Invention',
    product: 'New',
    comm: 'New / Tailored',
    desc: 'Developing an entirely new product for mass markets in less industrialized nations or specific global segments (e.g., hand-cranked radios for areas without electricity; Colgate Total via global benefit segmentation).',
  },
];

const MASLOW_LEVELS = [
  { level: 5, western: 'Self-actualization', asian: 'Status', category: 'Personal / Social', width: 'w-[46%]' },
  { level: 4, western: 'External & internal esteem', asian: 'Admiration', category: 'Social', width: 'w-[60%]' },
  { level: 3, western: 'Social', asian: 'Affiliation', category: 'Social', width: 'w-[74%]' },
  { level: 2, western: 'Safety', asian: 'Safety', category: 'Physical', width: 'w-[87%]' },
  { level: 1, western: 'Physiological', asian: 'Physiological', category: 'Physical', width: 'w-full' },
];

const COO_COUNTRIES = [
  { country: 'France', cue: 'Luxury, romance, sophistication (e.g., French perfume).' },
  { country: 'Germany', cue: 'Engineering precision, reliability, performance.' },
  { country: 'Japan', cue: 'Quality, innovation, electronics/automotive excellence.' },
  { country: 'Italy', cue: 'Style, fashion, design, craftsmanship.' },
];

const INNOVATION_TYPES = [
  {
    name: '1. Continuous Innovation',
    disruption: 'Least disrupting influence.',
    impact: 'Minor updates to existing products; no habit change needed.',
    example: 'Upgraded toothbrush, new car model year, improved detergent.',
  },
  {
    name: '2. Dynamically Continuous Innovation',
    disruption: 'Some disrupting influence.',
    impact: 'Noticeable shift in how a task is done, but builds on existing needs.',
    example: 'Electric toothbrush, smartphones replacing basic phones, CD/MP3 players.',
  },
  {
    name: '3. Discontinuous Innovation',
    disruption: 'Most disrupting; creates new consumption patterns.',
    impact: 'Creation of previously unknown products requiring new user behavior.',
    example: 'Internet, airplanes, first personal computers.',
  },
];

const TOP_10_AD_SPENDERS = [
  { rank: 1, company: 'Procter & Gamble (U.S.)', spend: 8678 },
  { rank: 2, company: 'Unilever (UK / Netherlands)', spend: 6033 },
  { rank: 3, company: "L'Oréal (France)", spend: 4559 },
  { rank: 4, company: 'General Motors Corp. (U.S.)', spend: 3268 },
  { rank: 5, company: 'Nestlé (Switzerland)', spend: 2615 },
  { rank: 6, company: 'Coca-Cola Co. (U.S.)', spend: 2442 },
  { rank: 7, company: 'Toyota Motor Corp. (Japan)', spend: 2305 },
  { rank: 8, company: 'Johnson & Johnson (U.S.)', spend: 2250 },
  { rank: 9, company: 'Reckitt Benckiser (Great Britain)', spend: 2236 },
  { rank: 10, company: 'Kraft Foods (U.S.)', spend: 2117 },
];

const HOLDING_COMPANIES = [
  { rank: 1, name: 'WPP', rev: 14416 },
  { rank: 2, name: 'Omnicom', rev: 12543 },
  { rank: 3, name: 'Publicis', rev: 7175 },
  { rank: 4, name: 'Interpublic Group', rev: 6532 },
  { rank: 5, name: 'Dentsu', rev: 3600 },
  { rank: 6, name: 'Aegis Group', rev: 2257 },
  { rank: 7, name: 'Havas', rev: 2069 },
  { rank: 8, name: 'Hakuhodo', rev: 1674 },
];

const INDIVIDUAL_AGENCIES = [
  { rank: 1, name: 'Dentsu', parent: 'Dentsu', rev: 2494 },
  { rank: 2, name: 'McCann Erickson', parent: 'Interpublic', rev: 1438 },
  { rank: 3, name: 'BBDO', parent: 'Omnicom', rev: 1210 },
  { rank: 4, name: 'DDB', parent: 'Omnicom', rev: 1149 },
  { rank: 5, name: 'JWT', parent: 'WPP', rev: 1149 },
  { rank: 6, name: 'TBWA', parent: 'Omnicom', rev: 1082 },
];

const REGIONAL_MEDIA = [
  { region: 'France', rule: 'Bans TV advertising by retailers.' },
  { region: 'Arab Countries', rule: 'People depicted less often than in the U.S.; women appear only in ads tied to the product and must wear long dresses; brevity is valued; limited comparative claims and less price info.' },
  { region: 'Scandinavia', rule: 'Limited TV ads in Sweden, Norway, and Denmark; no advertising to children under 12 in Sweden; print spending is 3× higher than TV.' },
  { region: 'Germany', rule: 'Print is the #1 medium even as print declines in many developed nations.' },
  { region: 'India', rule: 'Print is growing (300 daily papers; limited internet penetration in slide snapshot).' },
  { region: 'Moscow', rule: 'Outdoor billboards are #1 (massive traffic jams create captive audiences).' },
];

const NEGATIVE_PUBLICITY = [
  { company: 'Sony', country: 'Japan', issue: 'Hackers attacked PlayStation online gaming network, compromising user data.' },
  { company: 'BP', country: 'Great Britain', issue: 'Massive oil spill in the Gulf of Mexico off the coast of Louisiana.' },
  { company: 'Apple', country: 'United States', issue: 'Employee suicides and toxic chemical injuries at Chinese supplier Foxconn Technologies.' },
  { company: 'Google', country: 'United States', issue: 'Self-censorship of its Chinese search engine.' },
  { company: 'Toyota', country: 'Japan', issue: 'Massive product recalls and quality issues.' },
  { company: 'Nike', country: 'United States', issue: "Ongoing criticism over subcontractor sweatshop conditions (featured in Michael Moore's The Big One)." },
];

export function InteractiveFrameworks() {
  const [activeLab, setActiveLab] = useState<LabId>('lab1');

  // Lab 1 state
  const [payIndex, setPayIndex] = useState(1); // default to Letter of Credit
  const [lcStep, setLcStep] = useState(0);
  const [lcPlaying, setLcPlaying] = useState(false);
  const [selectedStage, setSelectedStage] = useState(0);
  const [titleFilter, setTitleFilter] = useState<'all' | 'title' | 'no-title'>('all');

  // Lab 2 state
  const [selectedFdi, setSelectedFdi] = useState(FDI_MODES[0].id);
  const [asiaMode, setAsiaMode] = useState<'keiretsu' | 'chaebol'>('keiretsu');
  const [selectedQuad, setSelectedQuad] = useState('q3');

  // Lab 3 state
  const [selectedStrategy, setSelectedStrategy] = useState(0);
  const [pyramidView, setPyramidView] = useState<'both' | 'western' | 'asian'>('both');
  const [selectedInnov, setSelectedInnov] = useState(0);

  // Lab 4 state
  const [agencyTier, setAgencyTier] = useState<'holding' | 'individual'>('holding');
  const [selectedRegion, setSelectedRegion] = useState(0);

  useEffect(() => {
    if (!lcPlaying) return;
    const timer = window.setInterval(() => {
      setLcStep((prev) => (prev + 1) % LC_STEPS.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [lcPlaying]);

  const currentPay = PAYMENT_METHODS[payIndex];
  const currentFdi = FDI_MODES.find((f) => f.id === selectedFdi) || FDI_MODES[0];
  const currentQuad = MATRIX_96_CELLS.find((q) => q.id === selectedQuad) || MATRIX_96_CELLS[2];

  const labs: { id: LabId; label: string; color: string }[] = [
    { id: 'lab1', label: 'Lab 1 · Ch 8 Trade Financing', color: '#F7C6C7' },
    { id: 'lab2', label: 'Lab 2 · Ch 9 FDI & Matrix', color: '#F6D7B0' },
    { id: 'lab3', label: 'Lab 3 · Ch 10 Strategy & Maslow', color: '#DDD4FC' },
    { id: 'lab4', label: 'Lab 4 · Ch 13 Ad Spend & Rules', color: '#C6F1DA' },
  ];

  const filteredIntermediaries = INTERMEDIARIES.filter((item) => {
    if (titleFilter === 'title') return item.takesTitle;
    if (titleFilter === 'no-title') return !item.takesTitle;
    return true;
  });

  return (
    <div className="space-y-7 animate-view-enter">
      <header className="space-y-2.5">
        <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
          Interactive Global Marketing Studio · 4 Visual Labs
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9]">
          Interactive Visual Studio
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[#5C5750] dark:text-[#B9B3A9]">
          Explore trade financing flows, FDI trade-offs, product-communication matrices, Maslow vs. Asian hierarchy, global ad spend leaderboards, and regional media rules.
        </p>
      </header>

      {/* Lab Selector Tabs */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1" role="tablist">
        {labs.map((lab) => {
          const active = activeLab === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveLab(lab.id)}
              className={`rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#141413] text-[#FAF8F5] shadow-sm dark:bg-[#F3EFE9] dark:text-[#141413]'
                  : 'bg-[#F2EDE6] text-[#3F3B36] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
              }`}
            >
              {lab.label}
            </button>
          );
        })}
      </div>

      {/* LAB 1 — CH 8 */}
      {activeLab === 'lab1' && (
        <div className="space-y-7">
          {/* Trade Financing Risk Spectrum */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 8-8 · Risk Spectrum</p>
                <h2 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  Trade Financing Payment Methods
                </h2>
              </div>
              <span className="font-mono-data text-xs font-semibold text-[#B94A52] dark:text-[#F7C6C7]">
                Step {currentPay.step} / 5
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#7B746B] dark:text-[#9D978E]">
                <span>Safest for exporter</span>
                <span>Riskiest for exporter</span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={payIndex}
                onChange={(e) => setPayIndex(Number(e.target.value))}
                aria-label="Select payment method risk level"
                className="w-full accent-[#B94A52]"
              />
              <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] font-medium">
                {PAYMENT_METHODS.map((pm, idx) => (
                  <button
                    key={pm.name}
                    type="button"
                    onClick={() => setPayIndex(idx)}
                    className={`rounded-lg px-1.5 py-2 transition-colors ${
                      idx === payIndex
                        ? 'bg-[#F7C6C7] text-[#4D1F24] font-semibold dark:bg-[#4B292E] dark:text-[#FDECEC]'
                        : 'text-[#6B655D] hover:bg-[#F2EDE6] dark:text-[#A6A097] dark:hover:bg-[#232833]'
                    }`}
                  >
                    {idx + 1}. {pm.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active method readout */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  {currentPay.step}. {currentPay.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A453E] dark:text-[#CFC9C0]">
                  {currentPay.note}
                </p>
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
                  Protection: {currentPay.guarantee}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#4A453E] dark:text-[#CFC9C0]">
                    <span>Exporter Risk</span>
                    <span className="font-mono-data">{currentPay.exporterRisk}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#262B36]">
                    <div
                      className="h-full rounded-full bg-[#B94A52] transition-all duration-300"
                      style={{ width: `${currentPay.exporterRisk}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#4A453E] dark:text-[#CFC9C0]">
                    <span>Importer Risk</span>
                    <span className="font-mono-data">{currentPay.importerRisk}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#262B36]">
                    <div
                      className="h-full rounded-full bg-[#141413] transition-all duration-300 dark:bg-[#F3EFE9]"
                      style={{ width: `${currentPay.importerRisk}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Animated 4-step L/C bank flow */}
            <div className="mt-7 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-display text-sm font-bold text-[#141413] dark:text-[#F3EFE9]">
                  Letter of Credit (L/C) 4-Step Bank Flow
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLcPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{lcPlaying ? 'Pause Flow' : 'Animate Flow'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLcPlaying(false);
                      setLcStep(0);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F2EDE6] px-3 py-1.5 text-xs font-medium text-[#141413] dark:bg-[#232833] dark:text-[#F3EFE9]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {LC_STEPS.map((st, idx) => {
                  const active = idx === lcStep;
                  return (
                    <button
                      key={st.title}
                      type="button"
                      onClick={() => setLcStep(idx)}
                      className={`relative rounded-2xl p-4 text-left transition-all ${
                        active
                          ? 'bg-[#FDECEC] ring-1 ring-[#B94A52]/40 dark:bg-[#3A2327] dark:ring-[#F7C6C7]/40'
                          : 'bg-[#FAF8F5] hover:bg-[#F2EDE6] dark:bg-[#14171D] dark:hover:bg-[#1E222B]'
                      }`}
                    >
                      <p className="font-display text-xs font-bold text-[#141413] dark:text-[#F3EFE9]">
                        {st.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4E4942] dark:text-[#C5BFB6]">
                        {st.detail}
                      </p>
                      {idx < LC_STEPS.length - 1 && (
                        <ArrowRight className="hidden lg:block absolute -right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B94A52] z-10" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 7 Export Stages */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 8-2 · Progression</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              7 Stages of Organizational Export Activities
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {EXPORT_STAGES.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setSelectedStage(idx)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedStage === idx
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'bg-[#F2EDE6] text-[#49443D] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#CFC9C0]'
                  }`}
                >
                  {s.num}. {s.name}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-[#FDECEC] p-5 text-[#4D1F24] dark:bg-[#3A2327] dark:text-[#FBE3E4]">
              <p className="font-display text-lg font-bold">
                Stage {EXPORT_STAGES[selectedStage].num}: {EXPORT_STAGES[selectedStage].name}
              </p>
              <p className="mt-1 text-sm leading-relaxed opacity-90">
                {EXPORT_STAGES[selectedStage].desc}
              </p>
            </div>
          </section>

          {/* 9 Intermediaries */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 8-5 · Export Process</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  9 Export Intermediaries
                </h2>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-[#F2EDE6] p-1 dark:bg-[#232833]">
                {[
                  { id: 'all', label: 'All (9)' },
                  { id: 'title', label: 'Takes Title (2)' },
                  { id: 'no-title', label: 'No Title / Service (7)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTitleFilter(opt.id as 'all' | 'title' | 'no-title')}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      titleFilter === opt.id
                        ? 'bg-white text-[#141413] shadow-sm dark:bg-[#14171D] dark:text-[#F3EFE9]'
                        : 'text-[#5C5750] dark:text-[#B9B3A9]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredIntermediaries.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#FAF8F5] p-4 dark:bg-[#14171D]"
                >
                  <p className="text-[11px] font-semibold text-[#7B746B] dark:text-[#9D978E]">
                    {item.takesTitle ? 'Takes title to goods' : 'Commission / service role'}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#141413] dark:text-[#F3EFE9]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E4942] dark:text-[#C5BFB6]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* LAB 2 — CH 9 */}
      {activeLab === 'lab2' && (
        <div className="space-y-7">
          {/* FDI Comparator */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 9-2 · Foreign Direct Investment</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              FDI Entry Mode Comparator
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {FDI_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSelectedFdi(mode.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    selectedFdi === mode.id
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'bg-[#F2EDE6] text-[#49443D] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#CFC9C0]'
                  }`}
                >
                  {mode.name}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  {currentFdi.name}
                </h3>
                <p className="text-sm text-[#3F3B36] dark:text-[#D5CFC6]">
                  <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">Ownership &amp; Setup: </strong>
                  {currentFdi.ownership}
                </p>
                <p className="text-sm text-[#3F3B36] dark:text-[#D5CFC6]">
                  <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">Key Pros: </strong>
                  {currentFdi.pros}
                </p>
                <p className="text-sm text-[#3F3B36] dark:text-[#D5CFC6]">
                  <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">Key Cons: </strong>
                  {currentFdi.cons}
                </p>
                <p className="rounded-xl bg-[#FEF2E2] px-4 py-2.5 text-sm font-medium text-[#4D3319] dark:bg-[#382B1E] dark:text-[#FBEBD7]">
                  Textbook Examples: {currentFdi.examples}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-3.5 rounded-2xl bg-[#FAF8F5] p-5 dark:bg-[#14171D]">
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
                  Qualitative Profile (Relative Comparison)
                </p>
                {[
                  { label: 'Control', val: currentFdi.metrics.control },
                  { label: 'Entry Speed', val: currentFdi.metrics.speed },
                  { label: 'Capital Cost', val: currentFdi.metrics.cost },
                  { label: 'Financial / Political Risk', val: currentFdi.metrics.risk },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-[#3F3B36] dark:text-[#CFC9C0]">
                      <span>{bar.label}</span>
                      <span className="font-mono-data">{bar.val}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#E9E2D8] dark:bg-[#262B36]">
                      <div
                        className="h-full rounded-full bg-[#B86E22] transition-all duration-300"
                        style={{ width: `${bar.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Keiretsu vs Chaebol switcher */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 9-5 · Asia Cooperative Models</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  Keiretsu vs. Chaebol
                </h2>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-[#F2EDE6] p-1 dark:bg-[#232833]">
                <button
                  type="button"
                  onClick={() => setAsiaMode('keiretsu')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    asiaMode === 'keiretsu'
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'text-[#5C5750] dark:text-[#B9B3A9]'
                  }`}
                >
                  Keiretsu (Japan)
                </button>
                <button
                  type="button"
                  onClick={() => setAsiaMode('chaebol')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    asiaMode === 'chaebol'
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'text-[#5C5750] dark:text-[#B9B3A9]'
                  }`}
                >
                  Chaebol (South Korea)
                </button>
              </div>
            </div>

            {asiaMode === 'keiretsu' ? (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Structure', text: 'Inter-business alliance / enterprise group of allied firms fighting for market share.' },
                  { label: 'Ownership & Control', text: 'Bank ownership of large stock blocks + cross-ownership between buyers & non-financial suppliers.' },
                  { label: 'Coordination', text: "Executives legally sit on each other's boards, share information, and coordinate prices." },
                  { label: 'Examples', text: 'Mitsubishi, Mitsui, Toyota group.' },
                ].map((c) => (
                  <div key={c.label} className="rounded-2xl bg-[#FEF2E2] p-4 text-[#4D3319] dark:bg-[#382B1E] dark:text-[#FBEBD7]">
                    <p className="text-xs font-semibold opacity-75">{c.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Structure', text: 'Dozens of companies centered around a bank or holding company.' },
                  { label: 'Ownership & Control', text: 'Dominated and controlled by a founding family.' },
                  { label: 'Coordination', text: 'Centralized family-led strategic control across diversified industries.' },
                  { label: 'Examples', text: 'Samsung, LG, Hyundai, Daewoo.' },
                ].map((c) => (
                  <div key={c.label} className="rounded-2xl bg-[#FEF2E2] p-4 text-[#4D3319] dark:bg-[#382B1E] dark:text-[#FBEBD7]">
                    <p className="text-xs font-semibold opacity-75">{c.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Table 9-6 2x2 Matrix */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 9-7 · Table 9-6</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              Interactive 2×2 Market Expansion Matrix
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MATRIX_96_CELLS.map((cell) => {
                const active = selectedQuad === cell.id;
                return (
                  <button
                    key={cell.id}
                    type="button"
                    onClick={() => setSelectedQuad(cell.id)}
                    className={`rounded-2xl p-5 text-left transition-all ${
                      active
                        ? 'bg-[#F6D7B0] text-[#4D3319] shadow-sm dark:bg-[#493622] dark:text-[#FBEBD7]'
                        : 'bg-[#FAF8F5] text-[#141413] hover:bg-[#F2EDE6] dark:bg-[#14171D] dark:text-[#F3EFE9] dark:hover:bg-[#1E222B]'
                    }`}
                  >
                    <p className="text-xs font-medium opacity-75">
                      {cell.row} · {cell.col}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold">{cell.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-85">{cell.body}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl bg-[#FAF8F5] px-5 py-3.5 text-sm text-[#3F3B36] dark:bg-[#14171D] dark:text-[#D5CFC6]">
              <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                {currentQuad.title} Examples:{' '}
              </strong>
              {currentQuad.examples}
            </div>
          </section>
        </div>
      )}

      {/* LAB 3 — CH 10 */}
      {activeLab === 'lab3' && (
        <div className="space-y-7">
          {/* 5-Strategy Product x Comm */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 10-5 · Product × Communication Matrix</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              5 Strategic Product Planning Alternatives
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {PRODUCT_STRATEGIES.map((st, idx) => (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setSelectedStrategy(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    selectedStrategy === idx
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'bg-[#F2EDE6] text-[#49443D] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#CFC9C0]'
                  }`}
                >
                  Strategy {st.num}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-[#F0ECFE] p-6 text-[#312361] dark:bg-[#28233D] dark:text-[#EAE4FF]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold opacity-80">
                <span>Product: {PRODUCT_STRATEGIES[selectedStrategy].product}</span>
                <span aria-hidden="true">·</span>
                <span>Communication: {PRODUCT_STRATEGIES[selectedStrategy].comm}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">
                Strategy {PRODUCT_STRATEGIES[selectedStrategy].num}: {PRODUCT_STRATEGIES[selectedStrategy].name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed opacity-90">
                {PRODUCT_STRATEGIES[selectedStrategy].desc}
              </p>
            </div>
          </section>

          {/* Maslow vs Asian Hierarchy */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 10-3 · Cultural Needs</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  Western Maslow vs. Asian Hierarchy of Needs
                </h2>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-[#F2EDE6] p-1 dark:bg-[#232833]">
                {[
                  { id: 'both', label: 'Compare Both' },
                  { id: 'western', label: 'Western' },
                  { id: 'asian', label: 'Asian' },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setPyramidView(v.id as 'both' | 'western' | 'asian')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      pyramidView === v.id
                        ? 'bg-white text-[#141413] shadow-sm dark:bg-[#14171D] dark:text-[#F3EFE9]'
                        : 'text-[#5C5750] dark:text-[#B9B3A9]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2.5">
              {MASLOW_LEVELS.map((lvl) => (
                <div
                  key={lvl.level}
                  className={`${lvl.width} rounded-2xl bg-[#DDD4FC]/70 px-4 py-3 text-center text-[#312361] transition-all dark:bg-[#2C2547] dark:text-[#EAE4FF]`}
                >
                  <p className="text-[11px] font-semibold opacity-70 tabular-nums">
                    Level {lvl.level} · {lvl.category}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold">
                    {pyramidView === 'western' && lvl.western}
                    {pyramidView === 'asian' && lvl.asian}
                    {pyramidView === 'both' &&
                      (lvl.western === lvl.asian ? lvl.western : `${lvl.western}  /  ${lvl.asian}`)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Country of Origin & 3 Innovation Types */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 dark:border-white/[0.1] dark:bg-[#181B22]">
              <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 10-4 · Brand Element</p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                Country-of-Origin Cues
              </h3>
              <div className="mt-4 space-y-2.5">
                {COO_COUNTRIES.map((c) => (
                  <div key={c.country} className="rounded-xl bg-[#FAF8F5] px-4 py-3 dark:bg-[#14171D]">
                    <p className="font-display text-sm font-bold text-[#141413] dark:text-[#F3EFE9]">
                      {c.country}
                    </p>
                    <p className="text-xs text-[#4E4942] dark:text-[#C5BFB6]">{c.cue}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 dark:border-white/[0.1] dark:bg-[#181B22]">
              <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 10-6 · New-Product Continuum</p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                3 Types of Innovation
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {INNOVATION_TYPES.map((inn, idx) => (
                  <button
                    key={inn.name}
                    type="button"
                    onClick={() => setSelectedInnov(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      selectedInnov === idx
                        ? 'bg-[#6347C7] text-white'
                        : 'bg-[#F2EDE6] text-[#49443D] dark:bg-[#232833] dark:text-[#CFC9C0]'
                    }`}
                  >
                    {inn.name.split(' ')[1]}
                  </button>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-[#F0ECFE] p-4 text-[#312361] dark:bg-[#28233D] dark:text-[#EAE4FF]">
                <h4 className="font-display text-base font-bold">
                  {INNOVATION_TYPES[selectedInnov].name}
                </h4>
                <p className="mt-1 text-xs opacity-85">
                  <strong>Disruption:</strong> {INNOVATION_TYPES[selectedInnov].disruption}
                </p>
                <p className="mt-1 text-xs opacity-85">
                  <strong>Behavior Impact:</strong> {INNOVATION_TYPES[selectedInnov].impact}
                </p>
                <p className="mt-1 text-xs font-medium">
                  <strong>Examples:</strong> {INNOVATION_TYPES[selectedInnov].example}
                </p>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* LAB 4 — CH 13 */}
      {activeLab === 'lab4' && (
        <div className="space-y-7">
          {/* Top 10 Global Marketers */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 13-1 · Worldwide Ad Spending (2009)</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              Top 10 Global Marketers Leaderboard
            </h2>
            <div className="mt-5 space-y-2.5">
              {TOP_10_AD_SPENDERS.map((m) => {
                const widthPct = (m.spend / 8678) * 100;
                return (
                  <div key={m.rank} className="grid grid-cols-12 items-center gap-3 text-xs sm:text-sm">
                    <span className="col-span-5 sm:col-span-4 truncate font-medium text-[#141413] dark:text-[#F3EFE9]">
                      <span className="font-mono-data mr-1.5 text-[#7B746B]">{m.rank}.</span>
                      {m.company}
                    </span>
                    <div className="col-span-5 sm:col-span-6 h-3 rounded-full bg-[#E6FAEF] dark:bg-[#1D352B]">
                      <div
                        className="h-full rounded-full bg-[#1F8A5B] transition-all duration-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono-data font-semibold text-[#174A34] dark:text-[#C6F1DA]">
                      ${m.spend.toLocaleString()}M
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Holding Companies vs Individual Agencies */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 13-2 · 2010 Agency Revenue</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  Holding Companies vs. Individual Agencies
                </h2>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-[#F2EDE6] p-1 dark:bg-[#232833]">
                <button
                  type="button"
                  onClick={() => setAgencyTier('holding')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    agencyTier === 'holding'
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'text-[#5C5750] dark:text-[#B9B3A9]'
                  }`}
                >
                  Holding Cos (8)
                </button>
                <button
                  type="button"
                  onClick={() => setAgencyTier('individual')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    agencyTier === 'individual'
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'text-[#5C5750] dark:text-[#B9B3A9]'
                  }`}
                >
                  Individual Brands (6)
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {agencyTier === 'holding'
                ? HOLDING_COMPANIES.map((h) => (
                    <div key={h.name} className="rounded-2xl bg-[#E6FAEF] p-4 text-[#174A34] dark:bg-[#1D352B] dark:text-[#DCF9E9]">
                      <p className="font-mono-data text-xs opacity-75">#{h.rank}</p>
                      <p className="mt-1 font-display text-base font-bold">{h.name}</p>
                      <p className="mt-1 font-mono-data text-sm font-semibold">
                        ${h.rev.toLocaleString()}M
                      </p>
                    </div>
                  ))
                : INDIVIDUAL_AGENCIES.map((a) => (
                    <div key={a.name} className="rounded-2xl bg-[#E6FAEF] p-4 text-[#174A34] dark:bg-[#1D352B] dark:text-[#DCF9E9]">
                      <p className="text-xs opacity-75">#{a.rank} · {a.parent}</p>
                      <p className="mt-1 font-display text-base font-bold">{a.name}</p>
                      <p className="mt-1 font-mono-data text-sm font-semibold">
                        ${a.rev.toLocaleString()}M
                      </p>
                    </div>
                  ))}
            </div>
          </section>

          {/* Regional Media Rules */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 13-4 · Media Availability &amp; Cultural Rules</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              Regional Media Rules
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {REGIONAL_MEDIA.map((r, idx) => (
                <button
                  key={r.region}
                  type="button"
                  onClick={() => setSelectedRegion(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    selectedRegion === idx
                      ? 'bg-[#1F8A5B] text-white'
                      : 'bg-[#F2EDE6] text-[#49443D] dark:bg-[#232833] dark:text-[#CFC9C0]'
                  }`}
                >
                  {r.region}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-[#FAF8F5] p-5 dark:bg-[#14171D]">
              <h3 className="font-display text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
                {REGIONAL_MEDIA[selectedRegion].region}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F3B36] dark:text-[#CFC9C0]">
                {REGIONAL_MEDIA[selectedRegion].rule}
              </p>
            </div>
          </section>

          {/* Negative Publicity Case Cards */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">Q 13-5 · Slide Table Cases</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              Global Companies Impacted by Negative Publicity
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {NEGATIVE_PUBLICITY.map((item) => (
                <div key={item.company} className="rounded-2xl bg-[#FAF8F5] p-4 dark:bg-[#14171D]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#141413] dark:text-[#F3EFE9]">
                      {item.company}
                    </h3>
                    <span className="text-xs text-[#7B746B] dark:text-[#9D978E]">{item.country}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E4942] dark:text-[#C5BFB6]">
                    {item.issue}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
