<script lang="ts">
  import {SectionsId, mappedSections} from 'Store/ibex/checkouts/sectionsStore';
  import ExportIcon from 'Components/Common/icons/ExportIcon.svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import AgreementCompleted from 'Components/ibex/checkouts/sections/TermsAndConditions/AgreementCompleted.svelte';
  import AgreementModal from 'Components/ibex/checkouts/sections/TermsAndConditions/AgreementModal.svelte';
  import RegulationDisclaimer from 'Components/ibex/checkouts/common/RegulationDisclaimer.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import OnlyOwnerAction from 'Components/ibex/checkouts/common/OnlyOwnerAction.svelte';

  export let opened: boolean;
  export let scrollToSection: Function;

  let isDocumentSigned: boolean = false;
  let showAgreementModal: boolean = false;
  let agreementCompleted: boolean = false;

  const openAgreementModal = (): void => {
    showAgreementModal = true;
  };

  $: agreementCompleted =
    $mappedSections[SectionsId.STAGE_TERMS_CONDITIONS]?.finished;
</script>

{#if opened && !agreementCompleted}
  <RegulationDisclaimer />

  <SlideWrapper on:introend={() => scrollToSection()}>
    <div class="agreement-container" data-testId="agreement-button-container">
      <OnlyOwnerAction let:disabled={disableBtn} parentDisabled={false}>
        <Button
          type="button"
          on:click={() => openAgreementModal()}
          class="btn btn-lg btn-block open-agreement-button"
          id="agreement-button"
          label={'Sign agreement'}
          slotPosition="right"
          disabled={disableBtn}
        >
          <ExportIcon />
        </Button>
      </OnlyOwnerAction>
      <AgreementModal bind:isOpen={showAgreementModal} bind:isDocumentSigned />
    </div>
  </SlideWrapper>
{:else if agreementCompleted}
  <AgreementCompleted />
{/if}

<style lang="postcss">
  .agreement-container {
    padding: 1.75rem 0 2rem 0;

    & :global(.open-agreement-button) {
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border: 0.065rem solid #d0d5dd;
      box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
      border-radius: 0.25rem;
      position: relative;
      min-width: 100%;
      transition: border-radius 0.8s ease;
      height: 2.75rem;
      font-weight: 500;
      font-size: 1rem;
      line-height: 1.5rem;
      color: #344054;

      &:hover {
        background: white;
      }

      &:focus {
        outline: none;
        box-shadow: none;
      }

      & :global(path) {
        stroke: #344054;
      }
    }
  }

  :global(.export-icon) {
    margin-left: 0.655rem;
  }
</style>
