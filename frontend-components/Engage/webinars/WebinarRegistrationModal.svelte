<script>
  import {createEventDispatcher} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {alerts} from 'Store/globalStore';
  import {registerWebinar} from 'Store/engageStore';

  const dispatchEvent = createEventDispatcher();

  export let isOpen = true;
  export let webinar = {};

  let isLoading = false;

  const register = async () => {
    try {
      isLoading = true;
      await registerWebinar(webinar);
    } catch (error) {
      alerts.add(
        'danger',
        'Failed to register for the webinar. Please try again later.'
      );
    } finally {
      closeModal();
      isLoading = false;
    }
  };

  const closeModal = () => {
    dispatchEvent('close');
  };
</script>

<CatalystApp>
  <Modal
    id="webinar-registration"
    {isOpen}
    close={closeModal}
    centered
    large
    scrollable
  >
    <div slot="title" class="title">{webinar.title}</div>
    <div slot="content">
      <p class="text">
        {@html webinar.description}
      </p>
    </div>
    <div slot="footer" class="w-full">
      <button
        class="btn btn-primary w-full"
        on:click={register}
        disabled={isLoading}
      >
        Register now
      </button>
    </div>
  </Modal>
</CatalystApp>

<style>
  button:disabled {
    cursor: not-allowed;
  }
</style>
