<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, stripeConnectComplete} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {TextInput} from 'Catalyst/components/TextInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'Treasury / Stripe Connect setup timing', rank: 'N/A', theme: 1, complexity: 'Medium'},
  ];
  const painPoint =
    'Stripe Connect setup currently surfaces as a pre-launch task in the final days before go-live, creating a last-minute blocker; micro-deposit verification involves 4+ manual touchpoints with ~50% of issuers experiencing issues.';

  // PROTOTYPE ONLY
  let currentStep = 1;
  let bizType = 'C-Corp'; // PROTOTYPE ONLY — pre-populated from Articles of Incorporation
  let acctType = 'Checking';

  let steps = [
    {num: 1, label: 'Business verification', complete: false},
    {num: 2, label: 'Bank account', complete: false},
    {num: 3, label: 'Micro-deposit verification', complete: false},
  ];

  // Stripe verification animation
  type VerifyJob = {label: string; result: string; done: boolean; ms: number};
  let verifying = false;
  let verifyDone = false;
  let verifyJobs: VerifyJob[] = [];

  function submitVerification() {
    verifying = true;
    verifyDone = false;
    verifyJobs = [
      {label: 'Validating EIN against IRS records…',          result: 'EIN confirmed',                        done: false, ms: 900},
      {label: 'Matching business name to registration…',      result: 'Acme Corp — Delaware C-Corp confirmed', done: false, ms: 1800},
      {label: 'Verifying registered address…',                result: 'Address verified',                     done: false, ms: 2500},
      {label: 'Confirming signing officer identity…',         result: 'Jordan Lee — identity confirmed',      done: false, ms: 3400},
    ];
    verifyJobs.forEach((job, i) => {
      setTimeout(() => {
        verifyJobs[i].done = true;
        verifyJobs = [...verifyJobs];
        if (verifyJobs.every((j) => j.done)) verifyDone = true;
      }, job.ms);
    });
  }

  function advanceToStep2() {
    verifying = false;
    currentStep = 2;
    steps[0].complete = true;
    steps = [...steps];
  }

  // Confetti — deposit success
  // PROTOTYPE ONLY
  type Shape = 'square' | 'circle';
  type Particle = {tx: number; ty: number; r: number; color: string; size: number; shape: Shape; delay: number};
  const particles: Particle[] = [
    {tx:  -90, ty:  -70, r:  200, color: '#10b981', size: 7, shape: 'square', delay:   0},
    {tx:  100, ty:  -60, r: -160, color: '#6366f1', size: 5, shape: 'circle', delay:  40},
    {tx:  -50, ty: -110, r:  280, color: '#f59e0b', size: 6, shape: 'square', delay:  80},
    {tx:   70, ty: -100, r: -120, color: '#10b981', size: 4, shape: 'circle', delay:  20},
    {tx: -120, ty:  -20, r:  150, color: '#8b5cf6', size: 5, shape: 'square', delay:  60},
    {tx:  130, ty:  -15, r: -200, color: '#6366f1', size: 7, shape: 'circle', delay: 100},
    {tx:  -30, ty: -130, r:  240, color: '#f59e0b', size: 4, shape: 'square', delay: 130},
    {tx:   50, ty: -120, r: -150, color: '#10b981', size: 6, shape: 'circle', delay:  70},
    {tx: -140, ty:   30, r:  180, color: '#6366f1', size: 5, shape: 'square', delay:  30},
    {tx:  150, ty:   35, r: -100, color: '#8b5cf6', size: 6, shape: 'circle', delay: 110},
    {tx:  -80, ty:   80, r:  130, color: '#f59e0b', size: 4, shape: 'square', delay:  90},
    {tx:   90, ty:   70, r: -220, color: '#10b981', size: 7, shape: 'circle', delay:  50},
    {tx:  -20, ty:  130, r:  170, color: '#6366f1', size: 5, shape: 'square', delay: 140},
    {tx:   30, ty:  120, r:  -90, color: '#8b5cf6', size: 4, shape: 'circle', delay:  15},
    {tx: -160, ty:  -40, r:  210, color: '#f59e0b', size: 6, shape: 'square', delay:  75},
  ];

  // Deposit verification animation
  type DepositJob = {label: string; result: string; done: boolean; ms: number};
  let verifyingDeposits = false;
  let depositsDone = false;
  let depositJobs: DepositJob[] = [];

  function verifyDeposits() {
    verifyingDeposits = true;
    depositsDone = false;
    depositJobs = [
      {label: 'Checking deposit amounts against Stripe records…', result: 'Amounts matched',             done: false, ms: 900},
      {label: 'Confirming account ownership…',                    result: 'Acme Corp — account owner confirmed', done: false, ms: 1800},
      {label: 'Activating payout account…',                      result: 'Payout account active',      done: false, ms: 2700},
    ];
    depositJobs.forEach((job, i) => {
      setTimeout(() => {
        depositJobs[i].done = true;
        depositJobs = [...depositJobs];
        if (depositJobs.every((j) => j.done)) {
          depositsDone = true;
          steps[2].complete = true;
          steps = [...steps];
          stripeConnectComplete.set(true);
        }
      }, job.ms);
    });
  }
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <a
        href="/onboarding/new-customer/hub"
        class="mb-2 flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors w-fit"
      >
        <span class="material-symbols-outlined text-sm leading-none">arrow_back</span>
        Onboarding Hub
      </a>
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Set up your payout account</h1>
          <p class="mt-0.5 text-xs text-gray-500">This is how investor funds get into your bank account.</p>
        </div>
      </div>

      <!-- Step progress -->
      <div class="mt-4 flex items-center gap-0">
        {#each steps as step, i}
          <div class="flex items-center {i < steps.length - 1 ? 'flex-1' : ''}">
            <div class="flex flex-shrink-0 flex-col items-center">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold
                {step.complete
                  ? 'bg-green-500 text-white'
                  : step.num === currentStep
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-400'}"
              >
                {#if step.complete}
                  <span class="material-symbols-outlined text-base">check</span>
                {:else}
                  {step.num}
                {/if}
              </div>
              <span
                class="mt-1 text-[10px] font-medium whitespace-nowrap {step.num === currentStep
                  ? 'text-indigo-700'
                  : step.complete
                    ? 'text-green-600'
                    : 'text-gray-400'}">{step.label}</span
              >
            </div>
            {#if i < steps.length - 1}
              <div class="mx-2 h-0.5 flex-1 mb-4 relative bg-gray-200 overflow-hidden">
                <div class="absolute inset-y-0 left-0 bg-green-400 transition-all duration-500 ease-in-out {step.complete ? 'w-full' : 'w-0'}"></div>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <div class="p-8">
      <div class="mx-auto max-w-xl space-y-6">
        {#if currentStep === 1 && !verifying}
          <!-- Step 1: Business verification -->
          <p class="text-sm text-gray-600">
            Stripe needs to verify your business and the person authorized to sign on its behalf before it can move funds on your behalf.
          </p>

          <div class="space-y-5">
            <p class="text-xs font-semibold uppercase tracking-widest text-gray-400">Business details</p>

            <!-- Legal business name -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Legal business name</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    Your company's full legal name exactly as it appears on your incorporation documents. Find it on your Articles of Incorporation or your state business registration.
                  </div>
                </div>
                <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Intake — HubSpot CRM</span>
              </div>
              <TextInput value="Acme Corp" />
            </div>

            <!-- Business type -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Business type</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    Your legal entity structure. This is stated on your Articles of Incorporation — if you're not sure, check with your lawyer or look at your state business registration.
                  </div>
                </div>
                <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Articles of Incorporation</span>
              </div>
              <div class="flex flex-wrap gap-2">
                {#each ['LLC', 'C-Corp', 'S-Corp', 'Sole proprietor', 'Partnership'] as t}
                  <button
                    on:click={() => (bizType = t)}
                    class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                      {bizType === t
                        ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                  >{t}</button>
                {/each}
              </div>
            </div>

            <!-- EIN -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">EIN / Tax ID</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    Your 9-digit Employer Identification Number assigned by the IRS — formatted XX-XXXXXXX. Find it on your IRS EIN confirmation letter (CP 575), prior tax returns, or ask your accountant.
                  </div>
                </div>
              </div>
              <TextInput placeholder="XX-XXXXXXX" />
            </div>

            <!-- State of incorporation + website side by side -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <div class="mb-1.5 flex items-center gap-1.5">
                  <label class="text-sm font-medium text-gray-700">State of incorporation</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      The US state where your company was legally formed. Find it on your Articles of Incorporation or your state's business registry.
                    </div>
                  </div>
                  <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Intake</span>
                </div>
                <TextInput value="Delaware" />
              </div>
              <div>
                <div class="mb-1.5 flex items-center gap-1.5">
                  <label class="text-sm font-medium text-gray-700">Business website</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      Your company's public-facing website. Stripe uses this to verify your business identity and confirm your online presence.
                    </div>
                  </div>
                  <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Intake</span>
                </div>
                <TextInput value="https://acmecorp.com" />
              </div>
            </div>

            <!-- Business address -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Registered business address</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    The official address on file with your state — often your registered agent's address. Find it on your Articles of Incorporation or your state business registration.
                  </div>
                </div>
                <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Articles of Incorporation</span>
              </div>
              <div class="space-y-3">
                <TextInput value="251 Little Falls Drive" />
                <div class="grid grid-cols-3 gap-3">
                  <TextInput value="Wilmington" />
                  <TextInput value="DE" />
                  <TextInput value="19808" />
                </div>
              </div>
            </div>

            <!-- Phone -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Business phone number</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    A phone number Stripe can use to reach your business if there's an issue with your account. Your main office or front-desk number works — it doesn't need to be the signing officer's personal number.
                  </div>
                </div>
                <span class="ml-auto inline-flex items-center gap-0.5 rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Company website <span class="opacity-60">?</span></span>
              </div>
              <TextInput value="+1 (302) 555-0192" />
            </div>
          </div>

          <div class="space-y-5 pt-2">
            <p class="text-xs font-semibold uppercase tracking-widest text-gray-400">Signing officer / beneficial owner</p>

            <!-- Signing officer name -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Full legal name</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    The full legal name of the person authorized to sign on behalf of the company — typically the CEO or a director. Must match their government-issued ID.
                  </div>
                </div>
                <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Intake — AI lookup</span>
              </div>
              <TextInput value="Jordan Lee" />
            </div>

            <!-- DOB + SSN side by side -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <div class="mb-1.5 flex items-center gap-1.5">
                  <label class="text-sm font-medium text-gray-700">Date of birth</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-3/4 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      The signing officer's date of birth. Required by Stripe to verify their identity under US financial regulations (KYC). Find it on their government-issued ID.
                    </div>
                  </div>
                </div>
                <TextInput placeholder="MM / DD / YYYY" />
              </div>
              <div>
                <div class="mb-1.5 flex items-center gap-1.5">
                  <label class="text-sm font-medium text-gray-700">Last 4 digits of SSN</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-3/4 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      The last 4 digits of the signing officer's Social Security Number. Used by Stripe to confirm identity — not stored by DealMaker. For non-US citizens, a passport number may be accepted instead.
                    </div>
                  </div>
                </div>
                <TextInput placeholder="XXXX" />
              </div>
            </div>

            <!-- Home address -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Home address</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    The signing officer's personal residential address — not the business address. Required by Stripe for identity verification. Must match what's on their government-issued ID.
                  </div>
                </div>
              </div>
              <div class="space-y-3">
                <TextInput placeholder="Street address" />
                <div class="grid grid-cols-3 gap-3">
                  <TextInput placeholder="City" />
                  <TextInput placeholder="State" />
                  <TextInput placeholder="ZIP" />
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <Button semantic="brand" label="Submit for verification →" on:click={submitVerification} />
          </div>
        {:else if verifying}
          <!-- Stripe verification in progress -->
          <div class="flex flex-col items-center gap-4 py-8 text-center">
            {#if verifyDone}
              <span class="material-symbols-outlined text-4xl text-green-500">check_circle</span>
              <div>
                <h2 class="text-base font-semibold text-gray-900">Business verified</h2>
                <p class="mt-1 text-sm text-gray-500">You can now connect your bank account.</p>
              </div>
              <Button semantic="brand" label="Connect bank account →" on:click={advanceToStep2} />
            {:else}
              <div class="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
              <div>
                <h2 class="text-base font-semibold text-gray-900">Verifying your details…</h2>
                <p class="mt-1 text-sm text-gray-500">Stripe is checking your information. This usually takes a few seconds.</p>
              </div>
            {/if}
          </div>
        {:else if currentStep === 2}
          <!-- Step 2: Bank account -->
          <p class="text-sm text-gray-600">
            Connect the bank account where investor funds will be paid out after your offering
            closes.
          </p>

          <div class="space-y-4">
            <!-- Account holder name -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Account holder name</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    The legal name on the bank account — must match exactly as it appears on your bank statement. For a business account this is typically your company's legal name.
                  </div>
                </div>
              </div>
              <TextInput value="Acme Corp" />
            </div>

            <!-- Routing + Account number -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <div class="mb-1.5 flex items-center gap-1.5">
                  <label class="text-sm font-medium text-gray-700">Routing number</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      Your bank's 9-digit ABA routing number — identifies which bank the account belongs to. Find it on a cheque (bottom-left number) or in your online banking portal.
                    </div>
                  </div>
                </div>
                <TextInput placeholder="9-digit ABA number" />
              </div>
              <div>
                <div class="mb-1.5 flex items-center gap-1.5">
                  <label class="text-sm font-medium text-gray-700">Account number</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-3/4 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      Your bank account number — typically 8–12 digits. Find it on a cheque (the number after the routing number) or in your online banking portal.
                    </div>
                  </div>
                </div>
                <TextInput placeholder="Account number" />
              </div>
            </div>

            <!-- Account type -->
            <div>
              <div class="mb-1.5 flex items-center gap-1.5">
                <label class="text-sm font-medium text-gray-700">Account type</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    Whether the account is a chequing or savings account. Most businesses use a chequing account for operating funds — check your bank statement if you're unsure.
                  </div>
                </div>
              </div>
              <div class="flex gap-3">
                {#each ['Checking', 'Savings'] as t}
                  <button
                    on:click={() => (acctType = t)}
                    class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                      {acctType === t
                        ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                  >{t}</button>
                {/each}
              </div>
            </div>
          </div>

          <div
            class="rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs leading-relaxed text-blue-700"
          >
            <strong>Next:</strong> After connecting your account, Stripe will send two small deposits
            (each under $1) within 1–2 business days. Return here to confirm the amounts to complete
            verification.
          </div>

          <div class="flex justify-end gap-3">
            <Button semantic="neutral" label="← Back" on:click={() => { currentStep = 1; steps[0].complete = false; steps = [...steps]; }} />
            <Button semantic="brand" label="Connect bank account →" on:click={() => { currentStep = 3; steps[1].complete = true; steps = [...steps]; }} />
          </div>
        {:else if currentStep === 3}
          <!-- Step 3: Micro-deposit verification -->
          {#if verifyingDeposits}
            <!-- Deposit verification in progress / success -->
            <div class="flex flex-col items-center gap-4 py-8 text-center">
              {#if depositsDone}
                <div class="relative flex items-center justify-center">
                  <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
                    {#each particles as p}
                      <div
                        class="confetti-particle {p.shape === 'circle' ? 'rounded-full' : 'rounded-sm'}"
                        style="width:{p.size}px;height:{p.size}px;background-color:{p.color};--tx:{p.tx}px;--ty:{p.ty}px;--r:{p.r}deg;animation-delay:{p.delay}ms;"
                      ></div>
                    {/each}
                  </div>
                  <span class="material-symbols-outlined text-5xl text-green-500">check_circle</span>
                </div>
                <div>
                  <h2 class="text-lg font-semibold text-gray-900">Payout account verified</h2>
                  <p class="mt-1 text-sm text-gray-500">Your Stripe Connect account is active. Investor funds will be paid out to your Acme Corp checking account after your offering closes.</p>
                </div>
<a
                  href="/onboarding/new-customer/hub"
                  class="mt-2 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  Return to Onboarding Hub
                </a>
              {:else}
                <div class="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
                <div>
                  <h2 class="text-base font-semibold text-gray-900">Verifying deposits…</h2>
                  <p class="mt-1 text-sm text-gray-500">Confirming the amounts against Stripe's records.</p>
                </div>
              {/if}
            </div>
          {:else}
            <SectionNotice
              semantic="info"
              title="Micro-deposits sent to your account"
              message="Stripe sent two small deposits to your Acme Corp checking account. Check your bank statement and enter the amounts below to complete verification."
            />

            <div class="rounded-xl border border-gray-200 bg-gray-50 p-5 space-y-4">
              <p class="text-sm font-medium text-gray-700">
                Stripe sent two deposits on <strong>April 8, 2026</strong>. Enter the exact amounts:
              </p>
              <div class="grid grid-cols-2 gap-4">
                <TextInput label="First deposit amount" placeholder="$0.XX" />
                <TextInput label="Second deposit amount" placeholder="$0.XX" />
              </div>
              <p class="text-xs text-gray-500">
                Deposits typically appear within 1–2 business days. If you don't see them, check your
                bank's pending transactions.
              </p>
            </div>

            <!-- Reminder set confirmation -->
            <div
              class="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-xs text-green-700"
            >
              <span class="material-symbols-outlined text-base text-green-500">notifications_active</span>
              <span>Reminder set for April 10 — we'll prompt you to return and confirm the deposits.</span>
            </div>

            <div class="flex justify-end gap-3">
              <Button semantic="neutral" label="I'll do this later" />
              <Button semantic="brand" label="Verify deposits" on:click={verifyDeposits} />
            </div>
          {/if}
        {/if}
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={8}
      screenTitle="Treasury / Stripe Connect Early Setup"
      {annotations}
      {painPoint}
    />
  {/if}
</div>

<style>
  @keyframes confetti-burst {
    0%   { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
    70%  { opacity: 0.85; }
    100% { transform: translate(var(--tx), var(--ty)) rotate(var(--r)) scale(0.3); opacity: 0; }
  }

  .confetti-particle {
    position: absolute;
    animation: confetti-burst 2.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }
</style>
