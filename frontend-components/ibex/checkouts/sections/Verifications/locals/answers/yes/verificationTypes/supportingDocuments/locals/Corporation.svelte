<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import CorporationNetWorthTooltip from './CorporationNetWorthTooltip.svelte';
  import EachIndividualAccreditationTooltip from './EachIndividualAccreditationTooltip.svelte';
</script>

<div class="space-y-4 !mt-4" data-testid="corporation">
  <div class="space-y-2">
    <div class="text-sm">
      <div class="text-[var(--palettes-slate-blue-525,_#60728E)]">
        Please provide proof by uploading:
      </div>
      <div class="text-[var(--palettes-brand-color-925,_#101828)] font-medium">
        - Must upload the Article of Incorporation
      </div>
    </div>
    <div class="border !border-[var(--palettes-neutral-100,_#EAECF0)]" />
    <div class="text-sm">
      <div class="text-[var(--palettes-slate-blue-525,_#60728E)]">
        and one of the following:
      </div>
      <div
        class="text-[var(--palettes-brand-color-400,_#29A197)] font-medium flex items-center gap-1"
      >
        <span>- Corporation's net worth</span>
        <Icon density="default" name="info" size="16dp" />
      </div>
      <CorporationNetWorthTooltip />
      <div
        class="text-[var(--palettes-brand-color-400,_#29A197)] font-medium flex items-center gap-1"
      >
        <span>- Each individual's accreditation</span>
        <Icon density="default" name="info" size="16dp" />
      </div>
      <EachIndividualAccreditationTooltip />
    </div>
  </div>
  <SectionNotice class="!mb-4" semantic="neutral">
    Corporations often forget to upload Articles of Incorporation, causing
    delays in verification.
  </SectionNotice>
</div>
