<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {Tooltip} from 'Catalyst/components/Tooltip';

  const annotations: AnnotationEntry[] = [
    {
      solution: 'Brand asset collection delegated to marketing contact',
      rank: 'N/A',
      theme: 2,
      complexity: 'Low',
      painPoints: 'Brand assets collected from the primary contact (founder/CEO) who almost never has correctly sized or formatted files. IMs spend significant time reformatting logos, guessing which version to use in Engage, and resizing banners and favicons.',
      rationale: 'The marketing contact is already captured at intake (Q3/Q4 in Arrows). Delegating this task to them — with explicit file specs — removes the founder as a bottleneck and eliminates IM reformatting work entirely.',
    },
    {
      solution: 'Ad account connection in-product (Leadsie-guided)',
      rank: 'N/A',
      theme: 1,
      complexity: 'Low',
      painPoints: 'Granting access to Google, Meta, Klaviyo, and GTM involves many steps across different platforms. Access validation is currently manual — paid media managers are asked via Slack to confirm they have the access needed.',
      rationale: 'Leadsie handles the guided flow for platforms it covers. The portal surfaces one card per platform, links to Leadsie where applicable, and shows confirmed status — replacing the Slack-based validation step.',
    },
    {
      solution: 'Campaign brief gate on strategy workshop',
      rank: 'N/A',
      theme: 1,
      complexity: 'Low',
      painPoints: 'Storyfinding to campaign brief is the longest single step (~10 days of back and forth). Strategy workshops are sometimes scheduled before the brief is finalized, creating rework when positions shift.',
      rationale: 'The strategy workshop cannot be scheduled until the campaign brief is approved. This gate is enforced by the system — not by the IM remembering to check.',
    },
    {
      solution: 'Perk alignment cross-reference',
      rank: 'N/A',
      theme: 2,
      complexity: 'Medium',
      painPoints: 'Perk structures, pricing, and offer terms often differ from what was agreed with marketing — caught only at BD compliance review near the end of onboarding.',
      rationale: 'When offering terms are confirmed in the portal, the system compares them against strategy workshop outputs and flags mismatches inline — not at BD review in week 10.',
    },
    {
      solution: 'Marketing Services portal auto-provisioning',
      rank: 'N/A',
      theme: 1,
      complexity: 'Low',
      painPoints: 'IMs manually add Marketing Services team members to portals by copy-pasting email addresses after deal close, with no automated assignment of roles.',
      rationale: 'When a deal is configured for Marketing Services, the correct team members are auto-provisioned with the correct roles at deal creation. No manual setup required, no missed assignments.',
    },
  ];

  const painPoint =
    'Brand assets collected from the wrong person at the wrong time; ad account access is a multi-step, error-prone gate with no in-product guidance; perk structure misalignment with Form C caught late at BD review; strategy workshop sometimes scheduled before the campaign brief is signed off.';

  // PROTOTYPE ONLY
  type WorkshopState = 'not_scheduled' | 'scheduled' | 'complete';
  type BriefState = 'awaiting_delivery' | 'ready' | 'approved';
  type AssetState = 'awaiting' | 'in_review' | 'approved';
  type AdAccountState = 'not_started' | 'in_progress' | 'confirmed';

  let storyfindingState: WorkshopState = 'scheduled';
  let briefState: BriefState = 'ready';
  let strategyState: WorkshopState = 'not_scheduled';
  let copyState: AssetState = 'awaiting';
  let designState: AssetState = 'awaiting';
  let brandAssetState: 'not_submitted' | 'submitted' | 'confirmed' = 'not_submitted';
  let showPerkWarning = true;

  type AdAccount = {
    id: string;
    platform: string;
    icon: string;
    state: AdAccountState;
    usesLeadsie: boolean;
  };

  let adAccounts: AdAccount[] = [
    {id: 'google',  platform: 'Google Ads',           icon: 'ads_click',    state: 'confirmed',   usesLeadsie: true},
    {id: 'meta',    platform: 'Meta Business Manager', icon: 'campaign',     state: 'in_progress', usesLeadsie: true},
    {id: 'klaviyo', platform: 'Klaviyo',               icon: 'mail',         state: 'not_started', usesLeadsie: false},
    {id: 'gtm',     platform: 'Google Tag Manager',    icon: 'code_blocks',  state: 'not_started', usesLeadsie: false},
  ];

  $: briefApproved = briefState === 'approved';

  // When copy is approved, design assets become available for review
  $: if (copyState === 'approved' && designState === 'awaiting') {
    designState = 'in_review';
  }

  $: creativeComplete = copyState === 'approved' && designState === 'approved';
  $: creativeActive = copyState === 'in_review' || designState === 'in_review';
  $: adConfirmedCount = adAccounts.filter((a) => a.state === 'confirmed').length;
  $: allAdConfirmed = adConfirmedCount === adAccounts.length;
  $: anyAdConfirmed = adConfirmedCount > 0;

  $: issuerComplete = [
    storyfindingState === 'complete',
    briefState === 'approved',
    strategyState === 'complete',
    creativeComplete,
  ].filter(Boolean).length;

  $: teamComplete = [
    brandAssetState === 'confirmed',
    allAdConfirmed,
  ].filter(Boolean).length;

  $: totalComplete = issuerComplete + teamComplete;
  const totalTasks = 6;

  function approveBrief() {
    briefState = 'approved';
  }

  function completeStoryfinding() {
    storyfindingState = 'complete';
  }

  function advanceAdAccount(id: string) {
    adAccounts = adAccounts.map((a) =>
      a.id === id
        ? {...a, state: a.state === 'not_started' ? 'in_progress' : 'confirmed'}
        : a,
    );
  }

  function confirmBrandAssets() {
    brandAssetState = 'confirmed';
  }
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">

    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-4">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Creative & Strategy</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Reg CF · Marketing Services · {totalComplete} of {totalTasks} tasks complete</p>
        </div>
        <div class="ml-auto">
          <a href="/onboarding/new-customer/hub" class="text-xs text-gray-400 hover:text-gray-600">← Onboarding Hub</a>
        </div>
      </div>
    </div>

    <div class="p-8">
      <div class="mx-auto max-w-2xl space-y-6">

        <!-- Perk mismatch warning -->
        {#if showPerkWarning}
          <div class="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <span class="material-symbols-outlined mt-0.5 text-xl text-amber-500">warning</span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-amber-900">Perk mismatch detected</p>
              <p class="mt-1 text-xs leading-relaxed text-amber-800">
                Your offering terms show a <strong>$500 minimum investment</strong>, but the strategy brief agreed on <strong>$250</strong>. Resolve this before Form C is filed — it will be caught at BD review otherwise.
              </p>
              <div class="mt-2">
                <a href="/onboarding/new-customer/offering">
                  <Button semantic="neutral" label="Review offering terms →" />
                </a>
              </div>
            </div>
            <button on:click={() => (showPerkWarning = false)} class="flex-shrink-0 text-amber-400 hover:text-amber-600">
              <span class="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        {/if}

        <div class="space-y-3">

          <!-- Storyfinding workshop -->
          <div class="flex items-start gap-4 rounded-xl border px-5 py-4
            {storyfindingState === 'complete' ? 'border-green-200 bg-green-50/30'
            : 'border-indigo-100 bg-indigo-50/30'}">
            <span class="material-symbols-outlined mt-0.5 text-xl
              {storyfindingState === 'complete' ? 'text-green-500' : 'text-indigo-400'}">
              {storyfindingState === 'complete' ? 'check_circle' : 'groups'}
            </span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-gray-900">Storyfinding workshop</p>
              {#if storyfindingState === 'scheduled'}
                <p class="mt-0.5 text-xs text-gray-500">
                  Scheduled for <strong>April 21, 2026 · 10:00 AM ET</strong> with your Creative Strategist.
                </p>
              {:else if storyfindingState === 'complete'}
                <p class="mt-0.5 text-xs text-green-700">Completed April 21, 2026</p>
              {:else}
                <p class="mt-0.5 text-xs text-gray-500">
                  A 90-minute session with your DealMaker Creative Strategist. Schedule this as early as possible — campaign brief work begins here.
                </p>
              {/if}
            </div>
            <div class="flex flex-shrink-0 items-center gap-2">
              {#if storyfindingState === 'scheduled'}
                <Badge semantic={BadgeColor.INFO} label="Scheduled" />
                <Button style="outlined" semantic="neutral" label="Mark complete" on:click={completeStoryfinding} />
              {:else if storyfindingState === 'complete'}
                <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
              {:else}
                <Button semantic="brand" label="Schedule →" />
              {/if}
            </div>
          </div>

          <!-- Campaign brief -->
          <div class="flex items-start gap-4 rounded-xl border px-5 py-4
            {briefState === 'approved' ? 'border-green-200 bg-green-50/30'
            : briefState === 'ready' ? 'border-indigo-100 bg-indigo-50/30'
            : 'border-gray-200 bg-white'}">
            <span class="material-symbols-outlined mt-0.5 text-xl
              {briefState === 'approved' ? 'text-green-500'
              : briefState === 'ready' ? 'text-indigo-400'
              : 'text-gray-300'}">
              {briefState === 'approved' ? 'check_circle' : 'description'}
            </span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-gray-900">Review & approve campaign brief</p>
              {#if briefState === 'awaiting_delivery'}
                <p class="mt-0.5 text-xs text-gray-500">
                  Your Creative Strategist will deliver the campaign brief after the storyfinding workshop. You'll be notified when it's ready to review.
                </p>
              {:else if briefState === 'ready'}
                <p class="mt-0.5 text-xs text-gray-500">
                  Your campaign brief is ready. Review and approve it to unlock the strategy workshop.
                </p>
              {:else}
                <p class="mt-0.5 text-xs text-green-700">Approved April 28, 2026</p>
              {/if}
            </div>
            <div class="flex flex-shrink-0 items-center gap-2">
              {#if briefState === 'awaiting_delivery'}
                <span class="text-xs text-gray-400">Awaiting delivery</span>
              {:else if briefState === 'ready'}
                <Badge semantic={BadgeColor.INFO} label="Ready for review" />
                <Button semantic="brand" label="Approve brief" on:click={approveBrief} />
              {:else}
                <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
              {/if}
            </div>
          </div>

          <!-- Strategy workshop (gated on brief approval) -->
          <div class="flex items-start gap-4 rounded-xl border px-5 py-4
            {strategyState === 'complete' ? 'border-green-200 bg-green-50/30'
            : strategyState === 'scheduled' ? 'border-indigo-100 bg-indigo-50/30'
            : briefApproved ? 'border-gray-200 bg-white'
            : 'border-gray-100 bg-gray-50/40'}">
            <span class="material-symbols-outlined mt-0.5 text-xl
              {strategyState === 'complete' ? 'text-green-500'
              : strategyState === 'scheduled' ? 'text-indigo-400'
              : briefApproved ? 'text-gray-400'
              : 'text-gray-300'}">
              {strategyState === 'complete' ? 'check_circle' : 'trending_up'}
            </span>
            <div class="flex-1 {!briefApproved && strategyState === 'not_scheduled' ? 'opacity-50' : ''}">
              <div class="flex items-center gap-1.5">
                <p class="text-sm font-semibold text-gray-900">Strategy workshop</p>
                {#if !briefApproved && strategyState === 'not_scheduled'}
                  <span id="strategy-lock" class="material-symbols-outlined cursor-default text-sm text-gray-400">lock</span>
                  <Tooltip triggeredBy="#strategy-lock" placement="top">
                    <p class="max-w-[200px] leading-relaxed text-xs">Approve the campaign brief above to unlock the strategy workshop.</p>
                  </Tooltip>
                {/if}
              </div>
              {#if strategyState === 'scheduled'}
                <p class="mt-0.5 text-xs text-gray-500">
                  Scheduled for <strong>May 5, 2026 · 2:00 PM ET</strong>. You'll review the campaign forecast, budget, and perk structure.
                </p>
              {:else if strategyState === 'complete'}
                <p class="mt-0.5 text-xs text-green-700">Completed May 5, 2026</p>
              {:else if briefApproved}
                <p class="mt-0.5 text-xs text-gray-500">
                  Review your campaign forecast, budget, and perk structure with your strategist.
                </p>
              {:else}
                <p class="mt-0.5 text-xs text-gray-400">Approve the campaign brief to unlock this step.</p>
              {/if}
            </div>
            <div class="flex flex-shrink-0 items-center gap-2">
              {#if strategyState === 'complete'}
                <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
              {:else if strategyState === 'scheduled'}
                <Badge semantic={BadgeColor.INFO} label="Scheduled" />
                <Button style="outlined" semantic="neutral" label="Mark complete" on:click={() => (strategyState = 'complete')} />
              {:else if briefApproved}
                <Button semantic="brand" label="Schedule →" on:click={() => (strategyState = 'scheduled')} />
              {:else}
                <span class="text-xs text-gray-300">Locked</span>
              {/if}
            </div>
          </div>

          <!-- Creative assets (copy → design, merged) -->
          <div class="flex items-start gap-4 rounded-xl border px-5 py-4
            {creativeComplete ? 'border-green-200 bg-green-50/30'
            : creativeActive ? 'border-indigo-100 bg-indigo-50/30'
            : 'border-gray-200 bg-white'}">
            <span class="material-symbols-outlined mt-0.5 text-xl
              {creativeComplete ? 'text-green-500' : creativeActive ? 'text-indigo-400' : 'text-gray-300'}">
              {creativeComplete ? 'check_circle' : 'palette'}
            </span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-gray-900">Review creative assets</p>
              {#if creativeComplete}
                <p class="mt-0.5 text-xs text-green-700">All assets approved in Ziflow</p>
              {:else if designState === 'in_review'}
                <p class="mt-0.5 text-xs text-indigo-700">Stage 2 of 2: Design assets are ready to review in Ziflow.</p>
              {:else if copyState === 'approved'}
                <p class="mt-0.5 text-xs text-gray-500">Copy approved — design assets coming next.</p>
              {:else if copyState === 'in_review'}
                <p class="mt-0.5 text-xs text-indigo-700">Stage 1 of 2: Copy is ready to review. Approve it before design begins.</p>
              {:else}
                <p class="mt-0.5 text-xs text-gray-500">Landing page, emails, and ad creative — delivered in two rounds. DealMaker will notify you when the first is ready.</p>
              {/if}
            </div>
            <div class="flex flex-shrink-0 items-center gap-2">
              {#if creativeComplete}
                <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
              {:else if designState === 'in_review'}
                <Badge semantic={BadgeColor.INFO} label="Design ready" />
                <Button semantic="brand" label="Open in Ziflow →" on:click={() => (designState = 'approved')} />
              {:else if copyState === 'in_review'}
                <Badge semantic={BadgeColor.INFO} label="Copy ready" />
                <Button semantic="brand" label="Open in Ziflow →" on:click={() => (copyState = 'approved')} />
              {:else}
                <span class="text-xs text-gray-400">Not yet ready</span>
              {/if}
            </div>
          </div>

          <!-- Brand assets -->
          <div class="flex items-start gap-4 rounded-xl border px-5 py-4
            {brandAssetState === 'confirmed' ? 'border-green-200 bg-green-50/30'
            : brandAssetState === 'submitted' ? 'border-indigo-100 bg-indigo-50/30'
            : 'border-gray-200 bg-white'}">
            <span class="material-symbols-outlined mt-0.5 text-xl
              {brandAssetState === 'confirmed' ? 'text-green-500'
              : brandAssetState === 'submitted' ? 'text-indigo-400'
              : 'text-gray-300'}">
              {brandAssetState === 'confirmed' ? 'check_circle' : 'image'}
            </span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-gray-900">Brand assets</p>
              {#if brandAssetState === 'not_submitted'}
                <p class="mt-0.5 text-xs text-gray-500">
                  Logos, banners, and favicon. Sarah Chen has been sent a request with the required formats and dimensions.
                </p>
              {:else if brandAssetState === 'submitted'}
                <p class="mt-0.5 text-xs text-indigo-700">
                  Sarah Chen submitted brand assets on April 9. Review and confirm they meet requirements.
                </p>
              {:else}
                <p class="mt-0.5 text-xs text-green-700">Confirmed</p>
              {/if}
            </div>
            <div class="flex flex-shrink-0 items-center gap-2">
              {#if brandAssetState === 'not_submitted'}
                <span class="text-xs text-gray-400">Awaiting submission</span>
              {:else if brandAssetState === 'submitted'}
                <Badge semantic={BadgeColor.INFO} label="Submitted" />
                <Button semantic="brand" label="Confirm" on:click={confirmBrandAssets} />
              {:else}
                <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
              {/if}
            </div>
          </div>

          <!-- Ad platform access (collapsed) -->
          <div class="flex items-start gap-4 rounded-xl border px-5 py-4
            {allAdConfirmed ? 'border-green-200 bg-green-50/30'
            : anyAdConfirmed ? 'border-indigo-100 bg-indigo-50/30'
            : 'border-gray-200 bg-white'}">
            <span class="material-symbols-outlined mt-0.5 text-xl
              {allAdConfirmed ? 'text-green-500' : anyAdConfirmed ? 'text-indigo-400' : 'text-gray-300'}">
              {allAdConfirmed ? 'check_circle' : 'link'}
            </span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-gray-900">Ad platform access</p>
              <p class="mt-0.5 text-xs text-gray-500">
                {adConfirmedCount} of {adAccounts.length} platforms connected — sent to Sarah Chen
              </p>
              <div class="mt-3 space-y-2">
                {#each adAccounts as account (account.id)}
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-sm
                      {account.state === 'confirmed' ? 'text-green-500'
                      : account.state === 'in_progress' ? 'text-indigo-400'
                      : 'text-gray-300'}">
                      {account.state === 'confirmed' ? 'check_circle' : account.state === 'in_progress' ? 'pending' : 'radio_button_unchecked'}
                    </span>
                    <span class="flex-1 text-xs text-gray-700">{account.platform}</span>
                    {#if account.state === 'confirmed'}
                      <span class="text-xs text-green-600">Connected</span>
                    {:else if account.state === 'in_progress'}
                      <span class="text-xs text-indigo-600">In progress</span>
                    {:else}
                      <button
                        class="text-xs font-medium text-indigo-500 hover:text-indigo-700"
                        on:click={() => advanceAdAccount(account.id)}
                      >Connect →</button>
                    {/if}
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={13}
      screenTitle="Creative & Strategy"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
