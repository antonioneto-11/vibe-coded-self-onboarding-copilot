<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import Container from 'Components/Common/Tabs/Container.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import RadioInput from 'Components/Common/Form/RadioInput.svelte';
  import Field from 'Components/Common/Form/Field.svelte';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import TextArea from 'Components/Common/Form/TextArea.svelte';
  import {
    dateFieldOptions,
    LUXON_FORMAT,
    LUXON_ZONE,
  } from 'Utility/dateTimePicker/dateFieldOptions';
  import {dealStore} from 'Store/deals/settings/DealCampaigns/dealStore';
  import {
    canPublishClosingCampaign,
    publishCampaign,
    updateCampaign,
    isDealExpired,
    LUXON_FORMAT as LUXON_FORMAT_ET,
  } from 'Utility/deals/emailCampaigns/publishCampaign';
  import type {Campaign} from './types';
  import {DateTime} from 'luxon';
  import {dateWithZone} from 'Utility/dateWithZone';
  import type {HookProps} from 'svelte-flatpickr';
  import {formCFilingDateStore} from 'Store/deals/settings/DealCampaigns/formCFilingDateStore';
  import {formCendDateStore} from 'Store/deals/settings/DealCampaigns/formCendDateStore';

  export let campaign: Campaign = undefined;
  export let isFormModalOpen: boolean = false;

  let scheduledStartInET: string;
  let showMinimumRaiseAmountErrorModal: boolean = false;
  let showEffectiveDateErrorModal: boolean = false;
  let isLoading: boolean = false;

  const formId = 'new-deal-campaign-form';

  const handleDateChange = (event: CustomEvent<HookProps>) => {
    if (!event.detail[0][0]) return;

    const [, dateInEt] = dateWithZone(event.detail[0][0], LUXON_ZONE);

    scheduledStartInET = dateInEt;

    const luxonFormattedDate = DateTime.fromISO(dateInEt)
      .setZone(LUXON_ZONE)
      .toFormat(LUXON_FORMAT_ET);

    if (
      canPublishClosingCampaign(
        $formCFilingDateStore.formCFilingDate,
        luxonFormattedDate,
        $formCendDateStore.formCendDate
      )
    ) {
      showClosingOption = true;
    } else {
      showClosingOption = false;
    }
  };

  const handleCampaignSave = async (event: CustomEvent) => {
    if (!event.detail.data.scheduled_start) {
      showEffectiveDateErrorModal = true;
      return;
    }

    if (
      campaignType === 'crowdfunding_closing' &&
      !$dealStore.isMinimumRaiseAmountMet
    ) {
      showMinimumRaiseAmountErrorModal = true;
      return;
    }

    isLoading = true;

    event.detail.data.email_subject = emailSubject;
    event.detail.data.scheduled_start = scheduledStartInET;

    if (campaign) {
      event.detail.data.campaign_type = campaign.campaign_type;
      await updateCampaign(event.detail.data, campaign.id);
    } else {
      event.detail.data.deal_id = $dealStore.id;
      await publishCampaign(event.detail.data);
    }

    isFormModalOpen = false;
    isLoading = false;
    window.location.reload();
  };

  const campaignStartDate = () => {
    if (campaign) {
      const startDate = campaign.scheduled_start || campaign.created_at;
      const luxonDate = DateTime.fromISO(startDate).setZone(LUXON_ZONE);
      return luxonDate.toFormat(LUXON_FORMAT);
    } else {
      return '';
    }
  };

  $: campaignType = campaign?.campaign_type || '';
  $: emailSubject =
    (campaignType === 'crowdfunding_material_change'
      ? 'ACTION REQUIRED: '
      : '') + 'Important notice regarding [deal_name]';
  $: modalTitle = campaign ? 'Edit' : 'Create new';
  $: saveLabel = campaign ? 'Save campaign' : 'Create campaign';
  $: showClosingOption =
    !!$formCFilingDateStore.formCFilingDate &&
    !isDealExpired($formCendDateStore.formCendDate);
</script>

<Modal
  title="{modalTitle} campaign: {$dealStore.title}"
  bind:open={isFormModalOpen}
>
  <div slot="body" class="p-6">
    <Form class="space-y-4" id={formId} on:submit={handleCampaignSave}>
      {#if !campaign}
        <Container>
          <div class="space-y-4">
            <div class="form-label">Please select a campaign type:</div>
            {#if showClosingOption}
              <div class="flex space-x-1">
                <RadioInput
                  name="campaign_type"
                  value="crowdfunding_closing"
                  bind:group={campaignType}
                  required
                />
                <span class="form-label">
                  Closing
                  <div class="option-sub-text">
                    Initiate a rolling close to begin accepting investors
                  </div>
                </span>
              </div>
            {/if}
            <div class="flex space-x-1">
              <RadioInput
                name="campaign_type"
                value="crowdfunding_material_change"
                bind:group={campaignType}
                required
              />
              <span class="form-label">
                Material change
                <div class="option-sub-text">
                  Initiate a material change for all signed or funded investors
                </div>
              </span>
            </div>
          </div>
        </Container>
      {/if}
      <Field label="Subject" placeholder={emailSubject} disabled />
      <Field
        label="Reply to"
        placeholder="reply-to@your-company.com"
        name="email_reply_to"
        value={campaign?.email_reply_to}
      />
      <div class="form-label">
        <TextArea
          label="Email body"
          placeholder="Add your email body here."
          name="email_body"
          rows={4}
          value={campaign?.email_body}
        />
      </div>
      <div class="form-label">
        <div class="mb-2">Effective date</div>
        <DateTimePicker
          options={dateFieldOptions(true)}
          name="scheduled_start"
          {handleDateChange}
          value={campaignStartDate()}
        />
      </div>
    </Form>
  </div>
  <div slot="footer">
    <Button
      label="Cancel"
      style="outlined"
      on:click={() => (isFormModalOpen = false)}
      class="mr-2"
    />
    <Button
      label={saveLabel}
      form={formId}
      type="submit"
      disabled={isLoading}
    />
  </div>
</Modal>

<Modal
  title="Minimum raise target has not been met"
  bind:open={showMinimumRaiseAmountErrorModal}
  size="xs"
>
  <div slot="body" class="p-6">
    Please note that this offering must reach its target minimum raise before
    closing on investors. When that target is reached and the offering has been
    active for 21 days, the closing campaign may begin.
  </div>
  <div slot="footer">
    <Button
      label="Close"
      style="outlined"
      on:click={() => (showMinimumRaiseAmountErrorModal = false)}
    />
  </div>
</Modal>

<Modal
  title="Effective date is required"
  bind:open={showEffectiveDateErrorModal}
  size="xs"
>
  <div slot="body" class="p-6">
    The Effective date is required to complete setting up the campaign. Please
    select the date at which the campaign will be initiated.
  </div>
  <div slot="footer">
    <Button
      label="Close"
      style="outlined"
      on:click={() => (showEffectiveDateErrorModal = false)}
    />
  </div>
</Modal>

<style lang="scss">
  .form-label {
    color: var(--Gray-700, #344054);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .option-sub-text {
    color: var(--Gray-500, #667085);
    font-weight: 400;
  }
</style>
