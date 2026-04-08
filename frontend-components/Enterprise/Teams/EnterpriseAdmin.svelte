<script lang="ts">
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Switch} from 'Catalyst/components/Switch';

  export let isAdmin: boolean = false;
</script>

<div
  class="d-flex justify-content-between toggle-container"
  class:new-style={$newStyleStore}
  data-testid="enterprise-admin-container"
>
  <div>
    <strong>Grant administration privileges</strong>
    <div>
      If the associate is granted administration privileges, they'll be able to
      manage enterprise.
    </div>
  </div>
  {#if $newStyleStore}
    <CatalystApp>
      <Switch name="enterprise-admin" bind:checked={isAdmin} />
    </CatalystApp>
  {:else}
    <ToggleSwitch name="enterprise-admin" bind:checked={isAdmin} />
  {/if}
</div>

<style lang="scss">
  .toggle-container {
    align-items: center;
    margin-bottom: 1rem;

    & > :global(*) + :global(*) {
      margin-bottom: 0 !important;
    }

    &.new-style {
      margin-bottom: 1.5rem;

      & strong {
        color: #344054;
        font-size: 1rem;
        font-weight: 500;
        line-height: 1.5;
      }

      & div {
        color: #667085;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 1.42857;
      }
    }
  }
</style>
