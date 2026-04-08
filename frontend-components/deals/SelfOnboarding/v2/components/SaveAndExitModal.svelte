<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import Icon from 'Components/Common/icons/Save.svelte';
  import Circles from 'Components/Common/Modal/GreenCircles.svelte';
  import {formatDealSetupBody} from 'Utility/deals/SelfOnboarding/formatDealSetupBody';
  import {dealSetupStore} from 'Store/deals/setupStore';
  import {alerts} from 'Store/globalStore';
  import {
    createDealSetup,
    updateDealSetup,
  } from 'Utility/deals/SelfOnboarding/Setup';

  export let isOpen = false;

  const dispatchEvent = createEventDispatcher();

  let isLoading: boolean = false;

  const sendRequest = async () => {
    isLoading = true;
    try {
      const body = formatDealSetupBody();
      const response = $dealSetupStore.id
        ? await updateDealSetup(body)
        : await createDealSetup(body);

      window.location.href = response.redirectUrl;
    } catch (error) {
      console.error(error);
      alerts.add('danger', error.message, true, true);
      isLoading = false;
      isOpen = false;
    }
  };
</script>

<Modal centered close={() => dispatchEvent('close')} {isOpen}>
  <div slot="title" class="title" data-testid="modal-title">
    <Circles>
      <Icon />
    </Circles>
    Save and exit
  </div>
  <div slot="content" data-testid="modal-content">
    <p class="text">
      Are you sure you want to save the progress you have made and exit the deal
      creation?
    </p>
    <div class="button-group" data-testid="modal-button">
      <Button fullWidth {isLoading} on:click={sendRequest}>Save and exit</Button
      >
    </div>
  </div>
</Modal>

<style lang="scss">
  .title {
    font-size: 1.125rem;
    font-weight: 500;
  }

  .text {
    font-size: 0.875rem;
    margin-bottom: 2rem;
    color: #667085;
  }
</style>
