<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {alertStore, type Alert} from 'Store/LocalAlertStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let alertMessage: string;
  export let showAlert: boolean;
  export let type: Alert['type'] = 'success';

  const removeAlert = () => {
    alertStore.clear();
    showAlert = false;
  };
</script>

{#if showAlert}
  <div class="page-alert {type}" data-testid="page-alert">
    {#if type === 'success'}
      <span class="alert-icon">
        <Icon name="check" size="24dp" />
      </span>
    {/if}
    <span class="alert-message">
      {alertMessage}
    </span>
    <span class="alert-icon close-icon" use:accessibilityClick={removeAlert}>
      <Icon name="close" size="24dp" />
    </span>
  </div>
{/if}

<style lang="postcss">
  .page-alert {
    display: inline-flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 1rem;
    position: fixed;
    bottom: 1rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 9999 !important;
    border-radius: 0.5rem;

    &.success {
      color: #ffffff;
      background: var(--Primary-600, #2e9990);
      border: 1px solid var(--Primary-600, #2e9990);

      & .alert-icon {
        color: #ffffff;
      }
    }

    &.danger {
      background: #ffecea;
      border: 1px solid #cf484c;
      color: #cf484c;

      & .alert-icon {
        color: #cf484c;
      }
    }

    &.warning {
      background: #ffeee2;

      border: 1px solid #bf5a00;
      color: #bf5a00;

      & .alert-icon {
        color: #bf5a00;
      }
    }

    & .alert-message {
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      padding-top: 0.125rem;
    }

    & .close-icon {
      cursor: pointer;
    }
  }
</style>
