<script lang="ts">
  import {attachments506c} from 'Components/ibex/checkouts/sections/Verifications/locals/stores/isSectionFinished';
  import Uploaded506cAttachment from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/verificationTypes/supportingDocuments/locals/Uploaded506cAttachment.svelte';
  import SectionStatusBadge from '../../../../../SectionStatusBadge.svelte';
  import {
    sectionStatus,
    getStatusNote,
    type StatusBadgeLabel,
  } from 'Components/ibex/checkouts/sections/Verifications/locals/stores/sectionStatus';

  const statusNote = getStatusNote($sectionStatus.label as StatusBadgeLabel);
</script>

<div
  class="!mt-5 shadow-sm border !border-[var(--palettes-slate-blue-25,_#F2F4F7)] rounded-2xl !p-5"
  data-testid="supporting-documents-verification-finished"
>
  <div class="flex items-center justify-between">
    <div
      class="text-lg text-[var(--palettes-slate-blue-800,_#1D2939)] font-medium"
    >
      Accreditation Verification
    </div>
    <SectionStatusBadge />
  </div>
  <div class="text-sm text-[var(--palettes-slate-blue-600,_#60728E)] !mt-4">
    {statusNote}
  </div>
  {#if $attachments506c?.length > 0}
    {#each $attachments506c as attachment}
      <Uploaded506cAttachment {attachment} />
    {/each}
  {/if}
</div>
