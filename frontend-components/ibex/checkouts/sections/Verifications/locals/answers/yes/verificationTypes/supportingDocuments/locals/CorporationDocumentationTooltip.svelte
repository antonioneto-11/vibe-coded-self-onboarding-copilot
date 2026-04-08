<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {Tooltip} from 'Catalyst/components/Tooltip';

  export let acceptedDocumentation: string[] = [];
  export let sectionNotice = '';
</script>

<Tooltip class="!p-0 bg-white rounded-2xl">
  <div
    class="text-base font-semibold rounded-t-2xl overflow-hidden text-[var(--palettes-slate-blue-650,_#405370)] !py-4 !px-6 bg-[var(--palettes-slate-blue-25,_#F6F7F9)]"
  >
    Accepted accreditation documents
  </div>
  <div class="!py-4 !px-6 space-y-2">
    {#if acceptedDocumentation.length > 1}
      <div
        class="text-sm font-medium text-[var(--palettes-neutral-500,_#667085)]"
      >
        Documents indicating that each equity owner is a standalone accredited
        investor. Each equity owner must provide
        <span class="italic text-[var(--palettes-brand-color-925,_#101828)]">
          one
        </span>
        of the following:
      </div>
    {/if}
    {#each acceptedDocumentation as document}
      <div class="flex justify-start">
        <Icon
          class="text-[var(--palettes-brand-color-400,_#29A197)] mt-[0.125rem]"
          density="compact"
          name="check_circle"
          size="20dp"
          filled
        />
        <div
          class="text-sm !ml-2 self-start text-[var(--palettes-neutral-500,_#667085)]"
        >
          {document}
        </div>
      </div>
    {/each}
    {#if sectionNotice}
      <SectionNotice class="!mt-4" semantic="neutral">
        {sectionNotice}
      </SectionNotice>
    {/if}
  </div>
</Tooltip>
