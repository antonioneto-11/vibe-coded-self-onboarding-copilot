<script lang="ts">
  import MaskedInput from 'Components/Common/Form/MaskedInput.svelte';
  import {integerMaskOption} from 'Utility/formatters/mask';

  export let maskedValue: string;
  export let showError: boolean = false;
  export let placeholder: string = '';
  export let name: string = '';
  export let newLayout: boolean = false;
</script>

<MaskedInput
  unmask={true}
  type="text"
  iMaskOptions={integerMaskOption}
  containerClass="center"
  class={showError ? 'form-control field-danger' : 'form-control'}
  {name}
  {placeholder}
  {newLayout}
  on:input
  on:blur
  bind:value={maskedValue}
/>
