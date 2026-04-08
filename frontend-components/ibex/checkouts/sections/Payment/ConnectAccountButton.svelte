<script lang="ts">
  import type {CssColor} from 'Catalyst/utility/theme';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import OnlyOwnerAction from 'Components/ibex/checkouts/common/OnlyOwnerAction.svelte';

  $: brandColor = $whiteLabeling.primary_color as CssColor;

  export let onClick = () => {};
  export let isLoading: boolean = false;
</script>

<OnlyOwnerAction let:disabled={disableBtn} parentDisabled={isLoading}>
  <CatalystApp {brandColor}>
    <Button
      id="connect-button"
      data-testid="button-connect-button"
      on:click={onClick}
      class="w-full"
      style="tonal"
      trailingIcon="link"
      label="Connect new bank account"
      disabled={disableBtn || isLoading}
    />
  </CatalystApp>
</OnlyOwnerAction>
