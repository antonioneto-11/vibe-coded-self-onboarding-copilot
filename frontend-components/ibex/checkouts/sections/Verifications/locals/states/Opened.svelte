<script lang="ts">
  import {onMount} from 'svelte';
  import {Icon} from 'Catalyst/components/Icon';
  import {ToggleSelect} from 'Catalyst/components/ToggleSelect';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import AccreditedInvestorYes from '../answers/yes/AccreditedInvestorYes.svelte';
  import AccreditedInvestorNo from '../answers/no/AccreditedInvestorNo.svelte';
  import {SectionsId, sectionsStore} from 'Store/ibex/checkouts/sectionsStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';

  const AccreditedInvestorAnswer = {
    YES: 'Yes',
    NO: 'No',
  } as const;

  type AccreditedInvestorAnswerType =
    (typeof AccreditedInvestorAnswer)[keyof typeof AccreditedInvestorAnswer];

  const accreditedInvestorComponents = {
    [AccreditedInvestorAnswer.YES]: AccreditedInvestorYes,
    [AccreditedInvestorAnswer.NO]: AccreditedInvestorNo,
  };

  const accreditedInvestorOptions = Object.values(AccreditedInvestorAnswer).map(
    v => ({label: v, value: v})
  );

  let isAccreditedInvestor: AccreditedInvestorAnswerType;

  const paymentSection = sectionsStore.findSectionById(
    SectionsId.STAGE_PAYMENT
  );
  const verificationSection = sectionsStore.findSectionById(
    SectionsId.STAGE_VERIFICATIONS
  );

  $: if (isAccreditedInvestor === AccreditedInvestorAnswer.NO) {
    sectionsStore.updateSection(paymentSection, {
      disabled: true,
    });
    sectionsStore.updateSection(verificationSection, {
      opened: true,
    });
  } else {
    sectionsStore.updateSection(paymentSection, {
      disabled: false,
    });
    sectionsStore.updateSection(verificationSection, {
      opened: true,
    });
  }

  const computeSelections = (): void => {
    if ($entity.usAccreditedCategory === 'not_accredited') {
      isAccreditedInvestor = AccreditedInvestorAnswer.NO;
    } else {
      isAccreditedInvestor = AccreditedInvestorAnswer.YES;
    }
  };

  onMount(() => {
    computeSelections();
  });
</script>

<div>
  <div
    class="flex items-center justify-between !my-5"
    data-testid="verifications-section-opened"
  >
    <div class="flex items-center">
      <span
        class="text-sm text-[var(--palettes-neutral-900,_#101828)] font-medium"
      >
        Are you an accredited investor?
      </span>
      <Icon
        class="!ml-2 text-[var(--palettes-neutral-500,_#667085)]"
        name="info"
      />
      <Tooltip>
        Accredited investor: Accredited investors are considered financially
        sophisticated and able to sustain the risk of loss. Most individuals who
        qualify as accredited investors do so based on wealth and income
        thresholds.
        <a
          class="text-[var(--palettes-brand-color-300,_#ABD6D3)]"
          href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn more here.
        </a>
      </Tooltip>
    </div>
    <ToggleSelect
      name="isAccreditedInvestor"
      bind:value={isAccreditedInvestor}
      options={accreditedInvestorOptions}
      data-testid="is-accredited-toggle"
    />
  </div>
  {#if isAccreditedInvestor}
    <svelte:component
      this={accreditedInvestorComponents[isAccreditedInvestor]}
    />
  {/if}
</div>
