<script lang="ts">
  import Alert from 'Components/deals/LandingPage/Alert.svelte';
  import {alertStore, type Alert as AlertType} from 'Store/LocalAlertStore';

  export let wrapperClass = '';

  let showAlert = false;
  let alertMessage = '';
  let type: AlertType['type'] = 'success';

  const removeAlert = () => {
    setTimeout(() => {
      alertMessage = '';
      showAlert = false;
      type = 'success';
    }, 5000);
  };

  $: {
    if ($alertStore) {
      showAlert = true;
      alertMessage = $alertStore.message;
      type = $alertStore.type;
      removeAlert();
    }
  }
</script>

{#if showAlert}
  <div data-testid="show-page-alert" class={wrapperClass}>
    <Alert {alertMessage} bind:showAlert {type} />
  </div>
{/if}
