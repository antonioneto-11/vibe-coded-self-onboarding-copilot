<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import StepIndicator from './StepIndicator.svelte';

  export let title: string;
  export let badgeLabel: string;
  export let badgeSemantic: 'warning' | 'success' | 'error' | 'info' =
    'warning';
  export let shareholderLabel: string;
  export let amountFormatted: string;
  export let setupStatus: 'in_progress' | 'complete' = 'in_progress';
  export let reviewStatus: 'in_progress' | 'complete' | 'pending' = 'pending';
  export let paymentStatus: 'in_progress' | 'complete' | 'pending' = 'pending';

  const statusConfig = {
    in_progress: {
      label: 'In progress',
      color: 'text-[var(--on-primary-container-default)]',
      active: true,
    },
    complete: {
      label: 'Complete',
      color: 'text-[var(--on-primary-container-default)]',
      active: true,
    },
    pending: {label: 'Pending', color: 'text-gray-400', active: false},
  };

  $: progressSteps = [
    {icon: 'check_circle' as const, label: 'Set up', status: setupStatus},
    {icon: 'pending' as const, label: 'Review', status: reviewStatus},
    {icon: 'payments' as const, label: 'Payment', status: paymentStatus},
  ];

  const noticeMessages = {
    setup_required: {
      message:
        'Complete the tax document upload and bank account setup above to become eligible for this payment.',
      semantic: 'info' as const,
    },
    awaiting_processing: {
      message:
        'Your setup is under review. You will be notified when your payment is scheduled.',
      semantic: 'neutral' as const,
    },
  };

  $: notice =
    noticeMessages[
      setupStatus === 'complete' ? 'awaiting_processing' : 'setup_required'
    ];
</script>

<div class="bg-white border border-gray-200 rounded-xl p-6 mx-6 mb-4">
  <div class="flex justify-between items-start mb-4">
    <div class="flex flex-col gap-1">
      <div class="flex items-center gap-3">
        <span class="text-lg font-semibold text-gray-900">{title}</span>
        <Badge semantic={badgeSemantic} size="sm" label={badgeLabel} />
      </div>
      <span class="text-[0.8125rem] text-gray-500">{shareholderLabel}</span>
    </div>
    <span class="text-xl font-semibold text-gray-900">{amountFormatted}</span>
  </div>

  <SectionNotice semantic={notice.semantic} title="" class="mb-4"
    >{notice.message}</SectionNotice
  >

  <StepIndicator
    steps={progressSteps.map(s => ({
      icon: s.icon,
      active: statusConfig[s.status].active,
      currentStep: statusConfig[s.status].active,
    }))}
    ariaLabel="Payment setup progress"
    class="pt-2"
    let:index
  >
    <span class="text-[0.8125rem] font-semibold text-gray-500">
      {progressSteps[index].label}
    </span>
    <span class="text-xs {statusConfig[progressSteps[index].status].color}">
      {statusConfig[progressSteps[index].status].label}
    </span>
  </StepIndicator>
</div>
