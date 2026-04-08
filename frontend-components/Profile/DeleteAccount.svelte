<script lang="ts">
  import Container from 'Components/Common/Tabs/Container.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {baseURL, fetchWithAuth} from 'Utility/fetchAuth';

  const deleteAccount = async () => {
    await fetchWithAuth(baseURL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
    });
  };
</script>

<Container title="Delete account">
  <div class="description" data-testid="description">
    You are about to start the process of deleting your DealMaker account. A
    representative will reach out to confirm once the request is received.
  </div>
  <CatalystApp>
    <Button
      class="bg-[#d92d20] hover:bg-[#d92d20]"
      label="Delete account"
      on:click={() => deleteAccount()}
      data-testid="delete-account-button"
    />
  </CatalystApp>
</Container>

<style lang="scss">
  .description {
    align-self: stretch;
    color: var(--Gray-600, #475467);
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 1rem;
  }
</style>
