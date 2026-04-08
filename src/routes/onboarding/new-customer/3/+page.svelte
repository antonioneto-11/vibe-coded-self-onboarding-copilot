<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {TextInput} from 'Catalyst/components/TextInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'Treasury / Stripe Connect setup timing', rank: 'N/A', theme: 1, complexity: 'Medium'},
  ];
  const painPoint =
    'Stripe Connect setup currently surfaces as a pre-launch task in the final days before go-live, creating a last-minute blocker; micro-deposit verification involves 4+ manual touchpoints with ~50% of issuers experiencing issues.';

  // PROTOTYPE ONLY
  let currentStep = 2;

  const steps = [
    {num: 1, label: 'Business verification', complete: true},
    {num: 2, label: 'Bank account', complete: false},
    {num: 3, label: 'Micro-deposit verification', complete: false},
  ];
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Set up your payout account</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            Get this done now so it's not a blocker before launch.
          </p>
        </div>
        <Badge semantic={BadgeColor.INFO} label="Unlocked after intake" />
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
              <div
                class="mx-2 h-0.5 flex-1 mb-4 {step.complete ? 'bg-green-400' : 'bg-gray-200'}"
              ></div>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <div class="p-8">
      <div class="max-w-xl space-y-6">
        {#if currentStep === 1}
          <!-- Step 1 (shown complete for reference) -->
          <SectionNotice
            semantic="success"
            title="Business verification complete"
            message="Your Stripe business identity has been verified. Proceed to connect your bank account."
          />
        {:else if currentStep === 2}
          <!-- Step 2: Bank account -->
          <p class="text-sm text-gray-600">
            Connect the bank account where investor funds will be paid out after your offering
            closes.
          </p>

          <div class="space-y-4">
            <TextInput label="Account holder name" value="Acme Corp" />
            <div class="grid grid-cols-2 gap-4">
              <TextInput label="Routing number" placeholder="9-digit ABA number" />
              <TextInput label="Account number" placeholder="Checking account number" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700">Account type</label>
              <div class="flex gap-3">
                {#each ['Checking', 'Savings'] as acctType}
                  <label class="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                    <input
                      type="radio"
                      name="account-type"
                      value={acctType}
                      checked={acctType === 'Checking'}
                      class="accent-indigo-600"
                    />
                    {acctType}
                  </label>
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
            <Button semantic="neutral" label="← Back" />
            <Button semantic="brand" label="Connect bank account →" on:click={() => { currentStep = 3; }} />
          </div>
        {:else if currentStep === 3}
          <!-- Step 3: Micro-deposit verification -->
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
            <span
              >Reminder set for April 10 — we'll prompt you to return and confirm the deposits.</span
            >
          </div>

          <div class="flex justify-end gap-3">
            <Button semantic="neutral" label="I'll do this later" />
            <Button semantic="brand" label="Verify deposits" />
          </div>
        {/if}

        <!-- Step navigation for prototype demo -->
        <div
          class="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-4 py-2 text-xs text-gray-400"
        >
          <span>Prototype: jump to step</span>
          <div class="flex gap-2">
            {#each [1, 2, 3] as s}
              <button
                on:click={() => (currentStep = s)}
                class="rounded px-2 py-1 font-medium transition-colors {currentStep === s
                  ? 'bg-gray-200 text-gray-700'
                  : 'hover:bg-gray-200'}"
              >
                Step {s}
              </button>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={3}
      screenTitle="Treasury / Stripe Connect Early Setup"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
