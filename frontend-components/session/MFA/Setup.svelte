<script lang="ts">
  import PasswordModal from 'Components/session/MFA/PasswordModal.svelte';
  import {setProps} from 'Store/session/MFA/setupStore';

  let isOpen: boolean = false;

  const toggleModal = (state: boolean) => {
    isOpen = state;
  };
</script>

<div class="setup-card" data-testid="{$setProps.name}-component">
  <h6 class="setup-title">{$setProps.title}</h6>
  <p class="subtitle">{$setProps.description}</p>

  <button
    class="btn btn-sm {$setProps.buttonClass} setup-button"
    on:click={() => toggleModal(true)}
    data-testid="{$setProps.name}-button"
  >
    {$setProps.buttonName}
  </button>
</div>

<PasswordModal {isOpen} {toggleModal} />

<style lang="scss">
  .setup-card {
    padding: 1rem;
    border: 0.1rem solid #eaecf0;
    border-radius: 1rem;
    margin-top: 1rem;
  }

  .setup-title {
    color: #101828;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.75rem;
  }

  .subtitle {
    color: #667085;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.2rem;
    word-wrap: break-word;
    padding-bottom: 0.5rem;
  }

  .setup-button {
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    padding: 0.5rem 0.875rem;
    border-radius: 1.75rem;
  }
</style>
