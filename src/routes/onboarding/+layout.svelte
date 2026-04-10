<script lang="ts">
  import {page} from '$app/stores';
  import {annotationsVisible, showCompanySpotlight} from './prototypeStore';

  let screenPickerOpen = false;

  $: isWelcome = $page.url.pathname === '/onboarding/new-customer/welcome';

  // PROTOTYPE ONLY — master screen list matching PROTOTYPE_BRIEF.md
  const screenGroups = [
    {
      label: 'New Customer Intake',
      screens: [
        {num: 1,  label: 'Welcome',                               path: '/onboarding/new-customer/welcome'},
        {num: 2,  label: 'Seed Inputs + AI Kickoff',              path: '/onboarding/new-customer/get-started'},
        {num: 3,  label: 'Company Details',                       path: '/onboarding/new-customer/company-details'},
        {num: 4,  label: 'Document Uploads + Extraction',         path: '/onboarding/new-customer/documents'},
        {num: 5,  label: 'Offering Structure',                    path: '/onboarding/new-customer/offering'},
        {num: 6,  label: 'Onboarding Hub',                        path: '/onboarding/new-customer/hub'},
      ],
    },
    {
      label: 'Post-Intake',
      screens: [
        {num: 7,  label: 'Onboarding Launchpad',                  path: '/onboarding/new-customer/launchpad'},
        {num: 8,  label: 'Treasury / Stripe Connect',             path: '/onboarding/new-customer/payment'},
        {num: 9,  label: 'Due Diligence + BD Review',             path: '/onboarding/new-customer/due-diligence'},
        {num: 10, label: 'Simplified BIP Form',                   path: '/onboarding/new-customer/bip'},
        {num: 11, label: 'Form C Builder with AI Draft',          path: '/onboarding/new-customer/form-c'},
        {num: 12, label: 'Pre-launch QA / Test-live Mode',        path: '/onboarding/new-customer/pre-launch'},
        {num: 13, label: 'Creative & Strategy',                   path: '/onboarding/new-customer/creative-strategy'},
      ],
    },
    {
      label: 'Company Profile',
      screens: [
        {num: 13, label: 'Company Profile (Canonical Record)',    path: '/onboarding/company-profile'},
      ],
    },
    {
      label: 'Re-raise',
      screens: [
        {num: 14, label: 'Re-raise Launchpad',                    path: '/onboarding/re-raise/14'},
        {num: 15, label: 'Re-raise Intake — Change Detection',    path: '/onboarding/re-raise/15'},
      ],
    },
    {
      label: 'IM',
      screens: [
        {num: 16, label: 'IM Dashboard',                          path: '/onboarding/im/16'},
        {num: 17, label: 'AI-drafted Follow-up Email',            path: '/onboarding/im/17'},
      ],
    },
    {
      label: 'New Prototypes',
      screens: [
        {num: 0, label: 'Copilot Portal',                         path: '/copilot'},
      ],
    },
  ];

  function navigate(path: string) {
    screenPickerOpen = false;
    window.location.href = path;
  }
</script>

<div class="relative flex h-full flex-col overflow-hidden">
  <!-- ── Page slot ── -->
  <div class="flex-1 overflow-hidden">
    <slot />
  </div>

  <!-- ── Floating proto controls (hidden on welcome screen) ── -->
  {#if !isWelcome}
  <div class="pointer-events-none fixed bottom-6 right-6 flex flex-col items-end gap-2 {$showCompanySpotlight ? 'z-30' : 'z-40'}">
    <!-- Annotations toggle -->
    <button
      on:click={() => ($annotationsVisible = !$annotationsVisible)}
      class="pointer-events-auto flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium shadow-lg ring-1 transition-all {$annotationsVisible
        ? 'bg-amber-50 text-amber-700 ring-amber-300 hover:bg-amber-100'
        : 'bg-white text-gray-600 ring-gray-200 hover:bg-gray-50'}"
    >
      <span class="material-symbols-outlined text-sm leading-none">sticky_note_2</span>
      Annotations
    </button>

    <!-- Screen picker -->
    <button
      on:click={() => (screenPickerOpen = true)}
      class="pointer-events-auto flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-gray-600 shadow-lg ring-1 ring-gray-200 transition-all hover:bg-gray-50"
    >
      <span class="material-symbols-outlined text-sm leading-none">grid_view</span>
      Screens
    </button>
  </div>
  {/if}
</div>

<!-- ── Screen picker overlay ── -->
{#if screenPickerOpen}
  <!-- Backdrop -->
  <div
    class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
    on:click={() => (screenPickerOpen = false)}
    on:keydown={(e) => e.key === 'Escape' && (screenPickerOpen = false)}
    role="button"
    tabindex="-1"
    aria-label="Close screen picker"
  ></div>

  <!-- Panel -->
  <div
    class="fixed left-1/2 top-1/2 z-50 w-[640px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-gray-200 bg-white shadow-2xl"
  >
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
      <span class="text-sm font-semibold text-gray-900">Jump to screen</span>
      <button
        on:click={() => (screenPickerOpen = false)}
        class="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
        aria-label="Close"
      >
        <span class="material-symbols-outlined text-base leading-none">close</span>
      </button>
    </div>

    <!-- Screen groups -->
    <div class="max-h-[70vh] overflow-y-auto p-5">
      <div class="flex flex-col gap-5">
        {#each screenGroups as group}
          <div>
            <p class="mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              {group.label}
            </p>
            <div class="flex flex-col gap-0.5">
              {#each group.screens as screen}
                <button
                  on:click={() => navigate(screen.path)}
                  class="flex items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-gray-50"
                >
                  <span
                    class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-[11px] font-bold text-gray-500"
                  >{screen.num}</span>
                  <span class="text-sm text-gray-700">{screen.label}</span>
                </button>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
{/if}
