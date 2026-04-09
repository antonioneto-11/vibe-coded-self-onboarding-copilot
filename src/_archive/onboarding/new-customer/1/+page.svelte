<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';

  const annotations: AnnotationEntry[] = [
    {solution: 'Onboarding cost disclosure at handoff', rank: 'N/A', theme: 1, complexity: 'Low'},
  ];
  const painPoint =
    'Third-party costs discovered mid-onboarding after signing; cost surprises erode issuer trust at the moment they are most committed; sales team has no standard reference for proactive disclosure during the pitch.';

  type CostItem = {platform: string; purpose: string; cost: string; required: boolean; when: string};
  const costGroups: {label: string; items: CostItem[]}[] = [
    {
      label: 'Required platforms',
      items: [
        {platform: 'Disqus',         purpose: 'Investor comment board (required for Reg CF)',       cost: '$11–$22/month',                         required: true,  when: 'Before launch'},
        {platform: 'Klaviyo',        purpose: 'Investor email & SMS platform',                      cost: '$20–$150/month depending on list size', required: true,  when: 'Before launch'},
        {platform: 'Stripe Connect', purpose: 'Investor payment processing & payouts',              cost: 'No monthly fee · 0.5% per investment',  required: true,  when: 'Week 1'},
      ],
    },
    {
      label: 'Deal-structure dependent',
      items: [
        {platform: 'SPV legal fees',       purpose: 'If using a Special Purpose Vehicle to pool investors',   cost: '$3,000–$8,000 (one-time)',             required: false, when: 'If applicable'},
        {platform: 'EDGAR CIK filing',     purpose: 'Required to file Form C with the SEC',                  cost: 'Free · takes 2–3 business days',       required: true,  when: 'Due Diligence phase'},
        {platform: 'Reviewed financials',  purpose: 'Required for Reg CF (reviewed) or Reg A+ (audited)',    cost: '$3,000–$12,000 depending on complexity', required: true, when: 'Due Diligence phase'},
      ],
    },
    {
      label: 'Marketing Services only',
      items: [
        {platform: 'Google & Meta Ads',    purpose: 'Paid investor acquisition campaigns',          cost: 'Budget set by you · no platform fee', required: false, when: 'Campaign launch'},
        {platform: 'Webflow landing page', purpose: 'External campaign landing page',               cost: 'Included in Marketing Services',      required: false, when: 'Campaign launch'},
      ],
    },
  ];
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="mx-auto max-w-2xl px-8 py-10">
      <div class="mb-8">
        <div class="mb-3 flex items-center gap-2">
          <span class="material-symbols-outlined text-lg text-indigo-500">receipt_long</span>
          <span class="text-xs font-semibold uppercase tracking-wider text-indigo-600">Before you begin</span>
        </div>
        <h1 class="text-2xl font-semibold text-gray-900">What to expect: third-party costs</h1>
        <p class="mt-2 text-sm leading-relaxed text-gray-500">
          Running a regulated offering involves a few required third-party platforms. Here's a complete
          breakdown — no surprises mid-onboarding.
        </p>
      </div>

      <div class="space-y-6">
        {#each costGroups as group}
          <div>
            <h2 class="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">{group.label}</h2>
            <div class="overflow-hidden rounded-xl border border-gray-200">
              {#each group.items as item, i}
                <div
                  class="flex items-start gap-4 px-5 py-4
                    {i < group.items.length - 1 ? 'border-b border-gray-100' : ''}
                    {!item.required ? 'bg-gray-50/60' : 'bg-white'}"
                >
                  <div class="flex-1">
                    <div class="flex items-center gap-2">
                      <p class="text-sm font-semibold text-gray-900">{item.platform}</p>
                      <Badge
                        semantic={item.required ? BadgeColor.INFO : BadgeColor.NEUTRAL}
                        label={item.required ? 'Required' : 'Optional'}
                      />
                    </div>
                    <p class="mt-0.5 text-xs text-gray-500">{item.purpose}</p>
                  </div>
                  <div class="flex-shrink-0 text-right">
                    <p class="text-sm font-medium text-gray-700">{item.cost}</p>
                    <p class="mt-0.5 text-xs text-gray-400">{item.when}</p>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/each}
      </div>

      <div
        class="mt-8 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-5 py-4"
      >
        <p class="text-sm text-gray-600">
          Questions about any of these? Your account manager can walk through them before you start.
        </p>
        <a href="/onboarding/new-customer/2">
          <Button semantic="brand" label="Got it — start onboarding →" />
        </a>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={1}
      screenTitle="Onboarding Cost Disclosure"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
