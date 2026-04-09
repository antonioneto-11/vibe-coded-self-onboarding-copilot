<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, offeringConfigComplete} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {goto} from '$app/navigation';
  import {Button} from 'Catalyst/components/Button';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {TextInput} from 'Catalyst/components/TextInput';
  import GuidancePanel from './GuidancePanel.svelte';

  const annotations: AnnotationEntry[] = [
    {solution: 'Smart intake form (deal-type adaptive)',                                         rank: 18,    theme: 2, complexity: 'Medium'},
    {solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)', rank: 3,     theme: 2, complexity: 'High'},
    {solution: 'Billing contact validation at intake',                                           rank: 'N/A', theme: 2, complexity: 'Low'},
  ];
  const painPoint =
    'Offering structure fields entered manually, often with errors caught at week 10; no standard prep — issuers arrive underprepared and sessions run long or are skipped entirely.';

  // ── Offering form fields ───────────────────────────────────────────────

  const securityTypes = [
    {
      label: 'SAFE',
      tooltip: 'Simple Agreement for Future Equity. Converts into shares at a future funding round — no interest rate or maturity date. Common in early-stage raises.',
    },
    {
      label: 'Convertible Note',
      tooltip: 'Short-term debt that converts into equity at a future financing event. Carries an interest rate and maturity date. Often includes a valuation cap and discount.',
    },
    {
      label: 'Common Equity',
      tooltip: 'Standard ownership shares. Investors become shareholders immediately with voting rights and pro-rata ownership in the company.',
    },
    {
      label: 'Preferred Equity',
      tooltip: 'Shares with preferential rights over common stock — typically priority in dividends and liquidation payouts. Common in institutional rounds.',
    },
    {
      label: 'Not sure yet',
      tooltip: 'You can update this later. Your DealMaker team will help you choose the right instrument during your deal structure session.',
    },
  ];
  let securityType = 'Not sure yet';

  type SimpleField = {label: string; value: string; source: string; tooltip: string};
  let simpleFields: SimpleField[] = [
    {
      label:   'Minimum investment per investor',
      value:   '',
      source:  '',
      tooltip: 'The smallest amount a single investor can contribute to your raise. Reg CF issuers typically set this between $500 and $1,000 for equity offerings.',
    },
  ];

  // ── Signing officer ────────────────────────────────────────────────────
  // PROTOTYPE ONLY — pre-populated from Screen 3 team contacts
  type TeamMember = {name: string; role: string};
  let teamMembers: TeamMember[] = [
    {name: 'Jordan Lee',  role: 'Admin'},
    {name: 'Taylor Kim',  role: 'Marketing contact'},
  ];

  let signingOfficer: TeamMember | null = teamMembers[0];
  let officerDropdownOpen = false;
  let addingNewOfficer = false;
  let newOfficerName = '';
  let newOfficerEmail = '';
  let newOfficerRole = '';

  let irContact: TeamMember | null = null;
  let irDropdownOpen = false;
  let addingNewIr = false;
  let newIrName = '';
  let newIrEmail = '';
  let newIrRole = '';

  function selectOfficer(member: TeamMember) {
    signingOfficer = member;
    officerDropdownOpen = false;
    addingNewOfficer = false;
  }

  function confirmNewOfficer() {
    if (!newOfficerName.trim()) return;
    const member: TeamMember = {name: newOfficerName.trim(), role: newOfficerRole.trim() || 'Team member'};
    teamMembers = [...teamMembers, member];
    signingOfficer = member;
    officerDropdownOpen = false;
    addingNewOfficer = false;
    newOfficerName = '';
    newOfficerEmail = '';
    newOfficerRole = '';
  }

  function confirmNewIr() {
    if (!newIrName.trim()) return;
    const member: TeamMember = {name: newIrName.trim(), role: newIrRole.trim() || 'Team member'};
    teamMembers = [...teamMembers, member];
    irContact = member;
    irDropdownOpen = false;
    addingNewIr = false;
    newIrName = '';
    newIrEmail = '';
    newIrRole = '';
  }

  // Jurisdiction toggles
  let usSelected   = true;
  let caSelected   = false;
  let intlSelected = false;

  // ── New fields ────────────────────────────────────────────────────────
  let offeringTitle = 'Acme Corp — Reg CF 2026';

  function makeCurrencyHandler(setter: (v: number) => void) {
    return (e: Event) => {
      const input = e.target as HTMLInputElement;
      const digits = input.value.replace(/[^0-9]/g, '');
      const val = digits ? parseInt(digits, 10) : 0;
      setter(val);
      input.value = val.toLocaleString('en-US');
    };
  }

  let securityPriceRaw = 100;
  $: securityPriceFormatted = securityPriceRaw.toLocaleString('en-US');
  const onSecurityPriceInput = makeCurrencyHandler((v) => (securityPriceRaw = v));

  let targetRaiseRaw = 1200000;
  $: targetRaiseFormatted = targetRaiseRaw.toLocaleString('en-US');
  const onTargetRaiseInput = makeCurrencyHandler((v) => (targetRaiseRaw = v));

  let minimumRaiseRaw = 500000;
  $: minimumRaiseFormatted = minimumRaiseRaw.toLocaleString('en-US');
  const onMinimumRaiseInput = makeCurrencyHandler((v) => (minimumRaiseRaw = v));

  let maximumInvestmentRaw = 0;
  $: maximumInvestmentFormatted = maximumInvestmentRaw > 0 ? maximumInvestmentRaw.toLocaleString('en-US') : '';
  const onMaximumInvestmentInput = makeCurrencyHandler((v) => (maximumInvestmentRaw = v));

  // Pre-money valuation — auto-formats with commas
  let valuationRaw = 8000000;
  $: valuationFormatted = valuationRaw.toLocaleString('en-US');

  function onValuationInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const digits = input.value.replace(/[^0-9]/g, '');
    valuationRaw = digits ? parseInt(digits, 10) : 0;
    input.value = valuationRaw.toLocaleString('en-US');
  }

  let perksConsidered = false;

  // ── Investor perks builder ─────────────────────────────────────────────
  // PROTOTYPE ONLY — mirrors IncentiveTier model from dealmaker-rails
  type PerkType    = 'time' | 'volume' | 'loyalty' | 'free_shares' | 'free_shares_codes';
  type BenefitType = 'bonus' | 'merchandise';
  type LoyaltyType = 'existing' | 'repeat' | 'reservation'; // 'custom' not exposed in UI

  // Loyalty-type perks are mutually exclusive — only one allowed at a time
  const LOYALTY_TYPES: PerkType[] = ['loyalty', 'free_shares', 'free_shares_codes'];

  type Perk = {
    id: string;
    name: string;
    type: PerkType | null;
    // time
    startDate: string;
    endDate: string;
    fundedBy: string;       // payment deadline — must be >= endDate
    // volume
    minimumAmount: string;
    // loyalty qualifier (loyalty, free_shares, free_shares_codes)
    loyaltyType: LoyaltyType | null;
    // free_shares + free_shares_codes
    freeSharesCount: string;
    // free_shares_codes only
    codePostfix: string;
    maxUsage: string;
    codeActiveAt: string;
    // benefit (time, volume, loyalty)
    benefitType: BenefitType;
    bonusPercentage: string; // 1–500%; converts to share price discount via bonus = discount / (1 - discount)
    merchandiseDescription: string;
  };

  function newPerk(): Perk {
    return {
      id: Math.random().toString(36).slice(2),
      name: '',
      type: null,
      startDate: '', endDate: '', fundedBy: '',
      minimumAmount: '',
      loyaltyType: null,
      freeSharesCount: '', codePostfix: '', maxUsage: '', codeActiveAt: '',
      benefitType: 'bonus',
      bonusPercentage: '', merchandiseDescription: '',
    };
  }

  let perks: Perk[] = [];

  $: hasLoyaltyPerk = perks.some((p) => p.type !== null && LOYALTY_TYPES.includes(p.type));
  $: canAddPerk     = perks.length < 2;

  function addPerk() {
    if (canAddPerk) perks = [...perks, newPerk()];
  }

  function removePerk(id: string) {
    perks = perks.filter((p) => p.id !== id);
  }

  function setPerkType(perk: Perk, type: PerkType) {
    perk.type = type;
    // Reset loyalty type when switching away from loyalty-family
    if (!LOYALTY_TYPES.includes(type)) perk.loyaltyType = null;
    perks = [...perks];
  }

  const perkTypeOptions: {type: PerkType; label: string; icon: string; description: string; loyaltyExclusive: boolean}[] = [
    {type: 'time',             label: 'Time-based',       icon: 'schedule',      loyaltyExclusive: false, description: 'A bonus for investors who commit within a set window — e.g. a discount for the first two weeks.'},
    {type: 'volume',           label: 'Volume-based',     icon: 'trending_up',   loyaltyExclusive: false, description: 'Reward investors who commit above a minimum amount — e.g. invest $1,000+ and get 10% off.'},
    {type: 'loyalty',          label: 'Loyalty',          icon: 'handshake',     loyaltyExclusive: true,  description: 'A benefit for existing, repeat, or reservation investors.'},
    {type: 'free_shares',      label: 'Free shares',      icon: 'confirmation_number', loyaltyExclusive: true, description: 'Grant a number of free shares to qualifying investors.'},
    {type: 'free_shares_codes',label: 'Promo codes',      icon: 'redeem',        loyaltyExclusive: true,  description: 'Issue unique promo codes that unlock free shares for holders.'},
  ];

  const loyaltyTypeOptions: {value: LoyaltyType; label: string}[] = [
    {value: 'existing',    label: 'All existing investors'},
    {value: 'repeat',      label: 'Repeat investors only'},
    {value: 'reservation', label: 'Reservation holders'},
  ];

  // Loyalty options available for free_shares_codes — only 'existing' is enabled
  const freeSharesCodesLoyaltyOptions: {value: LoyaltyType; label: string}[] = [
    {value: 'existing', label: 'All existing investors'},
  ];

  $: valuationRequired = securityType === 'Common Equity' || securityType === 'Preferred Equity';

  // ── Guidance panel ────────────────────────────────────────────────────
  type GuidanceField = 'securityType' | 'minInvestment' | 'maxInvestment' | 'jurisdiction' | 'ancillaryFee' | 'perks';
  let activeGuidanceField: GuidanceField | null = null;
  let hoverTimer: ReturnType<typeof setTimeout> | null = null;

  function startHover(field: GuidanceField) {
    hoverTimer = setTimeout(() => { activeGuidanceField = field; }, 1500);
  }

  function endHover() {
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
  }

  function openGuidance(field: GuidanceField) {
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
    activeGuidanceField = field;
  }

  // Auto-open on active selections
  let prevSecurityType = securityType;
  $: if (securityType !== prevSecurityType) {
    prevSecurityType = securityType;
    if (securityType !== 'Not sure yet') openGuidance('securityType');
  }
  $: if (perksConsidered) openGuidance('perks');

  // Guidance content — reactive to current selections
  type GuidanceContent = {title: string; points: string[]; recommendation: string};

  $: guidanceContent = ((): GuidanceContent | null => {
    switch (activeGuidanceField) {

      case 'securityType': {
        if (securityType === 'Convertible Note') return {
          title: 'Convertible Note',
          points: ['Most issuers choose this as their first pick', 'Defers valuation to your next priced round', 'Familiar structure for both first-time and returning investors'],
          recommendation: 'A strong default — straightforward to execute and well understood by retail investors.',
        };
        if (securityType === 'SAFE') return {
          title: 'SAFE',
          points: ['Second most popular choice overall', 'Most issuers who pick this pair it with a valuation cap', 'Less common in Reg CF than in institutional rounds'],
          recommendation: 'Works well if you expect a priced round within 12–18 months.',
        };
        if (securityType === 'Common Equity') return {
          title: 'Common Equity',
          points: ['Less common for first-time Reg CF issuers', 'Requires agreeing on a price per share upfront', 'Most issuers who choose this have prior raise experience'],
          recommendation: 'Consider a Convertible Note if your valuation isn\'t yet settled.',
        };
        if (securityType === 'Preferred Equity') return {
          title: 'Preferred Equity',
          points: ['Chosen by issuers with more structured deals', 'Most common in later-stage or larger Reg A raises', 'Requires a defined share class and preference terms'],
          recommendation: 'Typically used when institutional co-investors expect preferred terms.',
        };
        return {
          title: 'Security type',
          points: ['Most issuers choose: Convertible Note', 'Second most common: SAFE'],
          recommendation: 'Convertible Notes work well for most first-time Reg CF issuers.',
        };
      }

      case 'minInvestment': return {
        title: 'Minimum investment',
        points: ['Most issuers set: $500', 'Second most common: $1,000', 'Lower minimums tend to increase total investor count'],
        recommendation: '$500 keeps the door open for retail investors without meaningfully increasing overhead.',
      };

      case 'maxInvestment': return {
        title: 'Maximum investment',
        points: ['Most issuers: no cap', 'Second most common when set: $25,000', 'Reg CF statutory limit is $500,000 per investor'],
        recommendation: 'Leave blank unless you want to distribute ownership broadly across a larger investor base.',
      };

      case 'jurisdiction': {
        const extras = [caSelected, intlSelected].filter(Boolean).length;
        if (intlSelected) return {
          title: 'Investor jurisdiction',
          points: ['International is the least common addition', 'Most issuers who enable it have existing offshore relationships', 'Adds KYC/AML review per investor'],
          recommendation: 'Only worthwhile if you already have international investors lined up.',
        };
        if (caSelected) return {
          title: 'Investor jurisdiction',
          points: ['US + Canada is the second most common combination', 'Most issuers who add Canada do so from the start', 'Low additional compliance burden relative to international'],
          recommendation: 'A straightforward addition if you have Canadian investor interest.',
        };
        return {
          title: 'Investor jurisdiction',
          points: ['Most issuers start with: US only', 'Second most common: US + Canada'],
          recommendation: 'Start with US only unless you have confirmed investor interest elsewhere.',
        };
      }

      case 'ancillaryFee': return {
        title: 'Ancillary fee',
        points: ['Most issuers: no fee', 'Second most common when charged: 1–2%', 'Investors see this fee at checkout before completing their investment'],
        recommendation: 'Skip this unless you have a specific cost to recover — it\'s visible to investors and can affect conversion.',
      };

      case 'perks': {
        const activePerkType = perks[perks.length - 1]?.type;
        if (activePerkType === 'time') return {
          title: 'Time-based perk',
          points: ['Second most popular perk type', 'Most issuers set a 2-week early-bird window', 'Effective for driving early momentum in the first days of launch'],
          recommendation: 'Keep the window short — 7 to 14 days. Longer windows reduce urgency.',
        };
        if (activePerkType === 'volume') return {
          title: 'Volume-based perk',
          points: ['The most popular perk type', 'Most issuers set the minimum at $1,000–$2,500', 'Encourages investors to commit a larger amount in one go'],
          recommendation: 'Set the minimum just above your base minimum investment to nudge up average ticket size.',
        };
        if (activePerkType === 'loyalty') return {
          title: 'Loyalty perk',
          points: ['Most common among issuers doing a re-raise', 'Most issuers target: all existing investors', '"Existing investors" is the most common qualifier'],
          recommendation: 'A strong signal to prior investors that they are valued — helps seed early momentum.',
        };
        if (activePerkType === 'free_shares') return {
          title: 'Free shares',
          points: ['Popular with issuers who want to avoid price discounts', 'Most issuers grant 5–15 free shares per qualifying investor', 'Requires a Form C disclosure about issuance timing'],
          recommendation: 'Effective when your share price is low enough that free shares feel meaningful.',
        };
        if (activePerkType === 'free_shares_codes') return {
          title: 'Promo codes',
          points: ['Best suited to targeted outreach — not broad campaigns', 'Most issuers set max usage to 1 per code', 'Works well for newsletter subscribers or event attendees'],
          recommendation: 'Have a specific list in mind before setting this up — codes sent cold rarely convert.',
        };
        return {
          title: 'Investor perks',
          points: ['Most issuers choose: Volume-based as their first perk', 'Second most common: Time-based early-bird window', 'Most issuers who add perks use just one'],
          recommendation: 'Start with volume-based — it\'s the safest compliance-wise and simplest to configure.',
        };
      }

      default: return null;
    }
  })();
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Configure your deal</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Offering setup</p>
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="mb-6 rounded-xl border border-gray-200 bg-gray-50/60 px-5 py-4">
        <p class="text-xs text-gray-500 leading-relaxed">
          These details configure your investor-facing offering page, set the terms disclosed in your Form C filing, and determine which compliance rules apply to your raise.
        </p>
      </div>

      <div class="space-y-5">

        <!-- ── Deal type (read-only) ──────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Deal type</label>
          </div>
          <div class="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5">
            <span class="text-sm text-gray-900 font-medium">Regulation Crowdfunding (Reg CF)</span>
          </div>
          <p class="mt-1.5 text-xs text-gray-400">Need a different structure? <a href="mailto:sales@dealmaker.tech" class="text-indigo-500 hover:text-indigo-700">Contact sales.</a></p>
        </div>

        <!-- ── Offering title ───────────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Offering title</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The name shown on your investor-facing portal and in regulatory filings. Keep it clear and descriptive — e.g. "Acme Corp Reg CF 2026".
              </div>
            </div>
          </div>
          <TextInput bind:value={offeringTitle} placeholder="e.g. Acme Corp Reg CF 2026" />
        </div>

        <!-- ── Security type ──────────────────────────────────────────────── -->
        <div on:mouseenter={() => startHover('securityType')} on:mouseleave={endHover}>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Security type</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The type of investment instrument you're offering. This determines how investors participate in your company's growth and affects your Form C filings.
              </div>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            {#each securityTypes as opt}
              <div class="group/chip relative">
                <button
                  on:click={() => (securityType = opt.label)}
                  class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                    {securityType === opt.label
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                >{opt.label}</button>
                <div class="invisible group-hover/chip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                  {opt.tooltip}
                </div>
              </div>
            {/each}
          </div>
        </div>

        <!-- ── Security price ───────────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Security price</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The price per share or unit of your security. This is disclosed to investors and used to calculate ownership percentages.
              </div>
            </div>
          </div>
          <BaseInput type="text" placeholder="0" value={securityPriceFormatted} on:input={onSecurityPriceInput}>
            <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
          </BaseInput>
        </div>

        <!-- ── Raise amounts ─────────────────────────────────────────────────── -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <div class="mb-1.5 flex items-center gap-1.5">
              <label class="text-sm font-medium text-gray-700">Target raise amount</label>
              <div class="group/tip relative">
                <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                  The amount you're aiming to raise. Shown publicly on your campaign page. Does not need to be an exact number.
                </div>
              </div>
            </div>
            <BaseInput type="text" placeholder="0" value={targetRaiseFormatted} on:input={onTargetRaiseInput}>
              <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
            </BaseInput>
          </div>
          <div>
            <div class="mb-1.5 flex items-center gap-1.5">
              <label class="text-sm font-medium text-gray-700">
                Minimum raise amount
                <span class="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-600">Required</span>
              </label>
              <div class="group/tip relative">
                <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                  Required for Reg CF. The floor below which your deal cannot close. If this amount isn't reached, all investor funds are returned.
                </div>
              </div>
            </div>
            <BaseInput type="text" placeholder="0" value={minimumRaiseFormatted} on:input={onMinimumRaiseInput}>
              <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
            </BaseInput>
          </div>
        </div>

        <!-- ── Minimum investment per investor (simpleFields) ──────────────── -->
        {#each simpleFields as field}
          <div on:mouseenter={() => startHover('minInvestment')} on:mouseleave={endHover}>
            <div class="mb-1.5 flex items-center gap-1.5">
              <label class="text-sm font-medium text-gray-700">{field.label}</label>
              <div class="group/tip relative">
                <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                  {field.tooltip}
                </div>
              </div>
              {#if field.source}
                <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">{field.source}</span>
              {/if}
            </div>
            <TextInput value={field.value} placeholder={field.label === 'Minimum investment per investor' ? 'e.g. 500' : ''} />
          </div>
        {/each}

        <!-- ── Maximum investment per investor ──────────────────────────────── -->
        <div on:mouseenter={() => startHover('maxInvestment')} on:mouseleave={endHover}>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">
              Maximum investment per investor
              <span class="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">Optional</span>
            </label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Cap the amount any single investor can contribute. Reg CF limits this to $500,000. Leave blank to apply no cap below the regulatory limit.
              </div>
            </div>
          </div>
          <BaseInput type="text" placeholder="No cap" value={maximumInvestmentFormatted} on:input={onMaximumInvestmentInput}>
            <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
          </BaseInput>
        </div>

        <!-- ── Signing officer ───────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Signing officer</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The person authorized to sign offering documents on behalf of your company — usually the CEO or a director.
              </div>
            </div>
          </div>

          <div class="relative">
            <button
              type="button"
              on:click={() => { officerDropdownOpen = !officerDropdownOpen; addingNewOfficer = false; }}
              class="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left transition-colors hover:border-gray-300 {officerDropdownOpen ? 'border-indigo-300 ring-1 ring-indigo-200' : ''}"
            >
              {#if signingOfficer}
                <div>
                  <span class="text-sm text-gray-900">{signingOfficer.name}</span>
                  <span class="ml-2 text-xs text-gray-400">{signingOfficer.role}</span>
                </div>
              {:else}
                <span class="text-sm text-gray-400">Select a team member…</span>
              {/if}
              <span class="material-symbols-outlined text-sm text-gray-400">{officerDropdownOpen ? 'expand_less' : 'expand_more'}</span>
            </button>

            {#if officerDropdownOpen}
              <div class="absolute z-20 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-lg">
                {#each teamMembers as member}
                  <button
                    type="button"
                    on:click={() => selectOfficer(member)}
                    class="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-gray-50 first:rounded-t-xl {signingOfficer?.name === member.name ? 'bg-indigo-50/60' : ''}"
                  >
                    <span class="text-sm text-gray-900">{member.name}</span>
                    <div class="flex items-center gap-1.5">
                      <span class="text-xs text-gray-400">{member.role}</span>
                      {#if signingOfficer?.name === member.name}
                        <span class="material-symbols-outlined text-sm text-indigo-500">check</span>
                      {/if}
                    </div>
                  </button>
                {/each}

                <div class="border-t border-gray-100">
                  {#if addingNewOfficer}
                    <div class="space-y-2 p-3">
                      <TextInput bind:value={newOfficerName} placeholder="Full name" />
                      <TextInput bind:value={newOfficerRole} placeholder="Role (e.g. CEO, Director)" />
                      <TextInput bind:value={newOfficerEmail} placeholder="Email address (optional)" />
                      <div class="flex gap-2 pt-1">
                        <button
                          type="button"
                          on:click={confirmNewOfficer}
                          class="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                          disabled={!newOfficerName.trim()}
                        >Add person</button>
                        <button
                          type="button"
                          on:click={() => (addingNewOfficer = false)}
                          class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-gray-300"
                        >Cancel</button>
                      </div>
                    </div>
                  {:else}
                    <button
                      type="button"
                      on:click={() => (addingNewOfficer = true)}
                      class="flex w-full items-center gap-2 rounded-b-xl px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
                    >
                      <span class="material-symbols-outlined text-sm text-indigo-400">person_add</span>
                      <span class="text-sm text-indigo-500">Add new person…</span>
                    </button>
                  {/if}
                </div>
              </div>
            {/if}
          </div>
        </div>

        <!-- ── Investor IR contact ────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Investor relations contact</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The person who handles investor questions during your raise. Their email is shown publicly on your campaign page.
              </div>
            </div>
          </div>

          <div class="relative">
            <button
              type="button"
              on:click={() => { irDropdownOpen = !irDropdownOpen; addingNewIr = false; }}
              class="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left transition-colors hover:border-gray-300 {irDropdownOpen ? 'border-indigo-300 ring-1 ring-indigo-200' : ''}"
            >
              {#if irContact}
                <div>
                  <span class="text-sm text-gray-900">{irContact.name}</span>
                  <span class="ml-2 text-xs text-gray-400">{irContact.role}</span>
                </div>
              {:else}
                <span class="text-sm text-gray-400">Select a team member…</span>
              {/if}
              <span class="material-symbols-outlined text-sm text-gray-400">{irDropdownOpen ? 'expand_less' : 'expand_more'}</span>
            </button>

            {#if irDropdownOpen}
              <div class="absolute z-20 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-lg">
                {#each teamMembers as member}
                  <button
                    type="button"
                    on:click={() => { irContact = member; irDropdownOpen = false; addingNewIr = false; }}
                    class="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-gray-50 first:rounded-t-xl {irContact?.name === member.name ? 'bg-indigo-50/60' : ''}"
                  >
                    <span class="text-sm text-gray-900">{member.name}</span>
                    <div class="flex items-center gap-1.5">
                      <span class="text-xs text-gray-400">{member.role}</span>
                      {#if irContact?.name === member.name}
                        <span class="material-symbols-outlined text-sm text-indigo-500">check</span>
                      {/if}
                    </div>
                  </button>
                {/each}

                <div class="border-t border-gray-100">
                  {#if addingNewIr}
                    <div class="space-y-2 p-3">
                      <TextInput bind:value={newIrName} placeholder="Full name" />
                      <TextInput bind:value={newIrRole} placeholder="Role (e.g. CEO, Director)" />
                      <TextInput bind:value={newIrEmail} placeholder="Email address (optional)" />
                      <div class="flex gap-2 pt-1">
                        <button
                          type="button"
                          on:click={confirmNewIr}
                          class="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                          disabled={!newIrName.trim()}
                        >Add person</button>
                        <button
                          type="button"
                          on:click={() => (addingNewIr = false)}
                          class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-gray-300"
                        >Cancel</button>
                      </div>
                    </div>
                  {:else}
                    <button
                      type="button"
                      on:click={() => (addingNewIr = true)}
                      class="flex w-full items-center gap-2 rounded-b-xl px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
                    >
                      <span class="material-symbols-outlined text-sm text-indigo-400">person_add</span>
                      <span class="text-sm text-indigo-500">Add new person…</span>
                    </button>
                  {/if}
                </div>
              </div>
            {/if}
          </div>
        </div>

        <!-- ── Investor jurisdiction ──────────────────────────────────────── -->
        <div on:mouseenter={() => startHover('jurisdiction')} on:mouseleave={endHover}>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Investor jurisdiction</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Defines who can invest in your offering. Each jurisdiction has different accreditation rules and regulatory requirements. This varies by offering type (Reg CF, Reg A, Reg D).
              </div>
            </div>
          </div>
          <div class="space-y-2">
            {#each [
              {key: 'us',   label: 'US accredited & unaccredited investors',            selected: usSelected,   toggle: () => (usSelected = !usSelected)},
              {key: 'ca',   label: 'Canadian accredited investors',                     selected: caSelected,   toggle: () => (caSelected = !caSelected)},
              {key: 'intl', label: 'International accredited & unaccredited investors',  selected: intlSelected, toggle: () => (intlSelected = !intlSelected)},
            ] as opt}
              <button
                on:click={opt.toggle}
                class="flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors
                  {opt.selected ? 'border-indigo-200 bg-indigo-50/60' : 'border-gray-100 bg-white hover:bg-gray-50'}"
              >
                <div class="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border
                  {opt.selected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300 bg-white'}">
                  {#if opt.selected}
                    <span class="material-symbols-outlined text-[10px] font-bold text-white">check</span>
                  {/if}
                </div>
                <span class="text-sm {opt.selected ? 'text-indigo-700' : 'text-gray-700'}">{opt.label}</span>
              </button>
            {/each}
          </div>
        </div>

        <!-- ── Ancillary fee ──────────────────────────────────────────────── -->
        <div on:mouseenter={() => startHover('ancillaryFee')} on:mouseleave={endHover}>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">
              Ancillary fee
              <span class="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">Optional</span>
            </label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                An additional fee charged to investors on top of the standard platform fee. Leave blank if you're not charging one.
              </div>
            </div>
          </div>
          <TextInput value="" placeholder="0" />
        </div>

        <!-- ── Pre-money valuation ────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">
              Pre-money valuation
              {#if valuationRequired}
                <span class="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-600">Required</span>
              {:else}
                <span class="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">Optional</span>
              {/if}
            </label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Your company's estimated value at the time of this raise. Used to calculate investor ownership and set conversion terms.
              </div>
            </div>
          </div>
          <BaseInput type="text" placeholder="0" value={valuationFormatted} on:input={onValuationInput}>
            <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
          </BaseInput>
        </div>

        <!-- ── Investor perks ─────────────────────────────────────────────── -->
        <div on:mouseenter={() => startHover('perks')} on:mouseleave={endHover}>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Investor perks</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Optional incentives to encourage investment. Perks must comply with SEC rules and are disclosed in your Form C. Up to 2 perks; loyalty-type perks are mutually exclusive.
              </div>
            </div>
          </div>

          <!-- Yes/No toggle -->
          <div class="mb-4 flex gap-3">
            <button
              on:click={() => { perksConsidered = false; perks = []; }}
              class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                {!perksConsidered ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
            >No</button>
            <button
              on:click={() => { perksConsidered = true; if (perks.length === 0) addPerk(); }}
              class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                {perksConsidered ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
            >Yes</button>
          </div>

          {#if perksConsidered}
            <div class="space-y-4">
              {#each perks as perk (perk.id)}
                {@const perkIdx = perks.indexOf(perk)}
                <div class="space-y-4 rounded-xl border border-gray-200 bg-gray-50/40 p-4">

                  <!-- Perk header -->
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">Perk {perkIdx + 1}</span>
                    <button on:click={() => removePerk(perk.id)} class="text-gray-300 transition-colors hover:text-red-400">
                      <span class="material-symbols-outlined text-base leading-none">close</span>
                    </button>
                  </div>

                  <!-- Perk name -->
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Perk name</label>
                    <TextInput bind:value={perk.name} placeholder="e.g. Early Bird Bonus" />
                  </div>

                  <!-- Perk type selector -->
                  <div>
                    <label class="mb-2 block text-xs font-medium text-gray-600">Perk type</label>
                    <div class="grid grid-cols-3 gap-2">
                      {#each perkTypeOptions as opt}
                        {@const isLoyaltyBlocked = opt.loyaltyExclusive && hasLoyaltyPerk && perk.type !== opt.type}
                        <button
                          on:click={() => { if (!isLoyaltyBlocked) { setPerkType(perk, opt.type); openGuidance('perks'); } }}
                          disabled={isLoyaltyBlocked}
                          class="relative flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-colors
                            {perk.type === opt.type
                              ? 'border-indigo-300 bg-indigo-50'
                              : isLoyaltyBlocked
                                ? 'cursor-not-allowed border-gray-100 bg-gray-50 opacity-40'
                                : 'border-gray-200 bg-white hover:border-gray-300'}"
                        >
                          <div class="flex w-full items-center justify-between">
                            <span class="material-symbols-outlined text-base {perk.type === opt.type ? 'text-indigo-500' : 'text-gray-400'}">{opt.icon}</span>
                            {#if perk.type === opt.type}
                              <span class="material-symbols-outlined text-sm text-indigo-500">check_circle</span>
                            {/if}
                          </div>
                          <span class="text-xs font-semibold {perk.type === opt.type ? 'text-indigo-700' : 'text-gray-700'}">{opt.label}</span>
                          <span class="text-[10px] leading-relaxed {perk.type === opt.type ? 'text-indigo-500' : 'text-gray-400'}">{opt.description}</span>
                        </button>
                      {/each}
                    </div>
                    {#if hasLoyaltyPerk && perk.type !== null && !LOYALTY_TYPES.includes(perk.type)}
                      <p class="mt-1.5 text-xs text-amber-600">Loyalty, free shares, and promo code perks are mutually exclusive — only one can be active at a time.</p>
                    {/if}
                  </div>

                  {#if perk.type}
                    <!-- ── Time-based ── -->
                    {#if perk.type === 'time'}
                      <div class="rounded-lg border border-amber-200 bg-amber-50/60 px-3 py-2 text-xs leading-relaxed text-amber-800">
                        <span class="font-semibold">Reg CF compliance note:</span> Time-based perks must have a clear start and end date. Open-ended perks that create discriminatory pricing are not permitted under 17 CFR §227.204.
                      </div>
                      <div class="grid grid-cols-3 gap-3">
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">Start date</label>
                          <TextInput bind:value={perk.startDate} placeholder="e.g. May 1, 2026" />
                        </div>
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">End date</label>
                          <TextInput bind:value={perk.endDate} placeholder="e.g. May 14, 2026" />
                        </div>
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">
                            Payment deadline
                            <span class="group/dl relative ml-0.5 inline-block align-middle">
                              <span class="material-symbols-outlined cursor-default text-xs text-gray-300">info</span>
                              <span class="invisible group-hover/dl:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 w-48 -translate-x-1/2 rounded-lg bg-gray-800 px-2.5 py-2 text-[10px] leading-relaxed text-white shadow-lg">
                                If an investor commits before the window closes but hasn't paid by this date, they lose the perk. Must be on or after the end date.
                              </span>
                            </span>
                          </label>
                          <TextInput bind:value={perk.fundedBy} placeholder="e.g. May 21, 2026" />
                        </div>
                      </div>

                    <!-- ── Volume-based ── -->
                    {:else if perk.type === 'volume'}
                      <div>
                        <label class="mb-1 block text-xs font-medium text-gray-600">Minimum investment to qualify</label>
                        <BaseInput type="text" placeholder="0" bind:value={perk.minimumAmount}>
                          <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
                        </BaseInput>
                      </div>

                    <!-- ── Loyalty ── -->
                    {:else if perk.type === 'loyalty'}
                      <div>
                        <label class="mb-2 block text-xs font-medium text-gray-600">Who qualifies?</label>
                        <div class="grid grid-cols-3 gap-2">
                          {#each loyaltyTypeOptions as opt}
                            <button
                              on:click={() => { perk.loyaltyType = opt.value; perks = [...perks]; }}
                              class="rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors
                                {perk.loyaltyType === opt.value
                                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}"
                            >{opt.label}</button>
                          {/each}
                        </div>
                      </div>

                    <!-- ── Free shares ── -->
                    {:else if perk.type === 'free_shares'}
                      <div class="grid grid-cols-2 gap-3">
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">Number of free shares</label>
                          <TextInput bind:value={perk.freeSharesCount} placeholder="e.g. 10" />
                        </div>
                        <div>
                          <label class="mb-2 block text-xs font-medium text-gray-600">Who qualifies?</label>
                          <div class="flex flex-col gap-2">
                            {#each loyaltyTypeOptions.filter((o) => o.value !== 'repeat') as opt}
                              <button
                                on:click={() => { perk.loyaltyType = opt.value; perks = [...perks]; }}
                                class="rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors
                                  {perk.loyaltyType === opt.value
                                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}"
                              >{opt.label}</button>
                            {/each}
                          </div>
                        </div>
                      </div>

                    <!-- ── Promo codes ── -->
                    {:else if perk.type === 'free_shares_codes'}
                      <div class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-500">
                        Each investor receives a unique code with your chosen suffix. Codes are emailed automatically on the date you set.
                      </div>
                      <div class="grid grid-cols-2 gap-3">
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">Code suffix</label>
                          <TextInput bind:value={perk.codePostfix} placeholder="e.g. ACME26" />
                          <p class="mt-1 text-[10px] text-gray-400">Each investor gets a unique prefix + this suffix.</p>
                        </div>
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">Max uses per code</label>
                          <TextInput bind:value={perk.maxUsage} placeholder="e.g. 1" />
                        </div>
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">Number of free shares</label>
                          <TextInput bind:value={perk.freeSharesCount} placeholder="e.g. 10" />
                        </div>
                        <div>
                          <label class="mb-1 block text-xs font-medium text-gray-600">Send codes via email on</label>
                          <TextInput bind:value={perk.codeActiveAt} placeholder="e.g. May 1, 2026" />
                        </div>
                      </div>
                      <div>
                        <label class="mb-2 block text-xs font-medium text-gray-600">Who receives codes?</label>
                        {#each freeSharesCodesLoyaltyOptions as opt}
                          <button
                            on:click={() => { perk.loyaltyType = opt.value; perks = [...perks]; }}
                            class="rounded-lg border px-3 py-2 text-xs font-medium transition-colors
                              {perk.loyaltyType === opt.value
                                ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}"
                          >{opt.label}</button>
                        {/each}
                      </div>
                    {/if}

                    <!-- ── Benefit (time / volume / loyalty only — not free shares types) ── -->
                    {#if perk.type !== 'free_shares' && perk.type !== 'free_shares_codes'}
                      <div>
                        <label class="mb-2 block text-xs font-medium text-gray-600">Benefit</label>
                        <div class="mb-3 flex gap-2">
                          <button
                            on:click={() => { perk.benefitType = 'bonus'; perks = [...perks]; }}
                            class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                              {perk.benefitType === 'bonus' ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                          >Bonus shares %</button>
                          <button
                            on:click={() => { perk.benefitType = 'merchandise'; perks = [...perks]; }}
                            class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                              {perk.benefitType === 'merchandise' ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                          >Merchandise / non-equity</button>
                        </div>
                        {#if perk.benefitType === 'bonus'}
                          <BaseInput type="text" placeholder="0" bind:value={perk.bonusPercentage}>
                            <span slot="suffix" class="flex items-center pr-3 text-sm text-gray-400">%</span>
                          </BaseInput>
                          <p class="mt-1.5 text-xs text-gray-400">1–500%. Investors receive this percentage more shares for the same investment amount — e.g. 10% bonus means 10 extra shares per 100 purchased.</p>
                        {:else}
                          <textarea
                            bind:value={perk.merchandiseDescription}
                            rows="3"
                            placeholder="✓ Acme Corp branded hoodie&#10;✓ Early access to product beta"
                            class="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 placeholder-gray-300 focus:border-indigo-300 focus:outline-none"
                          ></textarea>
                          <p class="mt-1.5 text-xs text-gray-400">Start each item with ✓ on a new line. This description appears verbatim in your Form C disclosure.</p>
                        {/if}
                      </div>
                    {/if}
                  {/if}
                </div>
              {/each}

              {#if canAddPerk}
                <button
                  on:click={addPerk}
                  class="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 py-3 text-xs font-medium text-gray-400 transition-colors hover:border-indigo-300 hover:text-indigo-500"
                >
                  <span class="material-symbols-outlined text-sm leading-none">add</span>
                  Add another perk
                </button>
              {:else}
                <p class="text-center text-xs text-gray-400">Maximum of 2 perks reached.</p>
              {/if}
            </div>
          {/if}
        </div>

        <div class="flex justify-between pt-2">
          <a href="/onboarding/new-customer/hub">
            <Button semantic="neutral" label="← Back" />
          </a>
          <Button semantic="brand" label="Complete" on:click={() => { offeringConfigComplete.set(true); goto('/onboarding/new-customer/hub'); }} />
        </div>

      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={5}
      screenTitle="Offering Setup: Configure Your Offering"
      {annotations}
      {painPoint}
    />
  {/if}

  {#if activeGuidanceField && guidanceContent}
    <GuidancePanel
      fieldKey={activeGuidanceField}
      title={guidanceContent.title}
      points={guidanceContent.points}
      recommendation={guidanceContent.recommendation}
      on:dismiss={() => (activeGuidanceField = null)}
    />
  {/if}
</div>
