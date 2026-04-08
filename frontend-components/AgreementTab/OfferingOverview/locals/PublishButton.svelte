<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {FloatingFormActions} from 'Catalyst/components/FloatingFormActions';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import RadioInput from 'Components/Common/Form/RadioInput.svelte';
  import {publishAmendment} from 'Utility/deals/publishAmendment';

  export let userId: number;

  let isPublishModalOpen: boolean = false;
  let notifyIsEnabled: boolean = false;

  const formId: string = 'publish-amendment-form';

  const handleDealPublish = async (event: CustomEvent) => {
    const keyParam = event.detail.data['notify-investors'] || 'No notification';

    await publishAmendment(userId, keyParam);

    isPublishModalOpen = false;
    window.location.reload();
  };

  const noActionRequired = 'Notification with no action required';
  const reSigningRequired = 'Notification with re-signing required';
  const questionCompletionRequired =
    'Notification with question completion required';
</script>

<CatalystApp>
  <FloatingFormActions
    class="fixed bottom-6"
    primaryLabel="Publish"
    on:primary-action={() => (isPublishModalOpen = true)}
  />

  <Form
    id={formId}
    data-testid="publish-amendment-form"
    on:submit={handleDealPublish}
  >
    <Modal
      bind:open={isPublishModalOpen}
      title="Publish {$offeringDetailsStore.title}"
      size="xs"
    >
      <svelte:fragment slot="body">
        <div class="p-4 modal-body">
          <div class="flex justify-between mb-4">
            <div>
              <div class="modal-text">Do you want to notify investors?</div>
              <div class="modal-subtext">Investors will be notified</div>
            </div>
            <ToggleSwitch
              name="notify-investors"
              bind:checked={notifyIsEnabled}
            />
          </div>
          {#if notifyIsEnabled}
            <div class="space-y-5">
              <div class="space-x-1 flex">
                <RadioInput
                  name={'notify-investors'}
                  value={noActionRequired}
                  required
                />
                <span class="form-option">
                  Notify investors with
                  <span class="bold-text">no action required</span>
                </span>
              </div>
              <div class="space-x-1 flex">
                <RadioInput
                  name={'notify-investors'}
                  value={reSigningRequired}
                  required
                />
                <span class="form-option">
                  Notify investors with
                  <span class="bold-text">re-signing required</span>
                </span>
              </div>
              <div class="space-x-1 flex pt-0.5">
                <RadioInput
                  name={'notify-investors'}
                  value={questionCompletionRequired}
                  required
                />
                <span class="form-option">
                  Notify investors with
                  <span class="bold-text">question completion required</span>
                </span>
              </div>
            </div>
          {/if}
        </div>
      </svelte:fragment>
      <svelte:fragment slot="footer">
        <Button
          label="Cancel"
          style="outlined"
          on:click={() => (isPublishModalOpen = false)}
        />
        <Button
          label="Publish"
          type="submit"
          data-testid="modal-confirmation-button"
        />
      </svelte:fragment>
    </Modal>
  </Form>
</CatalystApp>

<style lang="scss">
  .modal-body {
    .modal-text {
      color: var(--Gray-800, #1d2939);
      font-weight: 500;
    }

    .modal-subtext {
      color: var(--Gray-600, #475467);
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
    }

    .form-option {
      color: var(--Gray-600, #475467);
      font-size: 0.875rem;
      line-height: 1.25rem;
      padding-top: 0.125rem;
    }

    .bold-text {
      color: var(--Gray-800, #1d2939);
      font-weight: 500;
    }
  }
</style>
