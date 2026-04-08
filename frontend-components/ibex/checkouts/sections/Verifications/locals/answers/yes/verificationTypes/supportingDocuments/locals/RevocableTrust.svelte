<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import Radio from './Radio.svelte';
  import TrustGrantorDocumentationTooltip from './TrustGrantorDocumentationTooltip.svelte';
  import TrusteeInstitutionTypeTooltip from './TrusteeInstitutionTypeTooltip.svelte';

  type TrustType = 'revocable' | 'irrevocable';

  let trustType: TrustType = '' as TrustType;
</script>

<div class="space-y-4 !mt-4" data-testid="revocable-trust">
  <div>
    <div
      class="!mb-2 text-xs leading-5 text-[var(--palettes-slate-blue-525,_#60728E)] font-medium"
    >
      Please select your trust type
    </div>
    <div class="space-y-2">
      <Radio
        label="Revocable trust"
        name="trustType"
        value="revocable"
        bind:group={trustType}
      />
      <Radio
        label="Irrevocable trust"
        name="trustType"
        value="irrevocable"
        bind:group={trustType}
      />
    </div>
  </div>
  {#if trustType}
    <div class="space-y-2">
      <div class="text-sm">
        <div class="text-[var(--palettes-slate-blue-525,_#60728E)]">
          Please provide proof by uploading:
        </div>
        <div
          class="text-[var(--palettes-brand-color-925,_#101828)] font-medium"
        >
          - Must upload trust deed
        </div>
      </div>
      <div class="border !border-[var(--palettes-neutral-100,_#EAECF0)]" />
      <div class="text-sm">
        <div class="text-[var(--palettes-slate-blue-525,_#60728E)]">
          and one of the following:
        </div>
        <div
          class="text-[var(--palettes-brand-color-925,_#101828)] font-medium"
        >
          - Trust entity's net worth exceeds USD 5m
        </div>
        {#if trustType === 'revocable'}
          <div
            class="text-[var(--palettes-brand-color-400,_#29A197)] font-medium flex items-center gap-1"
          >
            <span>- Each trust grantor/s accreditation</span>
            <Icon density="default" name="info" size="16dp" />
          </div>
          <TrustGrantorDocumentationTooltip />
        {/if}
        <div
          class="text-[var(--palettes-brand-color-400,_#29A197)] font-medium flex items-center gap-1"
        >
          <span>- Trustee or co-trustee is one of these institutions</span>
          <Icon density="default" name="info" size="16dp" />
        </div>
        <TrusteeInstitutionTypeTooltip />
      </div>
    </div>
  {/if}
  <SectionNotice class="!mb-4" semantic="neutral">
    Trusts often forget to upload trust deed, causing delays in verification.
  </SectionNotice>
</div>
