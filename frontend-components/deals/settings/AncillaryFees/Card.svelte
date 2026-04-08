<script lang="ts">
  import {
    loadAncillaryFeefromApi,
    saveAncillaryFee,
    loadAncillaryFeeHistoryFromApi,
    centsToDollar,
    maskedToCents,
  } from 'Utility/deals/settings/AncillaryFees';

  import {Button} from 'Catalyst/components/Button';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import FeeHistoryTable from './history/FeeHistoryTable.svelte';
  import RadioGroup from 'Components/Common/Form/RadioGroup.svelte';
  import Fields from 'Components/deals/settings/AncillaryFees/Card/Fields.svelte';

  import type {AncillaryFee} from 'Utility/deals/settings/AncillaryFees';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';
  import {FeeType} from 'Utility/deals/settings/AncillaryFees';
  import {newStyleStore} from 'Store/newStyleStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';

  export let visitorActionNoun: string;
  export let unifiedIssuerNav: boolean = false;

  let feeInformation: AncillaryFee;
  let isSaving = false;
  let initialFee: {
    feePercentage: number;
    flatFeeCents: number;
    transactionThresholdCents: number;
    feeMaximumCents: number;
    feeType: FeeType;
    messageToClient: string | null;
  };

  let maskedFee: {
    flatFee: string;
    transactionThreshold: string;
    feeMaximum: string;
  };

  let showModal = false;
  let feeHistory: AncillaryFee[];

  const loadAncillaryFeeInformation = async (): Promise<void> => {
    feeInformation = await loadAncillaryFeefromApi();
    setInitialFee();
  };

  const loadAncillaryfeeHistory = async (): Promise<void> => {
    feeHistory = await loadAncillaryFeeHistoryFromApi();
  };

  const updateAncillaryFeeInformation = async (
    event: CustomEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    if (!event.detail.isValid) {
      return;
    }

    if (feeChanged()) {
      if ((await handleFeeChange()) === false) {
        return;
      }
    }

    isSaving = true;

    feeInformation = await saveAncillaryFee(feeInformation);
    setInitialFee();

    isSaving = false;
  };

  const feeChanged = () => {
    if (initialFee.feePercentage === null && initialFee.flatFeeCents === null) {
      return false;
    }

    if (
      initialFee.feePercentage !== feeInformation.feePercentage ||
      initialFee.flatFeeCents !== feeInformation.flatFeeCents ||
      initialFee.transactionThresholdCents !==
        feeInformation.transactionThresholdCents ||
      initialFee.feeMaximumCents !== feeInformation.feeMaximumCents ||
      initialFee.feeType !== feeInformation.feeType
    ) {
      return true;
    }

    return false;
  };

  const handleFeeChange = async (): Promise<boolean> => {
    return confirm(
      'Changing the fee settings will recalculate ancillary fees for all unfunded, in-progess investors, including ones whose fees have previously been waived. Are you sure you wish to proceed?'
    );
  };

  const setInitialFee = () => {
    initialFee = {
      feePercentage: feeInformation.feePercentage,
      flatFeeCents: feeInformation.flatFeeCents,
      transactionThresholdCents: feeInformation.transactionThresholdCents,
      feeMaximumCents: feeInformation.feeMaximumCents,
      feeType: feeInformation.feeType,
      messageToClient: feeInformation.messageToClient,
    };

    maskedFee = {
      flatFee: centsToDollar(feeInformation.flatFeeCents),
      transactionThreshold: centsToDollar(
        feeInformation.transactionThresholdCents
      ),
      feeMaximum: centsToDollar(feeInformation.feeMaximumCents),
    };
  };

  const handleDiscard = () => {
    // Reset fee information to initial state
    feeInformation = {...initialFee};
    setInitialFee();
  };

  const feeTypeOptions = [
    {label: 'Flat fee', value: FeeType.Flat},
    {label: 'Percentage fee', value: FeeType.Percentage},
    {label: 'Flat & Percentage fee', value: FeeType.FlatAndPercentage},
  ];

  $: {
    if (feeInformation) {
      feeInformation.flatFeeCents = maskedToCents(maskedFee.flatFee);
      feeInformation.transactionThresholdCents = maskedToCents(
        maskedFee.transactionThreshold
      );
      feeInformation.feeMaximumCents = maskedToCents(maskedFee.feeMaximum);
    }
  }

  newStyleStore.set(unifiedIssuerNav);
</script>

<div class={$newStyleStore ? '' : 'card mb-5'} data-testid="ancillaryFeeForm">
  <Form id="ancillaryFeeForm" on:submit={updateAncillaryFeeInformation}>
    <div class={$newStyleStore ? 'unified-nav-card-body' : 'card-body'}>
      {#await loadAncillaryfeeHistory()}
        &nbsp;
      {:then}
        {#if feeHistory.length > 1}
          <button
            class="btn btn-text text-primary float-right"
            on:click|preventDefault={() => (showModal = true)}
            data-testid="feeHistoryModalButton"
          >
            Fee History
          </button>
          <Modal
            id="feeHistoryModal"
            isOpen={showModal}
            close={() => (showModal = false)}
            large
          >
            <div slot="title">Fee History</div>
            <div slot="content">
              <FeeHistoryTable fees={feeHistory} />
            </div>
          </Modal>
        {/if}
      {/await}

      {#if !$newStyleStore}
        <h3 class="text-neutral font-weight-bold">
          {capitalizeFirstLetter(visitorActionNoun)} fee settings
        </h3>
      {/if}
      {#await loadAncillaryFeeInformation()}
        <LoadingSpinner />
      {:then}
        <div
          class:unified-nav-radio-group={$newStyleStore}
          class="fee-type-wrapper"
        >
          <RadioGroup
            name="fee_type"
            items={feeTypeOptions}
            labelField="label"
            valueField="value"
            bind:group={feeInformation.feeType}
            horizontal
          />
        </div>
        <Fields
          feeType={feeInformation.feeType}
          bind:feePercentage={feeInformation.feePercentage}
          bind:flatFee={maskedFee.flatFee}
          bind:transactionThreshold={maskedFee.transactionThreshold}
          bind:feeMaximum={maskedFee.feeMaximum}
          bind:messageToClient={feeInformation.messageToClient}
          {visitorActionNoun}
        />
      {/await}
      {#if $newStyleStore}
        <footer class="footer-buttons">
          <CatalystApp>
            <Button
              label="Discard Changes"
              size="md"
              style="tonal"
              on:click={handleDiscard}
              type="button"
            />
            <Button
              label={isSaving ? 'Saving...' : 'Save Changes'}
              size="md"
              type="submit"
              disabled={isSaving}
              class={isSaving ? 'saving-state' : ''}
            />
          </CatalystApp>
        </footer>
      {/if}
    </div>
    {#if !$newStyleStore}
      <div class="card-footer text-right">
        <button class="btn btn-link" type="button" on:click={handleDiscard}>
          Discard Changes
        </button>
        <button class="btn btn-primary" type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    {/if}
  </Form>
</div>

<style lang="postcss">
  .unified-nav-card-body {
    border: 1px solid #eaecf0;
    border-radius: 1rem;
    padding: 1.5rem;
  }

  .unified-nav-radio-group {
    & :global(input) {
      border: 0.0625rem solid #d0d5dd;
      accent-color: #2e9990;
    }

    & :global(label) {
      position: relative;
      font-size: 1rem;
      line-height: 1.5rem;
      color: #101828;
      text-align: left;
      font-weight: 400;
    }
  }

  .fee-type-wrapper {
    margin-bottom: 0;
  }

  .footer-buttons {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1.5rem;
  }

  :global(.saving-state) {
    opacity: 0.6;
  }
</style>
