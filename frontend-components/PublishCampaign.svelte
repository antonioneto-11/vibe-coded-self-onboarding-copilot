<script lang="ts">
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import WarningIcon from 'Components/Common/icons/WarningIcon.svelte';
  import {DateTime} from 'luxon';
  import {
    LUXON_FORMAT,
    ZONE,
    canPublishClosingCampaign,
  } from 'Utility/deals/emailCampaigns/publishCampaign';
  import {getElementById} from 'Utility/document';

  export let isMinimumRaiseAmountMet: boolean = false;
  export let isRegCF: boolean = false;
  export let campaignType: string = '';
  export let formCFilingDate: string = '';

  let disabled = false;
  let showConfirmationModal = false;
  let showWarningModal = false;

  const form = <HTMLFormElement>getElementById('campaign-settings');
  const scheduledStartInput = form.elements.namedItem(
    'deal_email_campaign_scheduled_start'
  ) as HTMLInputElement;

  const submitForm = () => {
    handleScheduledCloseStartDate();

    disabled = true;
    form.submit();
    disabled = false;
    showConfirmationModal = false;
  };

  const openModal = () => {
    if (!isRegCF || campaignType === 'crowdfunding_material_change') {
      submitForm();
      return;
    }

    if (campaignType === 'crowdfunding_closing') {
      if (!isMinimumRaiseAmountMet) {
        showWarningModal = true;
        return;
      }

      if (
        canPublishClosingCampaign(formCFilingDate, scheduledStartInput?.value)
      ) {
        submitForm();
        return;
      }

      showConfirmationModal = true;
    }
  };

  // TODO(DMD-4859): This will be removed when we upgrade the new campaign page to use Svelte
  const handleScheduledCloseStartDate = () => {
    if (scheduledStartInput) {
      const formDate = scheduledStartInput.value;

      const formatedDate = DateTime.fromFormat(formDate, LUXON_FORMAT, {
        zone: ZONE,
      });

      scheduledStartInput.value = formatedDate.toISO();
    }
  };
</script>

<button
  class="btn btn-primary"
  id="publishCampaign"
  data-testid="publish-button"
  type="button"
  {disabled}
  on:click={openModal}
>
  Publish
</button>

<ConfirmationModal
  bind:show={showConfirmationModal}
  action={submitForm}
  showSubmitButton={false}
  textButton="Continue"
  cancelButtonLabel="Close"
  message="Publish Campaign"
  textBody="Before beginning the closing, please note that this offering must be live for 21 days in order to accept investors."
/>

<Modal
  centered
  isOpen={showWarningModal}
  large
  close={() => (showWarningModal = false)}
  newLayout
>
  <div slot="title" class="title-wrapper">
    <div>
      <WarningIcon color="red" />
    </div>
    <div class="title">Minimum raise target has not been met</div>
  </div>
  <div slot="content">
    <span class="details">
      Please note that this offering must reach its target minimum raise before
      closing on investors. When that target is reached and the offering has
      been active for 21 days, the closing campaign may begin.
    </span>
  </div>

  <div slot="footer">
    <Button
      colorScheme={ButtonColorScheme.GRAY}
      variant={ButtonVariant.OUTLINE}
      data-testid="warning-modal-action-button"
      type="button"
      on:click={() => (showWarningModal = false)}
    >
      Close
    </Button>
  </div>
</Modal>

<style>
  .details {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    padding-right: 1.25rem;
    margin-bottom: 1rem;
  }

  .title-wrapper {
    display: flex;
  }

  .title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
    margin-left: 1rem;
    color: #101828;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }
</style>
