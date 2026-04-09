<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';

  const annotations: AnnotationEntry[] = [
    {solution: 'Compliance pre-check + offering term validation at intake', rank: 1, theme: 2, complexity: 'High'},
  ];
  const painPoint =
    'Offering term compliance issues (perk structure, discriminatory pricing, SPV conflicts) currently discovered at week 10 after counsel has drafted Form C — forcing expensive rework and delaying launch by 2–4 weeks.';
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Compliance review</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            Acme Corp · Step 5 of 5 · Checked against 47 SEC rules in 0.8s
          </p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3, 4, 5] as _step}
            <div class="h-1.5 w-8 rounded-full bg-indigo-600"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="space-y-5">
        <SectionNotice
          semantic="warning"
          title="1 compliance issue found before submission"
          message="Your intake was checked against SEC rules before submitting. Review the issue below and fix it — catching this now avoids a week-10 rework."
        />

        <!-- Flagged field -->
        <div class="rounded-xl border border-red-200 bg-red-50/40 p-5">
          <div class="flex items-start gap-3">
            <span class="material-symbols-outlined mt-0.5 text-xl text-red-500">error</span>
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-sm font-semibold text-red-900">
                  Offering perks — conflicts with Reg CF rule (17 CFR § 227.204)
                </p>
                <Badge semantic={BadgeColor.ERROR} label="SEC rule conflict" />
              </div>
              <div class="space-y-2 rounded-lg border border-red-200 bg-white p-4 text-sm text-gray-700">
                <p><strong>What you entered:</strong> 10% bonus shares within 30 days</p>
                <p>
                  <strong>Why it conflicts:</strong> Bonus share perks based on investment timing are
                  considered discriminatory pricing under Reg CF — all investors in the same round must
                  receive the same terms.
                </p>
                <p>
                  <strong>What to change:</strong> Remove the time-based component. You may offer bonus
                  shares as a perk to all investors equally, or replace with a non-equity perk (e.g.
                  product discount, early access).
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Passing fields summary -->
        <div
          class="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3"
        >
          <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
          <span class="text-sm font-medium text-green-700">9 of 10 fields passed compliance check</span>
        </div>

        <div class="flex items-center justify-between pt-2">
          <a href="/onboarding/new-customer/5">
            <Button semantic="neutral" label="← Fix and resubmit" />
          </a>
          <a href="/onboarding/new-customer/7">
            <Button semantic="brand" label="Submit intake → view launchpad" />
          </a>
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={6}
      screenTitle="Intake: Compliance Pre-check"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
