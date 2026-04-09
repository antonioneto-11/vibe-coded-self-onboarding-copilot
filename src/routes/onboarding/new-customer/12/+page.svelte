<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';

  const annotations: AnnotationEntry[] = [
    {solution: 'Pre-launch test-live portal mode',       rank: 22, theme: 1, complexity: 'Medium'},
    {solution: 'Portal tab unlock before Active status', rank: 22, theme: 4, complexity: 'Low'},
  ];
  const painPoint =
    'Zap integrations and email flows can only be tested once the portal goes fully Active; forecasting locked until Active status despite Marketing Services needing it from Day 1; comms team validates integrations live with real investors.';

  // PROTOTYPE ONLY
  type CheckItem = {label: string; done: boolean; note?: string};

  const checkItems: CheckItem[] = [
    {label: 'DNS configuration', done: true},
    {label: 'Invitation email flow tested', done: true},
    {label: 'Confirmation email flow tested', done: true},
    {label: 'Zap integrations tested', done: true, note: 'Investor signup → CRM sync: ✓ Test passed'},
    {label: 'Payment account verified (Stripe Connect)', done: true, note: 'Completed in Phase 3'},
    {label: 'Form C submitted to SEC', done: false},
    {label: 'Broker dealer final sign-off', done: false},
  ];

  const tabs = ['Overview', 'Investments', 'Team', 'Emails', 'Forecasting', 'Zaps', 'Settings'];
  let activeTab = 'Forecasting';

  const doneCount = checkItems.filter((c) => c.done).length;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Portal chrome — simulating the inner deal portal in Test Live mode -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <!-- Test-live banner -->
      <div
        class="flex items-center justify-center gap-2 bg-amber-50 px-6 py-2 text-sm text-amber-800"
      >
        <span class="material-symbols-outlined text-base text-amber-500">science</span>
        <strong>Test Live</strong> — Your offering is not yet visible to investors. Complete
        pre-launch checks to go live.
        <Badge semantic={BadgeColor.WARNING} label="Test Live" />
      </div>

      <!-- Simulated deal nav tabs -->
      <div class="flex items-center gap-0 overflow-x-auto border-b border-gray-100 px-6">
        {#each tabs as tab}
          <button
            on:click={() => (activeTab = tab)}
            class="flex flex-shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-sm font-medium transition-colors {activeTab ===
            tab
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-gray-500 hover:text-gray-900'}"
          >
            {tab}
            {#if tab === 'Forecasting' || tab === 'Zaps'}
              <span
                class="rounded-full bg-green-100 px-1.5 py-0.5 text-[9px] font-semibold text-green-700"
                >Unlocked</span
              >
            {/if}
          </button>
        {/each}
      </div>
    </div>

    <div class="flex gap-0">
      <!-- Main content area -->
      <div class="flex-1 p-8">
        <div class="max-w-2xl">
          {#if activeTab === 'Forecasting'}
            <div class="space-y-5">
              <div>
                <h2 class="text-lg font-semibold text-gray-900">Raise Forecasting</h2>
                <p class="mt-1 text-sm text-gray-500">
                  Projected raise trajectory — available before portal goes Active. Marketing
                  Services can plan campaigns without waiting for launch.
                </p>
              </div>

              <!-- Forecast chart placeholder -->
              <div class="rounded-xl border border-gray-200 bg-white p-5">
                <div class="mb-4 flex items-center justify-between">
                  <div>
                    <p class="text-xs font-medium text-gray-500">Projected raise</p>
                    <p class="text-2xl font-bold text-gray-900">$1,200,000</p>
                    <p class="text-xs text-gray-400">Target · Reg CF</p>
                  </div>
                  <div class="text-right">
                    <p class="text-xs font-medium text-gray-500">Model confidence</p>
                    <Badge semantic={BadgeColor.SUCCESS} label="Based on 340 similar raises" />
                  </div>
                </div>

                <!-- Fake chart bars -->
                <div class="flex h-32 items-end gap-1">
                  {#each [15, 28, 42, 55, 70, 85, 95, 100, 100, 98, 95, 92] as pct, i}
                    <div class="flex-1 flex flex-col items-center gap-1">
                      <div
                        class="w-full rounded-t-sm {i < 4
                          ? 'bg-indigo-600'
                          : 'bg-indigo-200'} transition-all"
                        style="height: {pct}%"
                      ></div>
                      <span class="text-[8px] text-gray-400"
                        >{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</span
                      >
                    </div>
                  {/each}
                </div>
                <p class="mt-2 text-[10px] text-gray-400">
                  Darker bars = actual · lighter bars = projected. Model updates as real data comes
                  in.
                </p>
              </div>
            </div>
          {:else if activeTab === 'Zaps'}
            <div class="space-y-5">
              <div>
                <h2 class="text-lg font-semibold text-gray-900">Zap Integrations</h2>
                <p class="mt-1 text-sm text-gray-500">
                  Test your integrations before going live — no real investors required.
                </p>
              </div>

              <div class="space-y-3">
                {#each [
                  {name: 'Investor signup → CRM sync', status: 'passed', service: 'HubSpot'},
                  {name: 'Investment completed → Slack notification', status: 'passed', service: 'Slack'},
                  {name: 'New investor → Mailchimp list', status: 'not_tested', service: 'Mailchimp'},
                ] as zap}
                  <div
                    class="flex items-center gap-3 rounded-lg border border-gray-100 bg-white p-4"
                  >
                    <span
                      class="material-symbols-outlined text-xl {zap.status === 'passed'
                        ? 'text-green-500'
                        : 'text-gray-300'}"
                    >
                      {zap.status === 'passed' ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    <div class="flex-1">
                      <p class="text-sm font-medium text-gray-800">{zap.name}</p>
                      <p class="text-xs text-gray-400">{zap.service}</p>
                    </div>
                    {#if zap.status === 'passed'}
                      <Badge semantic={BadgeColor.SUCCESS} label="Test passed" />
                    {:else}
                      <Button semantic="neutral" label="Run test" />
                    {/if}
                  </div>
                {/each}
              </div>
            </div>
          {:else}
            <div class="flex h-48 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50">
              <p class="text-sm text-gray-400">{activeTab} — content not shown in this prototype</p>
            </div>
          {/if}
        </div>
      </div>

      <!-- Pre-launch checklist sidebar -->
      <div class="w-72 flex-shrink-0 border-l border-gray-200 bg-gray-50 p-5">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-sm font-semibold text-gray-800">Pre-launch checklist</h3>
          <span class="text-xs text-gray-400">{doneCount}/{checkItems.length}</span>
        </div>

        <div class="h-1.5 overflow-hidden rounded-full bg-gray-200 mb-4">
          <div
            class="h-full rounded-full bg-indigo-600"
            style="width: {Math.round((doneCount / checkItems.length) * 100)}%"
          ></div>
        </div>

        <div class="space-y-2">
          {#each checkItems as item}
            <div
              class="flex items-start gap-2 rounded-lg border {item.done
                ? 'border-green-100 bg-green-50/60'
                : 'border-gray-100 bg-white'} p-2.5"
            >
              <span
                class="material-symbols-outlined text-base flex-shrink-0 mt-0.5 {item.done
                  ? 'text-green-500'
                  : 'text-gray-300'}"
              >
                {item.done ? 'check_circle' : 'radio_button_unchecked'}
              </span>
              <div>
                <p
                  class="text-xs font-medium {item.done ? 'text-green-700 line-through' : 'text-gray-700'}"
                >
                  {item.label}
                </p>
                {#if item.note}
                  <p class="mt-0.5 text-[10px] text-gray-400">{item.note}</p>
                {/if}
              </div>
            </div>
          {/each}
        </div>

        <div class="mt-5">
          <Button semantic="neutral" label="2 items pending — view details" />
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={12}
      screenTitle="Pre-launch QA / Test-live Mode"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
