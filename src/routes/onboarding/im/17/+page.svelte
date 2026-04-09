<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {TextArea} from 'Catalyst/components/TextArea';

  const annotations: AnnotationEntry[] = [
    {solution: 'AI-drafted follow-up emails for outstanding tasks', rank: 11, theme: 4, complexity: 'Medium'},
    {solution: 'Stall detection and alerts',                        rank: 11, theme: 4, complexity: 'Low'},
  ];
  const painPoint =
    'IMs manually identify all outstanding tasks, compose a follow-up email, and send it for every stalled issuer — a time-consuming and inconsistent process across a portfolio of deals.';

  // PROTOTYPE ONLY
  const outstandingTasks = [
    {label: 'Bank statements not yet uploaded',                 path: '/due-diligence'},
    {label: 'Articles of Incorporation — awaiting signed version', path: '/due-diligence'},
    {label: 'BIP form 60% complete',                            path: '/bip-form'},
    {label: 'Intake form stalled for 6 days',                   path: '/intake'},
  ];

  const aiDraft = `Hi Jordan,

I wanted to follow up on a few outstanding items for your Acme Corp offering. You're currently at 32% completion — we'd love to help you stay on track for your June 3 launch.

Here's what's still needed:

1. Bank statements — please upload your most recent 3 months of statements here: [Due Diligence → Financial documents]

2. Articles of Incorporation (signed version) — we have the unsigned version on file, but need the executed copy: [Due Diligence → Corporate documents]

3. BIP form — you're 60% of the way through. Jump back in here to complete it: [BIP Form]

4. Intake form — a few fields are still blank. These take about 20 minutes to finish: [Intake Form]

Completing these by end of this week keeps your June 3 launch date on track. If anything is blocked or unclear, just reply to this email or reach out directly.

Best,
Brent Carr
DealMaker Implementation Manager`;

  let emailContent = aiDraft;
  let isEditing = false;
  let sent = false;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto p-8">
    <div class="max-w-2xl space-y-6">
      <!-- Context header -->
      <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-xl text-amber-500">schedule</span>
          <div>
            <p class="text-sm font-semibold text-amber-900">
              Acme Corp has not progressed in 6 days
            </p>
            <p class="text-xs text-amber-700">
              Blocked on: Due Diligence upload · IM: Brent Carr
            </p>
          </div>
          <Badge semantic={BadgeColor.WARNING} label="6 days stalled" />
        </div>
      </div>

      <!-- Outstanding tasks -->
      <div class="rounded-xl border border-gray-100 bg-white p-4">
        <h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Outstanding tasks pulled automatically
        </h3>
        <div class="space-y-2">
          {#each outstandingTasks as task, i}
            <div class="flex items-center gap-2.5 rounded-lg bg-gray-50 px-3 py-2">
              <span
                class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-700"
                >{i + 1}</span
              >
              <span class="flex-1 text-xs text-gray-700">{task.label}</span>
              <span
                class="rounded bg-gray-200 px-1.5 py-0.5 text-[9px] font-mono text-gray-500"
                >{task.path}</span
              >
            </div>
          {/each}
        </div>
      </div>

      <!-- AI draft email -->
      <div class="rounded-xl border border-indigo-200 bg-white">
        <div
          class="flex items-center gap-2 border-b border-indigo-100 bg-indigo-50/60 px-4 py-3 rounded-t-xl"
        >
          <span class="material-symbols-outlined text-base text-indigo-400">auto_awesome</span>
          <span class="text-sm font-semibold text-indigo-800">AI-drafted email</span>
          <span class="ml-auto text-[10px] text-indigo-400">
            Draft generated from {outstandingTasks.length} outstanding tasks · Review before sending
          </span>
        </div>

        <div class="p-4">
          <!-- Email meta -->
          <div class="mb-3 space-y-1 text-xs text-gray-500 border-b border-gray-100 pb-3">
            <div class="flex gap-2">
              <span class="font-medium text-gray-600 w-10">To:</span>
              <span>Jordan Lee &lt;jordan@acmecorp.io&gt;</span>
            </div>
            <div class="flex gap-2">
              <span class="font-medium text-gray-600 w-10">From:</span>
              <span>Brent Carr &lt;brent@dealmaker.tech&gt;</span>
            </div>
            <div class="flex gap-2">
              <span class="font-medium text-gray-600 w-10">Re:</span>
              <span>Action needed — Acme Corp onboarding checklist</span>
            </div>
          </div>

          {#if isEditing}
            <TextArea value={emailContent} on:input={(e) => {
              const t = e.target;
              if (t instanceof HTMLTextAreaElement) emailContent = t.value;
            }} />
          {:else}
            <pre
              class="whitespace-pre-wrap text-sm leading-relaxed text-gray-700 font-sans">{emailContent}</pre>
          {/if}
        </div>
      </div>

      <!-- IM controls -->
      {#if !sent}
        <div class="flex items-center justify-between gap-3">
          <Button semantic="neutral" label="Dismiss" />
          <div class="flex gap-2">
            {#if isEditing}
              <Button semantic="neutral" label="Done editing" on:click={() => (isEditing = false)} />
            {:else}
              <Button semantic="neutral" label="Edit before sending" on:click={() => (isEditing = true)} />
            {/if}
            <Button semantic="brand" label="Send as-is" on:click={() => (sent = true)} />
          </div>
        </div>
      {:else}
        <div
          class="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3"
        >
          <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
          <div>
            <p class="text-sm font-semibold text-green-800">Email sent to Jordan Lee</p>
            <p class="text-xs text-green-600">
              Acme Corp onboarding follow-up · Sent now · Brent Carr
            </p>
          </div>
          <Button semantic="neutral" label="← Back to dashboard" on:click={() => (sent = false)} />
        </div>
      {/if}
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={17}
      screenTitle="AI-drafted Follow-up Email (Stall Alert)"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
