<script lang="ts">
  import {page} from '$app/stores';
  import {annotationsVisible} from './prototypeStore';

  type Screen = {
    num: number;
    label: string;
    shortLabel: string;
    path: string;
  };

  // PROTOTYPE ONLY — master screen list matching PROTOTYPE_BRIEF.md
  const screens: Screen[] = [
    {num: 1,  label: 'Onboarding Launchpad',                     shortLabel: 'Launchpad',         path: '/onboarding/new-customer/1'},
    {num: 2,  label: 'Smart Intake Form + AI Pre-population',    shortLabel: 'Smart Intake',      path: '/onboarding/new-customer/2'},
    {num: 3,  label: 'Treasury / Stripe Connect Setup',          shortLabel: 'Treasury',          path: '/onboarding/new-customer/3'},
    {num: 4,  label: 'Due Diligence Upload + BD Review',         shortLabel: 'Due Diligence',     path: '/onboarding/new-customer/4'},
    {num: 5,  label: 'Simplified BIP Form',                      shortLabel: 'BIP Form',          path: '/onboarding/new-customer/5'},
    {num: 6,  label: 'Form C Builder with AI Draft',             shortLabel: 'Form C',            path: '/onboarding/new-customer/6'},
    {num: 7,  label: 'Pre-launch QA / Test-live Mode',           shortLabel: 'Pre-launch QA',     path: '/onboarding/new-customer/7'},
    {num: 8,  label: 'Company Profile (Canonical Record)',        shortLabel: 'Company Profile',   path: '/onboarding/company-profile'},
    {num: 9,  label: 'Re-raise Launchpad',                       shortLabel: 'Re-raise',          path: '/onboarding/re-raise/9'},
    {num: 10, label: 'Re-raise Intake — Change Detection',       shortLabel: 'Re-raise Intake',   path: '/onboarding/re-raise/10'},
    {num: 11, label: 'IM Dashboard',                             shortLabel: 'IM Dashboard',      path: '/onboarding/im/11'},
    {num: 12, label: 'AI-drafted Follow-up Email',               shortLabel: 'AI Follow-up',      path: '/onboarding/im/12'},
  ];

  $: pathname = $page.url.pathname;
  $: isReRaise = pathname.startsWith('/onboarding/re-raise');
  $: currentJourney = isReRaise ? 're-raise' : 'new-customer';

  $: currentIdx = screens.findIndex(
    (s) => pathname === s.path || pathname.startsWith(s.path + '/'),
  );
  $: currentScreen = currentIdx >= 0 ? screens[currentIdx] : null;
  $: prevScreen = currentIdx > 0 ? screens[currentIdx - 1] : null;
  $: nextScreen =
    currentIdx >= 0 && currentIdx < screens.length - 1
      ? screens[currentIdx + 1]
      : null;

  // Separator positions in the screen index (render after these screen numbers)
  const separatorAfter = new Set([7, 10]);
</script>

<div class="flex h-full flex-col overflow-hidden">
  <!-- ── Proto chrome: view / path toggles + annotation toggle ── -->
  <div
    class="flex flex-shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-5 py-2.5"
  >
    <!-- Path toggle: New Customer / Re-raise -->
    <div
      class="flex items-center rounded-md border border-indigo-200 p-0.5 text-xs font-medium"
    >
      <a
        href="/onboarding/new-customer/1"
        class="rounded px-2.5 py-1 transition-colors {currentJourney === 'new-customer'
          ? 'bg-indigo-600 text-white'
          : 'text-indigo-600 hover:bg-indigo-50'}"
      >
        New Customer
      </a>
      <a
        href="/onboarding/re-raise/9"
        class="rounded px-2.5 py-1 transition-colors {currentJourney === 're-raise'
          ? 'bg-indigo-600 text-white'
          : 'text-indigo-600 hover:bg-indigo-50'}"
      >
        Re-raise
      </a>
    </div>

    <div class="flex-1"></div>

    <!-- Annotation toggle -->
    <button
      on:click={() => ($annotationsVisible = !$annotationsVisible)}
      class="flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors {$annotationsVisible
        ? 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100'
        : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700'}"
    >
      <span class="material-symbols-outlined text-sm leading-none">sticky_note_2</span>
      Annotations {$annotationsVisible ? 'on' : 'off'}
    </button>
  </div>

  <!-- ── Screen index ── -->
  <div
    class="flex flex-shrink-0 items-center gap-0.5 overflow-x-auto border-b border-gray-100 bg-gray-50 px-4 py-2"
  >
    {#each screens as screen}
      <a
        href={screen.path}
        title={screen.label}
        class="flex flex-shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs transition-colors {currentScreen?.num ===
        screen.num
          ? 'bg-gray-900 font-semibold text-white'
          : 'text-gray-500 hover:bg-gray-200 hover:text-gray-900'}"
      >
        <span
          class="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold {currentScreen?.num ===
          screen.num
            ? 'bg-white text-gray-900'
            : 'bg-gray-200 text-gray-600'}">{screen.num}</span
        >
        <span class="hidden max-w-[96px] truncate xl:inline">{screen.shortLabel}</span>
      </a>
      {#if separatorAfter.has(screen.num)}
        <div class="mx-1.5 h-4 w-px flex-shrink-0 bg-gray-300"></div>
      {/if}
    {/each}
  </div>

  <!-- ── Page slot ── -->
  <div class="flex-1 overflow-hidden">
    <slot />
  </div>

  <!-- ── Next / Back bar ── -->
  <div
    class="flex flex-shrink-0 items-center justify-between border-t border-gray-200 bg-white px-6 py-3"
  >
    {#if prevScreen}
      <a
        href={prevScreen.path}
        class="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
      >
        <span class="material-symbols-outlined text-base leading-none">arrow_back</span>
        <span>{prevScreen.num}. {prevScreen.shortLabel}</span>
      </a>
    {:else}
      <div></div>
    {/if}

    {#if currentScreen}
      <span class="text-xs text-gray-400"
        >{currentScreen.num} of {screens.length}</span
      >
    {:else}
      <div></div>
    {/if}

    {#if nextScreen}
      <a
        href={nextScreen.path}
        class="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
      >
        <span>{nextScreen.num}. {nextScreen.shortLabel}</span>
        <span class="material-symbols-outlined text-base leading-none">arrow_forward</span>
      </a>
    {:else}
      <div></div>
    {/if}
  </div>
</div>
