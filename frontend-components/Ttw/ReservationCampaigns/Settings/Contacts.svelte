<script lang="ts">
  import AddContact from 'Components/Ttw/ReservationCampaigns/Settings/Contacts/AddContact.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import LaunchModal from './LaunchModal.svelte';

  let open: boolean = false;

  const openModal = (): void => {
    open = true;
  };
</script>

<div class="container">
  <div data-testId="invite-contacts-settings">
    <AddContact />
  </div>
</div>

<FloatingFormActions primaryLabel="Launch" on:primary-action={openModal} />

<LaunchModal bind:open />

<style lang="scss">
  .container {
    position: relative;
    width: 100%;
    height: 80vh;
  }
</style>
