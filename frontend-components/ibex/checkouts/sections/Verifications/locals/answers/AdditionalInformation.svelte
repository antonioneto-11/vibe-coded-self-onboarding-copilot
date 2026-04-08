<script lang="ts">
  import SectionStatusBadge from '../SectionStatusBadge.svelte';
  import {
    getStatusNote,
    sectionStatus,
    sectionNoticeSemantic,
    type StatusBadgeLabel,
  } from '../stores/sectionStatus';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';

  const statusNote = getStatusNote($sectionStatus.label as StatusBadgeLabel);
</script>

<div
  class="!mt-5 shadow-sm border !border-[var(--palettes-slate-blue-25,_#F2F4F7)] rounded-2xl !p-5"
  data-testid="additional-information"
>
  <div class="flex items-center justify-between">
    <div
      class="text-lg text-[var(--palettes-slate-blue-800,_#1D2939)] font-medium"
    >
      Accreditation Verification
    </div>
    <SectionStatusBadge />
  </div>
  <div class="!mt-4">
    <SectionNotice semantic={sectionNoticeSemantic[$sectionStatus.label]}>
      {statusNote}
    </SectionNotice>
  </div>
</div>
